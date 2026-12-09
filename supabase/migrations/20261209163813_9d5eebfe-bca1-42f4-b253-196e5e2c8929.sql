ALTER TABLE public.domingo_personal ADD COLUMN sucursal_id uuid REFERENCES public.sucursales(id) ON DELETE SET NULL;
CREATE INDEX domingo_personal_sucursal_idx ON public.domingo_personal (sucursal_id);
UPDATE public.domingo_personal d SET sucursal_id = e.sucursal_id FROM public.empleados e WHERE e.id = d.empleado_id AND d.sucursal_id IS NULL;

CREATE OR REPLACE FUNCTION public.domingo_es_encargado()
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$ SELECT public.has_role(auth.uid(), 'gerente_sucursal'::user_role) AND public.current_empleado_id() IS NOT NULL $$;
REVOKE EXECUTE ON FUNCTION public.domingo_es_encargado() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.domingo_es_encargado() TO authenticated, service_role;

DROP POLICY "domingo encargado ver" ON public.domingo_personal;
DROP POLICY "domingo encargado cargar" ON public.domingo_personal;
DROP POLICY "domingo encargado editar" ON public.domingo_personal;
DROP POLICY "domingo encargado quitar" ON public.domingo_personal;

CREATE POLICY "domingo encargado ver" ON public.domingo_personal FOR SELECT TO authenticated
  USING (public.domingo_es_encargado());
CREATE POLICY "domingo encargado cargar" ON public.domingo_personal FOR INSERT TO authenticated
  WITH CHECK (public.domingo_es_encargado() AND cargado_por = public.current_empleado_id() AND estado = 'cargado'
    AND EXISTS (SELECT 1 FROM public.empleados e WHERE e.id = empleado_id AND e.activo AND e.sucursal_id IS NOT NULL));
CREATE POLICY "domingo encargado editar" ON public.domingo_personal FOR UPDATE TO authenticated
  USING (public.domingo_es_encargado() AND (cargado_por = public.current_empleado_id()
    OR empleado_id IN (SELECT public.encargado_empleados_visibles(public.current_empleado_id()))))
  WITH CHECK (public.domingo_es_encargado() AND cargado_por = public.current_empleado_id() AND estado = 'cargado');
CREATE POLICY "domingo encargado quitar" ON public.domingo_personal FOR DELETE TO authenticated
  USING (public.domingo_es_encargado() AND (cargado_por = public.current_empleado_id()
    OR empleado_id IN (SELECT public.encargado_empleados_visibles(public.current_empleado_id()))));

ALTER TABLE public.domingo_no_convocados DROP CONSTRAINT domingo_no_convocados_fecha_empleado_id_key;
ALTER TABLE public.domingo_no_convocados ADD CONSTRAINT domingo_no_convocados_fecha_emp_autor_key UNIQUE (fecha, empleado_id, cargado_por);

DROP POLICY "domingo_nc ver" ON public.domingo_no_convocados;
DROP POLICY "domingo_nc cargar" ON public.domingo_no_convocados;
DROP POLICY "domingo_nc editar" ON public.domingo_no_convocados;
DROP POLICY "domingo_nc quitar" ON public.domingo_no_convocados;
CREATE POLICY "domingo_nc ver" ON public.domingo_no_convocados FOR SELECT TO authenticated
  USING (public.h2_es_rrhh() OR public.domingo_es_encargado());
CREATE POLICY "domingo_nc cargar" ON public.domingo_no_convocados FOR INSERT TO authenticated
  WITH CHECK (public.h2_es_rrhh() OR (public.domingo_es_encargado() AND cargado_por = public.current_empleado_id()));
CREATE POLICY "domingo_nc editar" ON public.domingo_no_convocados FOR UPDATE TO authenticated
  USING (public.h2_es_rrhh() OR (public.domingo_es_encargado() AND cargado_por = public.current_empleado_id()))
  WITH CHECK (public.h2_es_rrhh() OR (public.domingo_es_encargado() AND cargado_por = public.current_empleado_id()));
CREATE POLICY "domingo_nc quitar" ON public.domingo_no_convocados FOR DELETE TO authenticated
  USING (public.h2_es_rrhh() OR (public.domingo_es_encargado() AND cargado_por = public.current_empleado_id()));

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
     AND (public.h2_es_rrhh() OR public.domingo_es_encargado())
$$;

-- Empleados que se pueden pedir un domingo: activos, con sucursal, y si están ausentes ese día.
CREATE OR REPLACE FUNCTION public.domingo_empleados(p_fecha date)
RETURNS TABLE (id uuid, nombre text, apellido text, sucursal_id uuid, sucursal text, ausencia text)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$
  SELECT e.id, e.nombre::text, e.apellido::text, e.sucursal_id, s.nombre::text,
         CASE
           WHEN EXISTS (SELECT 1 FROM public.solicitudes_vacaciones v WHERE v.empleado_id = e.id AND v.estado IN ('aprobada','gozadas') AND p_fecha BETWEEN v.fecha_inicio AND v.fecha_fin) THEN 'Vacaciones'
           WHEN EXISTS (SELECT 1 FROM public.ausencias_medicas m WHERE m.empleado_id = e.id AND p_fecha BETWEEN m.fecha_inicio AND m.fecha_fin) THEN 'Licencia médica'
         END
    FROM public.empleados e JOIN public.sucursales s ON s.id = e.sucursal_id
   WHERE e.activo AND (public.h2_es_rrhh() OR public.domingo_es_encargado())
$$;
REVOKE EXECUTE ON FUNCTION public.domingo_empleados(date) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.domingo_empleados(date) TO authenticated, service_role;

CREATE OR REPLACE FUNCTION public.domingo_personal_validar()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$
DECLARE
  v_abre boolean;
  v_propios jsonb;
  v_slots jsonb;
  v_suc_emp uuid;
BEGIN
  SELECT sucursal_id INTO v_suc_emp FROM public.empleados WHERE id = NEW.empleado_id;
  IF auth.uid() IS NULL OR public.h2_es_rrhh() THEN
    NEW.sucursal_id := COALESCE(NEW.sucursal_id, v_suc_emp);
    RETURN NEW;
  END IF;
  -- La persona queda convocada para la sucursal del encargado que la carga.
  NEW.sucursal_id := COALESCE(public.current_user_sucursal_id(), v_suc_emp);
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