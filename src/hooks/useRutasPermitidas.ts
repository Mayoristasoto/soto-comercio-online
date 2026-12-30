import { useCallback, useEffect, useState } from "react"
import { supabase } from "@/integrations/supabase/client"
import { useRolePreview } from "@/contexts/RolePreviewContext"
import { useEncargadoAccesos } from "@/hooks/useEncargadoAccesos"
import { puedeAbrirRuta, rutasOperativasPersonales } from "@/lib/accesosBase"

/** Dice si el usuario actual puede abrir una pantalla, con la misma regla que aplica el layout. */
export function useRutasPermitidas() {
  const preview = useRolePreview()
  const [rolFicha, setRolFicha] = useState<string | null>(null)
  // Igual que el layout: manda el rol de la ficha, porque hay cuentas sin fila en user_roles.
  const rol = preview?.enPreview ? preview.rolEfectivo : rolFicha
  const { accesos, loading } = useEncargadoAccesos()
  const [personales, setPersonales] = useState<string[] | null>(null)

  useEffect(() => {
    let vigente = true
    ;(async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return
      const { data: ficha } = await supabase.from("empleados").select("id, rol").eq("user_id", user.id).maybeSingle()
      if (!ficha) return
      const { data } = await supabase.from("empleado_permisos").select("modulo, permiso, habilitado").eq("empleado_id", ficha.id)
      if (!vigente) return
      setRolFicha(ficha.rol)
      setPersonales(rutasOperativasPersonales(data || []))
    })()
    return () => { vigente = false }
  }, [])

  const listo = !!rol && !loading && personales !== null
  const puedeAbrir = useCallback(
    (path: string) => listo && puedeAbrirRuta(rol!, path, { accesos, personales: personales! }),
    [listo, rol, accesos, personales],
  )
  return { listo, rol, puedeAbrir }
}
