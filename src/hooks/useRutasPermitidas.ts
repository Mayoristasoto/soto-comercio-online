import { useCallback, useEffect, useState } from "react"
import { supabase } from "@/integrations/supabase/client"
import { useRolePreview } from "@/contexts/RolePreviewContext"
import { useEncargadoAccesos } from "@/hooks/useEncargadoAccesos"
import { puedeAbrirRuta, rutasOperativasPersonales } from "@/lib/accesosBase"

/** Dice si el usuario actual puede abrir una pantalla, con la misma regla que aplica el layout. */
export function useRutasPermitidas() {
  const rol = useRolePreview()?.rolEfectivo ?? null
  const { accesos, loading } = useEncargadoAccesos()
  const [personales, setPersonales] = useState<string[] | null>(null)

  useEffect(() => {
    let vigente = true
    // La base solo devuelve los permisos propios.
    supabase.from("empleado_permisos").select("modulo, permiso, habilitado").then(({ data }) => {
      if (vigente) setPersonales(rutasOperativasPersonales(data || []))
    })
    return () => { vigente = false }
  }, [])

  const listo = !!rol && !loading && personales !== null
  const puedeAbrir = useCallback(
    (path: string) => listo && puedeAbrirRuta(rol!, path, { accesos, personales: personales! }),
    [listo, rol, accesos, personales],
  )
  return { listo, puedeAbrir }
}
