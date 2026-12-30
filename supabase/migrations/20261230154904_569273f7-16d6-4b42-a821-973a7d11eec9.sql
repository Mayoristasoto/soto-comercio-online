CREATE OR REPLACE FUNCTION public.personal_para_controles()
RETURNS TABLE (id uuid, nombre text, apellido text, sucursal_id uuid)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path TO 'public'
AS $$
  SELECT e.id, e.nombre::text, e.apellido::text, e.sucursal_id
  FROM public.empleados e
  WHERE e.activo
    AND EXISTS (
      SELECT 1
      FROM public.empleados yo
      JOIN public.empleado_permisos p ON p.empleado_id = yo.id
      WHERE yo.user_id = auth.uid()
        AND yo.activo
        AND p.habilitado
        AND p.modulo IN ('checklist', 'recorrido')
        AND p.permiso = 'operar_todas'
    )
  ORDER BY e.apellido, e.nombre;
$$;
REVOKE ALL ON FUNCTION public.personal_para_controles() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.personal_para_controles() TO authenticated;