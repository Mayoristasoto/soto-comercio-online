export type EstiloCartelera = "primario" | "alerta" | "suave"

export const ESTILOS_CARTELERA: Record<EstiloCartelera, { label: string; clase: string }> = {
  primario: { label: "Violeta institucional", clase: "bg-gradient-to-r from-[#4b0d6d] to-[#95198d] text-white" },
  alerta: { label: "Naranja destacado", clase: "bg-gradient-to-r from-[#e04403] to-[#f0782f] text-white" },
  suave: { label: "Claro", clase: "bg-muted text-foreground border" },
}

export interface NovedadCartelera {
  id: string
  titulo: string
  mensaje: string
  estilo: EstiloCartelera
  enlace_url: string | null
  enlace_texto: string | null
  sucursal_id: string | null
  fecha_desde: string
  fecha_hasta: string | null
  activa: boolean
  orden: number
}
