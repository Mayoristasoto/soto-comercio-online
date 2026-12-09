CREATE TABLE public.domingo_config (
  id smallint PRIMARY KEY DEFAULT 1,
  dia_limite smallint NOT NULL DEFAULT 4,
  hora_limite time NOT NULL DEFAULT '18:00',
  horarios jsonb NOT NULL DEFAULT '[{"desde":"08:00","hasta":"13:00"}]'::jsonb,
  umbral_seguidos smallint NOT NULL DEFAULT 3,
  domingos_historial smallint NOT NULL DEFAULT 6,
  updated_at timestamptz NOT NULL DEFAULT now(),
  updated_by uuid,
  CONSTRAINT domingo_config_unica CHECK (id = 1),
  CONSTRAINT domingo_config_dia CHECK (dia_limite BETWEEN 1 AND 6),
  CONSTRAINT domingo_config_umbral CHECK (umbral_seguidos BETWEEN 2 AND 8),
  CONSTRAINT domingo_config_hist CHECK (domingos_historial BETWEEN 4 AND 12)
);
GRANT SELECT, INSERT, UPDATE ON public.domingo_config TO authenticated;
GRANT ALL ON public.domingo_config TO service_role;
ALTER TABLE public.domingo_config ENABLE ROW LEVEL SECURITY;
CREATE POLICY "domingo_config leer" ON public.domingo_config FOR SELECT TO authenticated USING (true);
CREATE POLICY "domingo_config rrhh alta" ON public.domingo_config FOR INSERT TO authenticated WITH CHECK (public.h2_es_rrhh());
CREATE POLICY "domingo_config rrhh editar" ON public.domingo_config FOR UPDATE TO authenticated USING (public.h2_es_rrhh()) WITH CHECK (public.h2_es_rrhh());
INSERT INTO public.domingo_config (id) VALUES (1);

CREATE TABLE public.domingo_fechas (
  fecha date PRIMARY KEY,
  abre boolean NOT NULL DEFAULT true,
  horarios jsonb,
  nota text,
  updated_at timestamptz NOT NULL DEFAULT now(),
  updated_by uuid
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.domingo_fechas TO authenticated;
GRANT ALL ON public.domingo_fechas TO service_role;
ALTER TABLE public.domingo_fechas ENABLE ROW LEVEL SECURITY;
CREATE POLICY "domingo_fechas leer" ON public.domingo_fechas FOR SELECT TO authenticated USING (true);
CREATE POLICY "domingo_fechas rrhh alta" ON public.domingo_fechas FOR INSERT TO authenticated WITH CHECK (public.h2_es_rrhh());
CREATE POLICY "domingo_fechas rrhh editar" ON public.domingo_fechas FOR UPDATE TO authenticated USING (public.h2_es_rrhh()) WITH CHECK (public.h2_es_rrhh());
CREATE POLICY "domingo_fechas rrhh borrar" ON public.domingo_fechas FOR DELETE TO authenticated USING (public.h2_es_rrhh());

CREATE TABLE public.domingo_no_convocados (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  fecha date NOT NULL,
  empleado_id uuid NOT NULL REFERENCES public.empleados(id) ON DELETE CASCADE,
  motivo text NOT NULL,
  detalle text,
  cargado_por uuid,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (fecha, empleado_id)
);
CREATE INDEX domingo_no_convocados_empleado_idx ON public.domingo_no_convocados (empleado_id);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.domingo_no_convocados TO authenticated;
GRANT ALL ON public.domingo_no_convocados TO service_role;
ALTER TABLE public.domingo_no_convocados ENABLE ROW LEVEL SECURITY;
CREATE POLICY "domingo_nc ver" ON public.domingo_no_convocados FOR SELECT TO authenticated
  USING (public.h2_es_rrhh() OR empleado_id IN (SELECT public.encargado_empleados_visibles(public.current_empleado_id())));
CREATE POLICY "domingo_nc cargar" ON public.domingo_no_convocados FOR INSERT TO authenticated
  WITH CHECK (public.h2_es_rrhh() OR (cargado_por = public.current_empleado_id() AND empleado_id IN (SELECT public.encargado_empleados_visibles(public.current_empleado_id()))));
CREATE POLICY "domingo_nc editar" ON public.domingo_no_convocados FOR UPDATE TO authenticated
  USING (public.h2_es_rrhh() OR empleado_id IN (SELECT public.encargado_empleados_visibles(public.current_empleado_id())))
  WITH CHECK (public.h2_es_rrhh() OR (cargado_por = public.current_empleado_id() AND empleado_id IN (SELECT public.encargado_empleados_visibles(public.current_empleado_id()))));
CREATE POLICY "domingo_nc quitar" ON public.domingo_no_convocados FOR DELETE TO authenticated
  USING (public.h2_es_rrhh() OR empleado_id IN (SELECT public.encargado_empleados_visibles(public.current_empleado_id())));

CREATE TABLE public.domingo_confirmaciones (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  fecha date NOT NULL,
  encargado_id uuid NOT NULL REFERENCES public.empleados(id) ON DELETE CASCADE,
  confirmado_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (fecha, encargado_id)
);
CREATE INDEX domingo_confirmaciones_encargado_idx ON public.domingo_confirmaciones (encargado_id);
GRANT SELECT, INSERT, DELETE ON public.domingo_confirmaciones TO authenticated;
GRANT ALL ON public.domingo_confirmaciones TO service_role;
ALTER TABLE public.domingo_confirmaciones ENABLE ROW LEVEL SECURITY;
CREATE POLICY "domingo_conf ver" ON public.domingo_confirmaciones FOR SELECT TO authenticated
  USING (public.h2_es_rrhh() OR encargado_id = public.current_empleado_id());
CREATE POLICY "domingo_conf confirmar" ON public.domingo_confirmaciones FOR INSERT TO authenticated
  WITH CHECK (encargado_id = public.current_empleado_id());
CREATE POLICY "domingo_conf reabrir" ON public.domingo_confirmaciones FOR DELETE TO authenticated
  USING (public.h2_es_rrhh() OR encargado_id = public.current_empleado_id());

-- Domingos fichados por cada persona visible para quien consulta (solo lectura).
CREATE OR REPLACE FUNCTION public.domingo_historial(p_fecha date, p_semanas integer DEFAULT 8)
RETURNS TABLE (empleado_id uuid, fecha date)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$
  SELECT DISTINCT f.empleado_id, (f.timestamp_real AT TIME ZONE 'America/Argentina/Buenos_Aires')::date
    FROM public.fichajes f
   WHERE f.tipo = 'entrada'::fichaje_tipo
     AND f.empleado_id IS NOT NULL
     AND f.timestamp_real >= ((p_fecha - (LEAST(GREATEST(p_semanas, 1), 26) * 7))::timestamp AT TIME ZONE 'America/Argentina/Buenos_Aires')
     AND f.timestamp_real < (p_fecha::timestamp AT TIME ZONE 'America/Argentina/Buenos_Aires')
     AND EXTRACT(dow FROM (f.timestamp_real AT TIME ZONE 'America/Argentina/Buenos_Aires')) = 0
     AND (public.h2_es_rrhh() OR f.empleado_id IN (SELECT public.encargado_empleados_visibles(public.current_empleado_id())))
$$;
REVOKE EXECUTE ON FUNCTION public.domingo_historial(date, integer) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.domingo_historial(date, integer) TO authenticated, service_role;

-- Un encargado solo carga en domingos abiertos y con los horarios que habilitó RRHH.
CREATE OR REPLACE FUNCTION public.domingo_personal_validar()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$
DECLARE
  v_abre boolean;
  v_propios jsonb;
  v_slots jsonb;
BEGIN
  IF auth.uid() IS NULL OR public.h2_es_rrhh() THEN
    RETURN NEW;
  END IF;
  SELECT abre, horarios INTO v_abre, v_propios FROM public.domingo_fechas WHERE fecha = NEW.fecha;
  IF v_abre IS NOT NULL AND NOT v_abre THEN
    RAISE EXCEPTION 'RRHH marcó ese domingo como cerrado: no se carga personal.';
  END IF;
  IF v_propios IS NOT NULL AND jsonb_typeof(v_propios) = 'array' AND jsonb_array_length(v_propios) > 0 THEN
    v_slots := v_propios;
  ELSE
    SELECT horarios INTO v_slots FROM public.domingo_config WHERE id = 1;
  END IF;
  IF v_slots IS NOT NULL AND jsonb_typeof(v_slots) = 'array' AND jsonb_array_length(v_slots) > 0 THEN
    IF NOT EXISTS (
      SELECT 1 FROM jsonb_array_elements(v_slots) el
       WHERE (el->>'desde')::time = NEW.hora_entrada AND (el->>'hasta')::time = NEW.hora_salida
    ) THEN
      RAISE EXCEPTION 'Ese horario no está entre los habilitados por RRHH para el domingo.';
    END IF;
  END IF;
  RETURN NEW;
END;
$$;
REVOKE EXECUTE ON FUNCTION public.domingo_personal_validar() FROM PUBLIC, anon, authenticated;
CREATE TRIGGER domingo_personal_validar_trg
  BEFORE INSERT OR UPDATE OF fecha, hora_entrada, hora_salida ON public.domingo_personal
  FOR EACH ROW EXECUTE FUNCTION public.domingo_personal_validar();