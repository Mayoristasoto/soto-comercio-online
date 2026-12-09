import { useEffect, useState } from "react"
import { useQuery, useQueryClient } from "@tanstack/react-query"
import { supabase } from "@/integrations/supabase/client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { toast } from "sonner"
import { BedDouble, CheckCircle2, Plus, Sun, Trash2, TriangleAlert } from "lucide-react"
import {
  CONFIG_DOMINGO_DEFECTO, DIAS_LIMITE, esDomingo, estadoPlazo, franjasValidas, hoyArgentina, limiteConfirmacion,
  fechaHoraArg, limiteEnTexto, proximoDomingo, rachaDomingos, type DomingoConfig, type DomingoFecha, type Franja,
} from "@/lib/domingoPersonal"

const db = supabase as any
const corta = (f: string) => `${f.slice(8)}/${f.slice(5, 7)}`
const limpiar = (fr: Franja[]) => fr.map((f) => ({ desde: f.desde.slice(0, 5), hasta: f.hasta.slice(0, 5) }))

function EditorFranjas({ valor, onChange }: { valor: Franja[]; onChange: (f: Franja[]) => void }) {
  return (
    <div className="space-y-2">
      {valor.map((f, i) => (
        <div key={i} className="flex items-center gap-2">
          <Input type="time" className="h-9 w-28" aria-label={`Entrada ${i + 1}`} value={f.desde} onChange={(e) => onChange(valor.map((x, j) => j === i ? { ...x, desde: e.target.value } : x))} />
          <span className="text-sm text-muted-foreground">a</span>
          <Input type="time" className="h-9 w-28" aria-label={`Salida ${i + 1}`} value={f.hasta} onChange={(e) => onChange(valor.map((x, j) => j === i ? { ...x, hasta: e.target.value } : x))} />
          <Button size="icon" variant="ghost" aria-label="Quitar horario" onClick={() => onChange(valor.filter((_, j) => j !== i))}><Trash2 className="h-4 w-4" /></Button>
        </div>
      ))}
      <Button size="sm" variant="outline" onClick={() => onChange([...valor, { desde: "08:00", hasta: "13:00" }])}><Plus className="mr-1 h-4 w-4" /> Agregar horario</Button>
    </div>
  )
}

export default function ConfigDomingo() {
  const qc = useQueryClient()
  const [cfg, setCfg] = useState<DomingoConfig>(CONFIG_DOMINGO_DEFECTO)
  const [fecha, setFecha] = useState(() => proximoDomingo(hoyArgentina(new Date())))
  const [abre, setAbre] = useState(true)
  const [propios, setPropios] = useState(false)
  const [franjas, setFranjas] = useState<Franja[]>([])
  const [nota, setNota] = useState("")

  const { data: guardada } = useQuery({
    queryKey: ["domingo-config"],
    queryFn: async () => {
      const { data, error } = await db.from("domingo_config").select("dia_limite, hora_limite, horarios, umbral_seguidos, domingos_historial, sucursales_sin_domingo").eq("id", 1).maybeSingle()
      if (error) throw error
      return data ? ({ ...data, hora_limite: data.hora_limite.slice(0, 5), horarios: limpiar(data.horarios || []) } as DomingoConfig) : CONFIG_DOMINGO_DEFECTO
    },
  })
  useEffect(() => { if (guardada) setCfg(guardada) }, [guardada])

  const { data: sucursales = [] } = useQuery({
    queryKey: ["domingo-sucursales"],
    queryFn: async () => ((await supabase.from("sucursales").select("id, nombre").eq("activa", true).order("nombre")).data || []) as { id: string; nombre: string }[],
  })
  const cerradas = cfg.sucursales_sin_domingo || []
  const valida = esDomingo(fecha)
  const { data: dia } = useQuery({
    queryKey: ["domingo-admin", fecha],
    enabled: valida,
    queryFn: async () => {
      const [fec, per, mot, conf, enc, emp, hist, suc] = await Promise.all([
        db.from("domingo_fechas").select("fecha, abre, horarios, nota").eq("fecha", fecha).maybeSingle(),
        db.from("domingo_personal").select("empleado_id, hora_entrada, hora_salida, cargado_por, sucursal_id").eq("fecha", fecha).order("hora_entrada"),
        db.from("domingo_no_convocados").select("empleado_id, motivo, detalle, cargado_por").eq("fecha", fecha),
        db.from("domingo_confirmaciones").select("encargado_id, confirmado_at").eq("fecha", fecha),
        db.from("empleados").select("id, nombre, apellido").eq("rol", "gerente_sucursal").eq("activo", true).order("apellido"),
        db.from("empleados").select("id, nombre, apellido").eq("activo", true),
        db.rpc("domingo_historial", { p_fecha: fecha, p_semanas: 12 }),
        db.from("sucursales").select("id, nombre"),
      ])
      const error = fec.error || per.error || mot.error || conf.error || enc.error || emp.error || hist.error || suc.error
      if (error) throw error
      const trabajados: Record<string, string[]> = {}
      for (const h of (hist.data || []) as { empleado_id: string; fecha: string }[]) (trabajados[h.empleado_id] ||= []).push(h.fecha)
      return {
        fec: (fec.data || null) as DomingoFecha | null, per: per.data || [], mot: mot.data || [], conf: conf.data || [],
        enc: enc.data || [], nombres: Object.fromEntries((emp.data || []).map((e: any) => [e.id, `${e.apellido}, ${e.nombre}`])) as Record<string, string>, trabajados,
        sucursales: Object.fromEntries((suc.data || []).map((x: any) => [x.id, x.nombre])) as Record<string, string>,
      }
    },
  })
  useEffect(() => {
    const f = dia?.fec
    setAbre(f ? f.abre : true)
    setPropios(!!f?.horarios?.length)
    setFranjas(f?.horarios?.length ? limpiar(f.horarios) : [])
    setNota(f?.nota || "")
  }, [dia?.fec, fecha])

  const refrescar = () => { qc.invalidateQueries({ queryKey: ["domingo-config"] }); qc.invalidateQueries({ queryKey: ["domingo-admin"] }); qc.invalidateQueries({ queryKey: ["domingo"] }) }

  const guardarGeneral = async () => {
    if (!franjasValidas(cfg.horarios)) { toast.error("Cargá al menos un horario, con la salida después de la entrada"); return }
    const { data: u } = await supabase.auth.getUser()
    const { error } = await db.from("domingo_config").update({
      dia_limite: cfg.dia_limite, hora_limite: cfg.hora_limite, horarios: limpiar(cfg.horarios),
      umbral_seguidos: cfg.umbral_seguidos, domingos_historial: cfg.domingos_historial, sucursales_sin_domingo: cfg.sucursales_sin_domingo || [], updated_at: new Date().toISOString(), updated_by: u.user?.id || null,
    }).eq("id", 1)
    if (error) { toast.error(error.message); return }
    toast.success("Configuración del domingo guardada"); refrescar()
  }
  const guardarFecha = async () => {
    if (!valida) { toast.error("Elegí una fecha que sea domingo"); return }
    if (abre && propios && !franjasValidas(franjas)) { toast.error("Cargá al menos un horario, con la salida después de la entrada"); return }
    const { data: u } = await supabase.auth.getUser()
    const { error } = await db.from("domingo_fechas").upsert({
      fecha, abre, horarios: abre && propios ? limpiar(franjas) : null, nota: nota.trim() || null, updated_at: new Date().toISOString(), updated_by: u.user?.id || null,
    }, { onConflict: "fecha" })
    if (error) { toast.error(error.message); return }
    toast.success(`Domingo ${corta(fecha)} guardado`); refrescar()
  }
  const quitarFecha = async () => {
    const { error } = await db.from("domingo_fechas").delete().eq("fecha", fecha)
    if (error) { toast.error(error.message); return }
    toast.success("Ese domingo vuelve a usar la configuración general"); refrescar()
  }

  const limite = valida ? limiteConfirmacion(fecha, cfg.dia_limite, cfg.hora_limite) : null
  const nom = (id: string | null) => (id && dia?.nombres[id]) || "—"

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Sun className="h-5 w-5 text-accent" /> Personal del domingo</CardTitle>
          <CardDescription>Hasta cuándo tiene el encargado para confirmar, qué horarios puede usar y cuándo avisar que alguien necesita descanso.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-1">
              <Label>Día límite para confirmar</Label>
              <Select value={String(cfg.dia_limite)} onValueChange={(v) => setCfg({ ...cfg, dia_limite: Number(v) })}>
                <SelectTrigger aria-label="Día límite"><SelectValue /></SelectTrigger>
                <SelectContent>{DIAS_LIMITE.map((d, i) => <SelectItem key={d} value={String(i + 1)}>{d} anterior</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div className="space-y-1">
              <Label htmlFor="dom-hora">Hora límite</Label>
              <Input id="dom-hora" type="time" value={cfg.hora_limite} onChange={(e) => setCfg({ ...cfg, hora_limite: e.target.value })} />
            </div>
            <div className="space-y-1">
              <Label>Avisar descanso a partir de</Label>
              <Select value={String(cfg.umbral_seguidos)} onValueChange={(v) => setCfg({ ...cfg, umbral_seguidos: Number(v) })}>
                <SelectTrigger aria-label="Domingos seguidos"><SelectValue /></SelectTrigger>
                <SelectContent>{[2, 3, 4, 5, 6].map((n) => <SelectItem key={n} value={String(n)}>{n} domingos seguidos</SelectItem>)}</SelectContent>
              </Select>
              <p className="text-xs text-muted-foreground">También pide motivo cuando alguien que venía los domingos lleva esa cantidad sin ser convocado.</p>
            </div>
            <div className="space-y-1">
              <Label>Domingos que se muestran en el historial</Label>
              <Select value={String(cfg.domingos_historial)} onValueChange={(v) => setCfg({ ...cfg, domingos_historial: Number(v) })}>
                <SelectTrigger aria-label="Historial"><SelectValue /></SelectTrigger>
                <SelectContent>{[4, 6, 8, 10, 12].map((n) => <SelectItem key={n} value={String(n)}>Últimos {n}</SelectItem>)}</SelectContent>
              </Select>
            </div>
          </div>
          <div className="space-y-2">
            <Label>Horarios habilitados para los domingos</Label>
            <EditorFranjas valor={cfg.horarios} onChange={(h) => setCfg({ ...cfg, horarios: h })} />
          </div>
          <div className="space-y-2">
            <Label>Sucursales que no abren los domingos</Label>
            <p className="text-xs text-muted-foreground">Su personal les aparece a todos los encargados como disponible para convocar, así no queda afuera.</p>
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              {sucursales.map((s) => (
                <div key={s.id} className="flex items-center gap-2">
                  <Switch id={`dom-suc-${s.id}`} checked={cerradas.includes(s.id)}
                    onCheckedChange={(v) => setCfg({ ...cfg, sucursales_sin_domingo: v ? [...cerradas, s.id] : cerradas.filter((x) => x !== s.id) })} />
                  <Label htmlFor={`dom-suc-${s.id}`} className="font-normal">{s.nombre}</Label>
                </div>
              ))}
            </div>
          </div>
          <Button onClick={guardarGeneral}>Guardar configuración</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Un domingo en particular</CardTitle>
          <CardDescription>Cambiá los horarios de una fecha, marcala como cerrada o dejale una nota al encargado. Abajo ves cómo viene la confirmación.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="flex flex-wrap items-end gap-4">
            <div className="space-y-1">
              <Label htmlFor="dom-fecha">Domingo</Label>
              <Input id="dom-fecha" type="date" step={7} className="w-44" value={fecha} onChange={(e) => e.target.value && setFecha(e.target.value)} />
            </div>
            {limite && <p className="pb-2 text-sm text-muted-foreground">Los encargados tienen hasta el {limiteEnTexto(limite)}.</p>}
          </div>
          {!valida && <p className="text-sm text-destructive">Esa fecha no es domingo.</p>}

          {valida && (
            <>
              <div className="flex items-center gap-2"><Switch id="dom-abre" checked={abre} onCheckedChange={setAbre} /><Label htmlFor="dom-abre">Ese domingo se trabaja</Label></div>
              {abre && (
                <div className="space-y-2">
                  <div className="flex items-center gap-2"><Switch id="dom-propios" checked={propios} onCheckedChange={(v) => { setPropios(v); if (v && franjas.length === 0) setFranjas(limpiar(cfg.horarios)) }} /><Label htmlFor="dom-propios">Usar horarios distintos a los generales</Label></div>
                  {propios && <EditorFranjas valor={franjas} onChange={setFranjas} />}
                </div>
              )}
              <div className="space-y-1">
                <Label htmlFor="dom-nota">Nota para el encargado (opcional)</Label>
                <Input id="dom-nota" value={nota} maxLength={200} onChange={(e) => setNota(e.target.value)} placeholder="Ej.: Hay inventario, convocar un repositor más" />
              </div>
              <div className="flex flex-wrap gap-2">
                <Button onClick={guardarFecha}>Guardar este domingo</Button>
                {dia?.fec && <Button variant="outline" onClick={quitarFecha}>Volver a la configuración general</Button>}
              </div>

              <div className="space-y-2 border-t pt-4">
                <h3 className="font-semibold">Confirmación de los encargados</h3>
                {(dia?.enc || []).length === 0 && <p className="text-sm text-muted-foreground">No hay encargados activos.</p>}
                <div className="flex flex-wrap gap-2">
                  {(dia?.enc || []).map((g: any) => {
                    const c = dia!.conf.find((x: any) => x.encargado_id === g.id)
                    const estado = estadoPlazo(fecha, cfg, new Date(), !!c)
                    return (
                      <Badge key={g.id} variant={estado === "confirmado" ? "default" : estado === "en_plazo" ? "secondary" : "destructive"} className="gap-1">
                        {estado === "confirmado" ? <CheckCircle2 className="h-3 w-3" /> : estado !== "en_plazo" ? <TriangleAlert className="h-3 w-3" /> : null}
                        {g.apellido}, {g.nombre}: {estado === "confirmado" ? `confirmó ${fechaHoraArg(c.confirmado_at)}` : estado === "vencido" ? "fuera de plazo" : estado === "vence_hoy" ? "vence hoy" : "pendiente"}
                      </Badge>
                    )
                  })}
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-1">
                  <h3 className="font-semibold">Convocados ({dia?.per.length || 0})</h3>
                  {(dia?.per || []).length === 0 && <p className="text-sm text-muted-foreground">Nadie cargado todavía.</p>}
                  {(dia?.per || []).map((p: any) => {
                    const racha = rachaDomingos(dia!.trabajados[p.empleado_id] || [], fecha)
                    return (
                      <div key={p.empleado_id} className="flex flex-wrap items-center gap-2 text-sm">
                        <span className="font-medium">{nom(p.empleado_id)}</span>
                        <span>{p.hora_entrada.slice(0, 5)}–{p.hora_salida.slice(0, 5)}</span>
                        {racha >= cfg.umbral_seguidos && <Badge variant="destructive" className="gap-1"><BedDouble className="h-3 w-3" /> {racha} domingos seguidos</Badge>}
                        <span className="text-xs text-muted-foreground">{p.sucursal_id && dia!.sucursales[p.sucursal_id] ? `para ${dia!.sucursales[p.sucursal_id]} · ` : ""}cargó {nom(p.cargado_por)}</span>
                      </div>
                    )
                  })}
                </div>
                <div className="space-y-1">
                  <h3 className="font-semibold">No convocados con motivo ({dia?.mot.length || 0})</h3>
                  {(dia?.mot || []).length === 0 && <p className="text-sm text-muted-foreground">Sin motivos cargados.</p>}
                  {(dia?.mot || []).map((m: any, i: number) => (
                    <div key={i} className="text-sm">
                      <span className="font-medium">{nom(m.empleado_id)}</span>: {m.motivo}{m.detalle ? ` — ${m.detalle}` : ""}
                      <span className="text-xs text-muted-foreground"> · anotó {nom(m.cargado_por)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
