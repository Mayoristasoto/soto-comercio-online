CREATE TABLE public.encargado_alerta_seguimiento (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  alerta_tipo text NOT NULL CHECK (alerta_tipo IN ('tardanza','pausa')),
  alerta_id uuid NOT NULL,
  empleado_id uuid NOT NULL,
  hablado_por uuid,
  hablado_at timestamptz,
  revision_pedida_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (alerta_tipo, alerta_id)
);
GRANT SELECT, INSERT, UPDATE ON public.encargado_alerta_seguimiento TO authenticated;
GRANT ALL ON public.encargado_alerta_seguimiento TO service_role;
ALTER TABLE public.encargado_alerta_seguimiento ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Ver seguimiento propio o RRHH" ON public.encargado_alerta_seguimiento FOR SELECT TO authenticated
  USING (has_role(auth.uid(),'admin_rrhh') OR empleado_id IN (SELECT encargado_empleados_visibles(get_current_empleado())));
CREATE POLICY "Encargado registra seguimiento de su equipo" ON public.encargado_alerta_seguimiento FOR INSERT TO authenticated
  WITH CHECK (has_role(auth.uid(),'admin_rrhh') OR empleado_id IN (SELECT encargado_empleados_visibles(get_current_empleado())));
CREATE POLICY "Encargado actualiza seguimiento de su equipo" ON public.encargado_alerta_seguimiento FOR UPDATE TO authenticated
  USING (has_role(auth.uid(),'admin_rrhh') OR empleado_id IN (SELECT encargado_empleados_visibles(get_current_empleado())))
  WITH CHECK (has_role(auth.uid(),'admin_rrhh') OR empleado_id IN (SELECT encargado_empleados_visibles(get_current_empleado())));

CREATE OR REPLACE FUNCTION public.panel_encargado_alertas(p_desde date, p_gerente uuid DEFAULT NULL)
RETURNS jsonb LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
DECLARE v_admin boolean := has_role(auth.uid(), 'admin_rrhh'); v_ger uuid; v_ids uuid[];
BEGIN
  IF v_admin AND p_gerente IS NULL THEN
    SELECT array_agg(id) INTO v_ids FROM empleados WHERE activo;
  ELSE
    v_ger := CASE WHEN v_admin THEN p_gerente ELSE get_current_empleado() END;
    IF v_ger IS NULL THEN RETURN '{}'::jsonb; END IF;
    SELECT array_agg(x) INTO v_ids FROM encargado_empleados_visibles(v_ger::uuid) x;
  END IF;
  RETURN jsonb_build_object(
    'tardanzas', COALESCE((SELECT jsonb_agg(jsonb_build_object('id',t.id,'empleado_id',t.empleado_id,'fecha',t.fecha_fichaje,'programada',t.hora_programada,'real',t.hora_real,'minutos',t.minutos_retraso,'justificado',t.justificado,
        'hablado_at',s.hablado_at,'hablado_por',(SELECT e.apellido||' '||e.nombre FROM empleados e WHERE e.id=s.hablado_por),'revision_at',s.revision_pedida_at) ORDER BY t.fecha_fichaje DESC)
      FROM fichajes_tardios t LEFT JOIN encargado_alerta_seguimiento s ON s.alerta_tipo='tardanza' AND s.alerta_id=t.id
      WHERE t.empleado_id = ANY(v_ids) AND t.fecha_fichaje >= p_desde), '[]'::jsonb),
    'pausas', COALESCE((SELECT jsonb_agg(jsonb_build_object('id',p.id,'empleado_id',p.empleado_id,'fecha',p.fecha_fichaje,'minutos',p.minutos_exceso,'duracion',p.duracion_minutos,'permitida',p.duracion_permitida_minutos,'justificado',p.justificado,
        'hablado_at',s.hablado_at,'hablado_por',(SELECT e.apellido||' '||e.nombre FROM empleados e WHERE e.id=s.hablado_por),'revision_at',s.revision_pedida_at) ORDER BY p.fecha_fichaje DESC)
      FROM fichajes_pausas_excedidas p LEFT JOIN encargado_alerta_seguimiento s ON s.alerta_tipo='pausa' AND s.alerta_id=p.id
      WHERE p.empleado_id = ANY(v_ids) AND p.fecha_fichaje >= p_desde), '[]'::jsonb)
  );
END $$;