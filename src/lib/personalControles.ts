import { supabase } from "@/integrations/supabase/client"

export interface PersonaControl {
  id: string
  nombre: string
  apellido: string
  sucursal_id: string | null
}

/**
 * Personal elegible en Recorrido y Checklist. Quien opera todas las sucursales recibe a todos los
 * activos (solo nombre y sucursal); para el resto vale lo que su rol ya le deja ver.
 */
export async function cargarPersonalControles(): Promise<PersonaControl[]> {
  const { data } = await (supabase as any).rpc("personal_para_controles")
  if (Array.isArray(data) && data.length) return data
  const { data: visibles } = await supabase
    .from("empleados")
    .select("id, nombre, apellido, sucursal_id")
    .eq("activo", true)
    .order("apellido")
  return (visibles as PersonaControl[]) ?? []
}
