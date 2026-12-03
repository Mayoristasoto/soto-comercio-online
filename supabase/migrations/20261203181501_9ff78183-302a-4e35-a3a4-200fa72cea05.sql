CREATE TABLE public.cartelera_novedades (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  titulo text NOT NULL,
  mensaje text NOT NULL DEFAULT '',
  estilo text NOT NULL DEFAULT 'primario',
  enlace_url text,
  enlace_texto text,
  sucursal_id uuid REFERENCES public.sucursales(id) ON DELETE SET NULL,
  fecha_desde date NOT NULL DEFAULT (now() AT TIME ZONE 'America/Argentina/Buenos_Aires')::date,
  fecha_hasta date,
  activa boolean NOT NULL DEFAULT true,
  orden integer NOT NULL DEFAULT 0,
  creado_por uuid,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.cartelera_novedades TO authenticated;
GRANT ALL ON public.cartelera_novedades TO service_role;
ALTER TABLE public.cartelera_novedades ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Ver cartelera vigente o RRHH" ON public.cartelera_novedades
FOR SELECT TO authenticated
USING (
  public.current_user_is_admin()
  OR (
    activa
    AND fecha_desde <= (now() AT TIME ZONE 'America/Argentina/Buenos_Aires')::date
    AND (fecha_hasta IS NULL OR fecha_hasta >= (now() AT TIME ZONE 'America/Argentina/Buenos_Aires')::date)
    AND (sucursal_id IS NULL OR sucursal_id = public.current_user_sucursal_id())
  )
);
CREATE POLICY "RRHH crea cartelera" ON public.cartelera_novedades FOR INSERT TO authenticated WITH CHECK (public.current_user_is_admin());
CREATE POLICY "RRHH edita cartelera" ON public.cartelera_novedades FOR UPDATE TO authenticated USING (public.current_user_is_admin()) WITH CHECK (public.current_user_is_admin());
CREATE POLICY "RRHH borra cartelera" ON public.cartelera_novedades FOR DELETE TO authenticated USING (public.current_user_is_admin());

CREATE OR REPLACE FUNCTION public.cartelera_touch() RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN NEW.updated_at = now(); RETURN NEW; END; $$;
CREATE TRIGGER cartelera_touch BEFORE UPDATE ON public.cartelera_novedades FOR EACH ROW EXECUTE FUNCTION public.cartelera_touch();