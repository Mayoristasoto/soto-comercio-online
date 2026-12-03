CREATE OR REPLACE FUNCTION public.panel_encargado_pedidos(p_gerente uuid DEFAULT NULL)
RETURNS jsonb LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
DECLARE v_admin boolean := has_role(auth.uid(), 'admin_rrhh'); v_ger uuid; v_ids uuid[];
BEGIN
  IF v_admin AND p_gerente IS NULL THEN
    SELECT array_agg(id) INTO v_ids FROM empleados WHERE activo;
  ELSE
    v_ger := CASE WHEN v_admin THEN p_gerente ELSE get_current_empleado() END;
    IF v_ger IS NULL THEN RETURN '[]'::jsonb; END IF;
    SELECT array_agg(x) INTO v_ids FROM encargado_empleados_visibles(v_ger::uuid) x;
  END IF;
  RETURN COALESCE((SELECT jsonb_agg(jsonb_build_object('id',s.id,'empleado_id',s.empleado_id,'empleado',e.apellido||', '||e.nombre,
      'created_at',s.created_at,'estado',s.estado,'descripcion',s.descripcion,'datos',s.datos,'comentario',s.comentarios_aprobacion) ORDER BY s.created_at DESC)
    FROM (SELECT * FROM solicitudes_generales WHERE tipo_solicitud='elemento' AND empleado_id = ANY(v_ids)
          AND created_at >= now() - interval '120 days' ORDER BY created_at DESC LIMIT 100) s
    JOIN empleados e ON e.id = s.empleado_id), '[]'::jsonb);
END $$;
REVOKE EXECUTE ON FUNCTION public.panel_encargado_pedidos(uuid) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.panel_encargado_pedidos(uuid) TO authenticated;

CREATE OR REPLACE FUNCTION public.panel_encargado_marcar_entregado(p_id uuid)
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE v_emp uuid; v_estado text; v_yo uuid := get_current_empleado();
BEGIN
  SELECT empleado_id, estado INTO v_emp, v_estado FROM solicitudes_generales WHERE id = p_id AND tipo_solicitud='elemento';
  IF v_emp IS NULL THEN RAISE EXCEPTION 'Pedido no encontrado'; END IF;
  IF NOT (has_role(auth.uid(),'admin_rrhh') OR v_emp IN (SELECT encargado_empleados_visibles(v_yo))) THEN
    RAISE EXCEPTION 'Sin permiso';
  END IF;
  IF v_estado <> 'aprobada' THEN RAISE EXCEPTION 'Solo se puede entregar un pedido aprobado por RRHH'; END IF;
  UPDATE solicitudes_generales SET datos = COALESCE(datos,'{}'::jsonb) || jsonb_build_object('entregado_at', now(), 'entregado_por', v_yo)
  WHERE id = p_id;
END $$;
REVOKE EXECUTE ON FUNCTION public.panel_encargado_marcar_entregado(uuid) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.panel_encargado_marcar_entregado(uuid) TO authenticated;