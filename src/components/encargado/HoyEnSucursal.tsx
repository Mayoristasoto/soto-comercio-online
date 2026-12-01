import { useEffect, useRef, useState } from "react"
import { useQuery } from "@tanstack/react-query"
import { supabase } from "@/integrations/supabase/client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Loader2, Radio, Clock, Coffee, TriangleAlert } from "lucide-react"
import { toast } from "sonner"
import { format, subDays } from "date-fns"
import { RevisionTardanzaDialog, Tardanza } from "./RevisionTardanzaDialog"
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
  const hoy = format(new Date(), "yyyy-MM-dd")
  const desde = format(subDays(new Date(), 7), "yyyy-MM-dd")
  const [revisar, setRevisar] = useState<Tardanza | null>(null)
  const [pedidas, setPedidas] = useState<Set<string>>(new Set())
  const al = useQuery({
    queryKey: ["encargado-alertas", desde],
    refetchInterval: 60_000,
    queryFn: async () => {
      const { data, error } = await (supabase as any).rpc("panel_encargado_alertas", { p_desde: desde })
      if (error) throw error
      return data as { tardanzas: any[]; pausas: any[] }
    },
  })
  const yaPedida = (id: string) => pedidas.has(id) || !!(al.data?.tardanzas || []).find((t) => t.id === id)?.revision_at
  const seguir = async (items: { tipo: "tardanza" | "pausa"; id: string; empleado_id: string }[], campo: "hablado" | "revision") => {
    const ahora = new Date().toISOString()
    const { error } = await (supabase as any).from("encargado_alerta_seguimiento").upsert(items.map((i) => ({
      alerta_tipo: i.tipo, alerta_id: i.id, empleado_id: i.empleado_id,
      ...(campo === "hablado" ? { hablado_at: ahora, hablado_por: yoId } : { revision_pedida_at: ahora }),
    })), { onConflict: "alerta_tipo,alerta_id" })
    if (error) { toast.error(error.message); return }
    if (campo === "hablado") toast.success("Marcado como hablado. RRHH ya lo ve.")
    al.refetch()
  }
  const tard = (al.data?.tardanzas || []).filter((t) => ids.has(t.empleado_id))
  const paus = (al.data?.pausas || []).filter((p) => ids.has(p.empleado_id))
  const tardHoy = new Map(tard.filter((t) => t.fecha === hoy).map((t) => [t.empleado_id, t]))
  const pausHoy = new Map<string, number>()
  paus.filter((p) => p.fecha === hoy).forEach((p) => pausHoy.set(p.empleado_id, (pausHoy.get(p.empleado_id) || 0) + p.minutos))
  const nombreDe = (id: string) => { const e = empleados.find((x) => x.id === id); return e ? `${e.apellido}, ${e.nombre}` : "—" }

  // Aviso emergente cuando aparece una alerta nueva mientras el panel está abierto.
  const vistos = useRef<Set<string> | null>(null)
  useEffect(() => {
    if (!al.data) return
    const hoyIds = [...tard.filter((t) => t.fecha === hoy).map((t) => "t" + t.id), ...paus.filter((p) => p.fecha === hoy).map((p) => "p" + p.id)]
    if (vistos.current) {
      tard.filter((t) => t.fecha === hoy && !vistos.current!.has("t" + t.id)).forEach((t) => toast.warning(`${nombreDe(t.empleado_id)} llegó ${t.minutos} min tarde`))
      paus.filter((p) => p.fecha === hoy && !vistos.current!.has("p" + p.id)).forEach((p) => toast.warning(`${nombreDe(p.empleado_id)} se excedió ${p.minutos} min en el descanso`))
    }
    vistos.current = new Set(hoyIds)
  }, [al.data])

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
        {(tardHoy.size > 0 || pausHoy.size > 0) && (
          <div className="rounded-md border border-destructive/50 bg-destructive/10 p-3 text-sm">
            <TriangleAlert className="mr-1 inline h-4 w-4 text-destructive" />
            Hoy: {tardHoy.size} {tardHoy.size === 1 ? "llegada tarde" : "llegadas tarde"} y {pausHoy.size} {pausHoy.size === 1 ? "descanso excedido" : "descansos excedidos"}. Están marcados al lado de cada nombre.
          </div>
        )}
        {q.isLoading && <div className="flex items-center gap-2 text-sm text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" /> Cargando…</div>}
        {q.error && <p className="text-sm text-destructive">No se pudo cargar el estado de hoy.</p>}
        <div className="divide-y rounded-md border">
          {filas.map((r) => (
            <div key={r.empleado_id} className="flex flex-wrap items-center gap-2 p-2 text-sm">
              <span className="min-w-48 font-medium">{r.apellido}, {r.nombre}</span>
              <Badge className={ESTADOS[r.estado]?.c}>{ESTADOS[r.estado]?.t || r.estado}</Badge>
              {tardHoy.get(r.empleado_id) && <Badge variant="destructive"><Clock className="mr-1 h-3 w-3" />Tarde {tardHoy.get(r.empleado_id).minutos} min</Badge>}
              {pausHoy.get(r.empleado_id) && <Badge variant="destructive"><Coffee className="mr-1 h-3 w-3" />Descanso +{pausHoy.get(r.empleado_id)} min</Badge>}
              {r.hora_entrada && <span className="text-xs text-muted-foreground">Entró {hora(r.hora_entrada)}</span>}
              {r.estado === "descanso" && <span className="text-xs text-muted-foreground">desde {hora(r.hora_evento)}</span>}
              {tardHoy.get(r.empleado_id) && (yaPedida(tardHoy.get(r.empleado_id).id)
                ? <Badge variant="outline">Revisión pedida</Badge>
                : <Button size="sm" variant="outline" onClick={() => setRevisar(tardHoy.get(r.empleado_id))}>Pedir revisión</Button>)}
              <Button size="sm" variant="ghost" className="ml-auto" onClick={() => setAviso(r.empleado_id)}>Avisó que falta / llega tarde</Button>
            </div>
          ))}
          {!q.isLoading && filas.length === 0 && <p className="p-3 text-sm text-muted-foreground">No hay personas de tu equipo para hoy.</p>}
        </div>
        <div className="space-y-2">
          <h3 className="text-sm font-semibold">Últimos 7 días, por persona</h3>
          <div className="divide-y rounded-md border">
            {[...new Set([...tard, ...paus].map((x) => x.empleado_id))].map((eid) => {
              const ts = tard.filter((t) => t.empleado_id === eid), ps = paus.filter((p) => p.empleado_id === eid)
              const items = [...ts.map((t) => ({ tipo: "tardanza" as const, ...t })), ...ps.map((p) => ({ tipo: "pausa" as const, ...p }))]
              const sinHablar = items.filter((i) => !i.hablado_at && !i.justificado)
              const ultHablado = items.filter((i) => i.hablado_at).sort((a, b) => b.hablado_at.localeCompare(a.hablado_at))[0]
              const aRevisar = ts.find((t) => !t.justificado && !yaPedida(t.id))
              return (
                <div key={eid} className="flex flex-wrap items-center gap-2 p-2 text-sm">
                  <span className="min-w-48 font-medium">{nombreDe(eid)}</span>
                  <div className="flex flex-1 flex-wrap gap-1">
                    {items.sort((a, b) => b.fecha.localeCompare(a.fecha)).map((i) => (
                      <Badge key={i.tipo + i.id} variant={i.hablado_at || i.justificado ? "outline" : "secondary"} className="font-normal"
                        title={i.tipo === "tardanza" ? `Debía ${i.programada?.slice(0, 5)}, entró ${i.real?.slice(0, 5)}` : `Descanso de ${i.duracion} min`}>
                        {i.tipo === "tardanza" ? <Clock className="mr-1 h-3 w-3 text-destructive" /> : <Coffee className="mr-1 h-3 w-3 text-destructive" />}
                        {i.fecha.slice(8)}/{i.fecha.slice(5, 7)} · {i.tipo === "tardanza" ? `${i.minutos}′ tarde` : `+${i.minutos}′`}
                        {i.revision_at || pedidas.has(i.id) ? " · en revisión" : ""}
                      </Badge>
                    ))}
                  </div>
                  {sinHablar.length > 0
                    ? <Button size="sm" onClick={() => seguir(sinHablar.map((i) => ({ tipo: i.tipo, id: i.id, empleado_id: eid })), "hablado")}>Ya lo hablé</Button>
                    : ultHablado && <span className="text-xs text-primary">✓ Hablado {new Date(ultHablado.hablado_at).toLocaleDateString("es-AR", { day: "2-digit", month: "2-digit", timeZone: "America/Argentina/Buenos_Aires" })}{ultHablado.hablado_por ? ` · ${ultHablado.hablado_por.split(" ")[0]}` : ""}</span>}
                  {aRevisar && <Button size="sm" variant="ghost" onClick={() => setRevisar(aRevisar)}>Pedir revisión</Button>}
                </div>
              )
            })}
            {!al.isLoading && tard.length + paus.length === 0 && <p className="p-3 text-sm text-muted-foreground">Sin llegadas tarde ni descansos excedidos.</p>}
          </div>
        </div>
      </CardContent>
      <RevisionTardanzaDialog t={revisar} nombre={revisar ? nombreDe(revisar.empleado_id) : ""} onClose={() => setRevisar(null)} onEnviado={(id) => { setPedidas(new Set([...pedidas, id])); if (revisar) seguir([{ tipo: "tardanza", id, empleado_id: revisar.empleado_id }], "revision") }} />
      <AvisoAusenciaDialog empleados={empleados} empleadoId={aviso} yoId={yoId} onClose={() => setAviso(null)} />
    </Card>
  )
}
