ALTER TABLE public.solicitudes_generales DROP CONSTRAINT solicitudes_generales_tipo_solicitud_check;
ALTER TABLE public.solicitudes_generales ADD CONSTRAINT solicitudes_generales_tipo_solicitud_check CHECK (tipo_solicitud = ANY (ARRAY['dia_medico','adelanto_sueldo','permiso','matrimonio','fallecimiento_familiar','nacimiento_hijo','examen_estudiantil','maternidad','paternidad','donacion_sangre','actividad_gremial','licencia_medica','dia_estudio','justificacion_inasistencia','elemento','cambio_horario','confirmacion_semana','aviso_ausencia','revision_tardanza']));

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
    'tardanzas', COALESCE((SELECT jsonb_agg(jsonb_build_object('id',t.id,'empleado_id',t.empleado_id,'fecha',t.fecha_fichaje,'programada',t.hora_programada,'real',t.hora_real,'minutos',t.minutos_retraso,'justificado',t.justificado) ORDER BY t.fecha_fichaje DESC)
      FROM fichajes_tardios t WHERE t.empleado_id = ANY(v_ids) AND t.fecha_fichaje >= p_desde), '[]'::jsonb),
    'pausas', COALESCE((SELECT jsonb_agg(jsonb_build_object('id',p.id,'empleado_id',p.empleado_id,'fecha',p.fecha_fichaje,'minutos',p.minutos_exceso,'duracion',p.duracion_minutos,'permitida',p.duracion_permitida_minutos,'justificado',p.justificado) ORDER BY p.fecha_fichaje DESC)
      FROM fichajes_pausas_excedidas p WHERE p.empleado_id = ANY(v_ids) AND p.fecha_fichaje >= p_desde), '[]'::jsonb)
  );
END $$;
REVOKE EXECUTE ON FUNCTION public.panel_encargado_alertas(date, uuid) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.panel_encargado_alertas(date, uuid) TO authenticated, service_role;