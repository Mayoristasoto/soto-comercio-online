ALTER FUNCTION public.tiene_permiso_operativo(text) SECURITY INVOKER;
ALTER FUNCTION public.puede_operar_sucursal(text,uuid) SECURITY INVOKER;
ALTER FUNCTION public.puede_operar_checklist(uuid) SECURITY INVOKER;
ALTER FUNCTION public.puede_operar_foto_control(text) SECURITY INVOKER;