import { useState } from "react"
import { useQuery } from "@tanstack/react-query"
import { supabase } from "@/integrations/supabase/client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Loader2, Radio } from "lucide-react"
import { AvisoAusenciaDialog } from "./AvisoAusenciaDialog"

type Emp = { id: string; nombre: string; apellido: string }
const ESTADOS: Record<string, { t: string; c: string; o: number }> = {
  trabajando: { t: "Trabajando", c: "bg-primary text-primary-foreground", o: 1 },
  descanso: { t: "En descanso", c: "bg-secondary text-secondary-foreground", o: 2 },
  ausente: { t: "Sin fichar", c: "bg-destructive text-destructive-foreground", o: 0 },
  finalizado: { t: "Terminó", c: "bg-muted text-muted-foreground", o: 3 },
  vacaciones: { t: "Vacaciones", c: "bg-accent text-accent-foreground", o: 4 },
  licencia: { t: "Licencia", c: "bg-accent text-accent-foreground", o: 4 },
  franco: { t: "Franco", c: "bg-muted text-muted-foreground", o: 5 },
}
const hora = (ts?: string | null) => ts ? new Date(ts).toLocaleTimeString("es-AR", { hour: "2-digit", minute: "2-digit", timeZone: "America/Argentina/Buenos_Aires" }) : ""

export function HoyEnSucursal({ empleados, yoId }: { empleados: Emp[]; yoId: string | null }) {
  const ids = new Set(empleados.map((e) => e.id))
  const [aviso, setAviso] = useState<string | null>(null)
  const q = useQuery({
    queryKey: ["encargado-hoy"],
    refetchInterval: 60_000,
    queryFn: async () => {
      const { data, error } = await (supabase as any).rpc("dashboard_estado_personal_hoy")
      if (error) throw error
      return (data || []) as any[]
    },
  })
  const filas = (q.data || []).filter((r) => ids.has(r.empleado_id))
    .sort((a, b) => (ESTADOS[a.estado]?.o ?? 9) - (ESTADOS[b.estado]?.o ?? 9) || a.apellido.localeCompare(b.apellido))
  const cuenta = (e: string) => filas.filter((r) => r.estado === e).length

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2"><Radio className="h-5 w-5 text-primary" /> Hoy en la sucursal</CardTitle>
        <CardDescription>Se actualiza solo cada minuto. Si alguien avisó que falta o llega tarde, cargalo para que RRHH lo sepa.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
          {["trabajando", "descanso", "ausente", "finalizado"].map((e) => (
            <div key={e} className="rounded-md border bg-muted/40 p-3">
              <div className="text-2xl font-bold">{cuenta(e)}</div>
              <div className="text-xs text-muted-foreground">{ESTADOS[e].t}</div>
            </div>
          ))}
        </div>
        {q.isLoading && <div className="flex items-center gap-2 text-sm text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" /> Cargando…</div>}
        {q.error && <p className="text-sm text-destructive">No se pudo cargar el estado de hoy.</p>}
        <div className="divide-y rounded-md border">
          {filas.map((r) => (
            <div key={r.empleado_id} className="flex flex-wrap items-center gap-2 p-2 text-sm">
              <span className="min-w-48 font-medium">{r.apellido}, {r.nombre}</span>
              <Badge className={ESTADOS[r.estado]?.c}>{ESTADOS[r.estado]?.t || r.estado}</Badge>
              {r.hora_entrada && <span className="text-xs text-muted-foreground">Entró {hora(r.hora_entrada)}</span>}
              {r.estado === "descanso" && <span className="text-xs text-muted-foreground">desde {hora(r.hora_evento)}</span>}
              <Button size="sm" variant="ghost" className="ml-auto" onClick={() => setAviso(r.empleado_id)}>Avisó que falta / llega tarde</Button>
            </div>
          ))}
          {!q.isLoading && filas.length === 0 && <p className="p-3 text-sm text-muted-foreground">No hay personas de tu equipo para hoy.</p>}
        </div>
      </CardContent>
      <AvisoAusenciaDialog empleados={empleados} empleadoId={aviso} yoId={yoId} onClose={() => setAviso(null)} />
    </Card>
  )
}
