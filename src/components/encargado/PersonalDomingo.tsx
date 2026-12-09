import { useMemo, useState } from "react"
import { useQuery, useQueryClient } from "@tanstack/react-query"
import { supabase } from "@/integrations/supabase/client"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { toast } from "sonner"
import { format, parseISO } from "date-fns"
import { es } from "date-fns/locale"
import { BedDouble, CheckCircle2, ChevronDown, ChevronRight, Clock, HelpCircle, Sun, TriangleAlert, Users } from "lucide-react"
import { cn } from "@/lib/utils"
import {
  CONFIG_DOMINGO_DEFECTO, MOTIVOS_NO_CONVOCADO, domingosAnteriores, estadoPlazo, franjasDelDomingo,
  fechaHoraArg, limiteConfirmacion, limiteEnTexto, rachaDomingos, senalDomingo, sumarDias, type DomingoConfig, type DomingoFecha,
} from "@/lib/domingoPersonal"

type Fila = { id: string; empleado_id: string; hora_entrada: string; hora_salida: string; estado: string; comentario_rrhh: string | null; cargado_por: string | null; sucursal_id: string | null }
type Motivo = { id: string; empleado_id: string; motivo: string; detalle: string | null; cargado_por: string | null }
type Conf = { encargado_id: string; confirmado_at: string }
type Persona = { id: string; nombre: string; apellido: string; sucursal_id: string | null; sucursal: string | null; ausencia: string | null }
type Props = {
  fecha: string
  /** El equipo propio del encargado: tiene prioridad y es el que se exige para confirmar. */
  empleados: { id: string; nombre: string; apellido: string }[]
  yoId: string | null
  esRRHH: boolean
  /** Personas de vacaciones o licencia ese domingo: no se convocan ni se les pide motivo. */
  ausentes?: Record<string, string>
  /** Si se filtra por sucursal, qué personas del equipo se muestran; la confirmación siempre mira a todo el equipo. */
  mostrar?: Set<string>
}

const db = supabase as any
const clave = (d: string, h: string) => `${d.slice(0, 5)}-${h.slice(0, 5)}`
const corta = (f: string) => `${f.slice(8)}/${f.slice(5, 7)}`

export function PersonalDomingo({ fecha, empleados, yoId, esRRHH, ausentes = {}, mostrar }: Props) {
  const qc = useQueryClient()
  const [verOtros, setVerOtros] = useState(false)
  const { data, isLoading } = useQuery({
    queryKey: ["domingo", fecha, yoId],
    queryFn: async () => {
      const [cfg, fec, per, mot, conf, hist, prev, pool] = await Promise.all([
        db.from("domingo_config").select("dia_limite, hora_limite, horarios, umbral_seguidos, domingos_historial, sucursales_sin_domingo").eq("id", 1).maybeSingle(),
        db.from("domingo_fechas").select("fecha, abre, horarios, nota").eq("fecha", fecha).maybeSingle(),
        db.from("domingo_personal").select("id, empleado_id, hora_entrada, hora_salida, estado, comentario_rrhh, cargado_por, sucursal_id").eq("fecha", fecha),
        db.from("domingo_no_convocados").select("id, empleado_id, motivo, detalle, cargado_por").eq("fecha", fecha),
        db.from("domingo_confirmaciones").select("encargado_id, confirmado_at").eq("fecha", fecha),
        db.rpc("domingo_historial", { p_fecha: fecha, p_semanas: 12 }),
        db.from("domingo_personal").select("empleado_id, fecha").gte("fecha", sumarDias(fecha, -84)).lt("fecha", fecha),
        db.rpc("domingo_empleados", { p_fecha: fecha }),
      ])
      const error = cfg.error || fec.error || per.error || mot.error || conf.error || hist.error || prev.error || pool.error
      if (error) throw error
      const convocadosAntes: Record<string, string[]> = {}
      for (const h of (prev.data || []) as { empleado_id: string; fecha: string }[]) (convocadosAntes[h.empleado_id] ||= []).push(h.fecha)
      const trabajados: Record<string, string[]> = {}
      for (const h of (hist.data || []) as { empleado_id: string; fecha: string }[]) (trabajados[h.empleado_id] ||= []).push(h.fecha)
      return {
        cfg: { ...CONFIG_DOMINGO_DEFECTO, ...(cfg.data || {}) } as DomingoConfig,
        fec: (fec.data || null) as DomingoFecha | null,
        filas: (per.data || []) as Fila[], motivos: (mot.data || []) as Motivo[], confs: (conf.data || []) as Conf[], trabajados, convocadosAntes,
        pool: (pool.data || []) as Persona[],
      }
    },
  })
  const recargar = () => qc.invalidateQueries({ queryKey: ["domingo", fecha] })

  const cfg = data?.cfg || CONFIG_DOMINGO_DEFECTO
  const { abre, franjas } = franjasDelDomingo(cfg, data?.fec)
  const anteriores = useMemo(() => domingosAnteriores(fecha, cfg.domingos_historial).reverse(), [fecha, cfg.domingos_historial])
  const miConf = data?.confs.find((c) => c.encargado_id === yoId)
  const plazo = estadoPlazo(fecha, cfg, new Date(), !!miConf)
  const limite = limiteConfirmacion(fecha, cfg.dia_limite, cfg.hora_limite)

  const pool = data?.pool || []
  const nomPersona = (id: string | null) => { const e = pool.find((x) => x.id === id) || empleados.find((x) => x.id === id); return e ? `${e.apellido}, ${e.nombre}` : "otro encargado" }
  const nomSuc = (id: string | null) => pool.find((x) => x.sucursal_id === id)?.sucursal || "otra sucursal"

  const armar = (e: { id: string; nombre: string; apellido: string }, propio: boolean, ausente?: string | null) => {
    const turno = data?.filas.find((f) => f.empleado_id === e.id)
    const motivos = (data?.motivos || []).filter((m) => m.empleado_id === e.id)
    const motivo = motivos.find((m) => m.cargado_por === yoId)
    const trabajados = data?.trabajados[e.id] || []
    return {
      e, propio, turno, motivo, otrosMotivos: motivos.filter((m) => m !== motivo), trabajados, ausente: ausente || null,
      racha: rachaDomingos(trabajados, fecha),
      // Puede tocar la fila quien la cargó; sobre su propio equipo el encargado tiene prioridad.
      editable: esRRHH || propio || !turno || turno.cargado_por === yoId,
      senal: senalDomingo({
        trabajados, fecha, umbral: cfg.umbral_seguidos, ventana: cfg.domingos_historial, convocado: !!turno, ausente: !!ausente,
        tieneMotivo: esRRHH ? motivos.length > 0 : !!motivo, convocadosAntes: data?.convocadosAntes[e.id],
      }),
    }
  }
  const porApellido = <T extends { apellido: string }>(l: T[]) => [...l].sort((a, b) => a.apellido.localeCompare(b.apellido))
  const propiosIds = useMemo(() => new Set(empleados.map((e) => e.id)), [empleados])
  const filas = porApellido(empleados).map((e) => armar(e, true, ausentes[e.id] || pool.find((p) => p.id === e.id)?.ausencia))
  // Personal de sucursales que no abren los domingos: disponible para cualquier encargado, siempre a la vista.
  const sinDomingo = new Set(cfg.sucursales_sin_domingo || [])
  const todosOtros = porApellido(pool.filter((p) => !propiosIds.has(p.id))).map((p) => ({ ...armar(p, false, p.ausencia), sucursal: p.sucursal || "Sin sucursal", libre: !!p.sucursal_id && sinDomingo.has(p.sucursal_id) }))
  const disponibles = todosOtros.filter((o) => o.libre)
  const otros = todosOtros.filter((o) => !o.libre)
  const otrosPorSucursal = Array.from(new Set(otros.map((o) => o.sucursal))).sort().map((s) => ({ sucursal: s, filas: otros.filter((o) => o.sucursal === s) }))

  const visibles = mostrar ? filas.filter((f) => mostrar.has(f.e.id)) : filas
  const bloqueado = !esRRHH && !!miConf
  const convocados = esRRHH ? (data?.filas.length || 0) : (data?.filas || []).filter((f) => f.cargado_por === yoId).length
  const pedidosAfuera = otros.filter((o) => o.turno && o.turno.cargado_por === yoId).length
  const pedidosTotalAfuera = todosOtros.filter((o) => o.turno && o.turno.cargado_por === yoId).length
  const faltanMotivos = filas.filter((f) => f.senal === "falta_motivo").length
  const conDescanso = [...filas, ...todosOtros].filter((f) => f.senal === "descanso" && (esRRHH || f.propio || f.turno?.cargado_por === yoId)).length
  const sinConvocarAfuera = otros.filter((o) => o.senal === "falta_motivo").length
  const otrosAbierto = verOtros || pedidosAfuera > 0

  const ok = (error: any, msg?: string) => {
    if (error) { toast.error(error.message); return false }
    if (msg) toast.success(msg)
    recargar(); return true
  }
  const setHorario = async (empleadoId: string, valor: string, turno?: Fila) => {
    if (valor === "none") {
      if (turno) ok((await db.from("domingo_personal").delete().eq("id", turno.id)).error)
      return
    }
    const [desde, hasta] = valor.split("-")
    const { error } = await db.from("domingo_personal").upsert({
      fecha, empleado_id: empleadoId, hora_entrada: desde, hora_salida: hasta, cargado_por: yoId, estado: "cargado", comentario_rrhh: null,
    }, { onConflict: "fecha,empleado_id" })
    if (!ok(error)) return
    await db.from("domingo_no_convocados").delete().eq("fecha", fecha).eq("empleado_id", empleadoId).eq("cargado_por", yoId)
    recargar()
  }
  const setMotivo = async (empleadoId: string, valor: string) => {
    if (!yoId) return
    if (valor === "none") { ok((await db.from("domingo_no_convocados").delete().eq("fecha", fecha).eq("empleado_id", empleadoId).eq("cargado_por", yoId)).error); return }
    let detalle: string | null = null
    if (valor === "Otro") {
      detalle = window.prompt("Contá brevemente el motivo")?.trim() || null
      if (!detalle) return
    }
    ok((await db.from("domingo_no_convocados").upsert({
      fecha, empleado_id: empleadoId, motivo: valor, detalle, cargado_por: yoId, updated_at: new Date().toISOString(),
    }, { onConflict: "fecha,empleado_id,cargado_por" })).error)
  }
  const pedirAjuste = async (id: string) => {
    const c = window.prompt("¿Qué ajuste le pedís al encargado?")
    if (!c) return
    ok((await db.from("domingo_personal").update({ estado: "ajuste_pedido", comentario_rrhh: c }).eq("id", id)).error, "Ajuste pedido")
  }
  const confirmar = async () => {
    if (!yoId) return
    if (faltanMotivos > 0) {
      const ocultos = filas.filter((f) => f.senal === "falta_motivo" && !visibles.includes(f)).length
      toast.error(ocultos > 0 ? `Falta el motivo de ${ocultos} persona(s) de otra sucursal: sacá el filtro para verlas` : "Antes de confirmar, indicá el motivo de quienes no estás convocando")
      return
    }
    ok((await db.from("domingo_confirmaciones").insert({ fecha, encargado_id: yoId })).error, "Personal del domingo confirmado")
  }
  const reabrir = async () => {
    if (!yoId) return
    ok((await db.from("domingo_confirmaciones").delete().eq("fecha", fecha).eq("encargado_id", yoId)).error)
  }

  const textoLimite = limiteEnTexto(limite)

  const renglon = ({ e, propio, turno, motivo, otrosMotivos, trabajados, ausente, racha, senal, editable, libre }: ReturnType<typeof armar> & { libre?: boolean; sucursal?: string }) => {
    const sinNadie = !!libre && !turno && !ausente && senal !== "falta_motivo"
    const actual = turno ? clave(turno.hora_entrada, turno.hora_salida) : "none"
    const opciones = franjas.map((f) => clave(f.desde, f.hasta))
    if (turno && !opciones.includes(actual)) opciones.push(actual)
    const deOtro = !!turno && turno.cargado_por !== yoId && !esRRHH
    return (
      <div key={e.id} className={cn("flex flex-wrap items-center gap-x-3 gap-y-2 p-2 text-sm", senal === "descanso" && "bg-destructive/5", senal === "falta_motivo" && "bg-accent/10")}>
        <div className="min-w-40 flex-1">
          <div className="font-medium">{e.apellido}, {e.nombre}</div>
          <div className="mt-1 flex items-center gap-1" aria-label={`Domingos fichados de los últimos ${anteriores.length}: ${anteriores.filter((d) => trabajados.includes(d)).length}`}>
            {anteriores.map((d) => (
              <span key={d} title={`${corta(d)}: ${trabajados.includes(d) ? "fichó" : "no vino"}`}
                className={cn("inline-block h-2.5 w-2.5 rounded-full", trabajados.includes(d) ? "bg-primary" : "border border-muted-foreground/50")} />
            ))}
            {racha >= 2 && <span className="ml-1 text-xs text-muted-foreground">{racha} seguidos</span>}
          </div>
          {otrosMotivos.length > 0 && (
            <div className="mt-1 text-xs text-muted-foreground">
              {otrosMotivos.map((m) => `${nomPersona(m.cargado_por)}: ${m.motivo}${m.detalle ? ` (${m.detalle})` : ""}`).join(" · ")}
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {senal === "descanso" && <Badge variant="destructive" className="gap-1"><BedDouble className="h-3 w-3" /> Viene fichando {racha} domingos seguidos: necesita descanso</Badge>}
          {senal === "falta_motivo" && <Badge variant="outline" className="gap-1 border-accent text-accent"><HelpCircle className="h-3 w-3" /> Nadie la está convocando, ¿hay algún motivo?</Badge>}
          {sinNadie && <Badge variant="outline" className="gap-1 border-accent text-accent"><HelpCircle className="h-3 w-3" /> Disponible: todavía nadie la convocó</Badge>}
          {deOtro && <Badge variant="secondary">La pidió {nomPersona(turno!.cargado_por)} para {nomSuc(turno!.sucursal_id)}</Badge>}
          {esRRHH && turno && <Badge variant="secondary">{nomSuc(turno.sucursal_id)} · cargó {nomPersona(turno.cargado_por)}</Badge>}
          {turno?.estado === "ajuste_pedido" && <Badge variant="destructive">RRHH pide ajuste: {turno.comentario_rrhh}</Badge>}
          {ausente ? <Badge variant="secondary">{ausente}</Badge> : (
            <>
              <Select value={actual} disabled={bloqueado || !editable} onValueChange={(v) => setHorario(e.id, v, turno)}>
                <SelectTrigger className="h-8 w-36" aria-label={`Horario de ${e.apellido}`}><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">No convocar</SelectItem>
                  {opciones.map((o) => <SelectItem key={o} value={o}>{o.replace("-", "–")}</SelectItem>)}
                </SelectContent>
              </Select>
              {!turno && (
                <Select value={motivo?.motivo || "none"} disabled={bloqueado} onValueChange={(v) => setMotivo(e.id, v)}>
                  <SelectTrigger className="h-8 w-48" aria-label={`Motivo de ${e.apellido}`}><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">Sin motivo cargado</SelectItem>
                    {MOTIVOS_NO_CONVOCADO.map((m) => <SelectItem key={m} value={m}>{m}</SelectItem>)}
                  </SelectContent>
                </Select>
              )}
              {!turno && motivo?.detalle && <span className="text-xs text-muted-foreground">“{motivo.detalle}”</span>}
              {deOtro && propio && <span className="text-xs text-muted-foreground">Es de tu equipo: podés cambiarlo</span>}
              {esRRHH && turno && turno.estado !== "ajuste_pedido" && <Button size="sm" variant="outline" onClick={() => pedirAjuste(turno.id)}>Pedir ajuste</Button>}
            </>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-3 rounded-md border p-3">
      <div className="flex flex-wrap items-center gap-2">
        <div className="flex items-center gap-2 font-semibold"><Sun className="h-4 w-4 text-accent" /> Personal para el domingo {format(parseISO(fecha), "d 'de' MMMM", { locale: es })}</div>
        {abre && !esRRHH && (
          plazo === "confirmado" ? <Badge className="gap-1"><CheckCircle2 className="h-3 w-3" /> Confirmado el {fechaHoraArg(miConf!.confirmado_at)}</Badge>
          : plazo === "vencido" ? <Badge variant="destructive" className="gap-1"><TriangleAlert className="h-3 w-3" /> Fuera de plazo: vencía el {textoLimite}</Badge>
          : plazo === "vence_hoy" ? <Badge variant="destructive" className="gap-1"><Clock className="h-3 w-3" /> Vence hoy a las {fechaHoraArg(limite).split(" ")[1]}</Badge>
          : <Badge variant="secondary" className="gap-1"><Clock className="h-3 w-3" /> Confirmar antes del {textoLimite}</Badge>
        )}
        {abre && esRRHH && <Badge variant="secondary" className="gap-1"><Clock className="h-3 w-3" /> Plazo: {textoLimite}</Badge>}
      </div>

      {data?.fec?.nota && <p className="rounded-md bg-muted p-2 text-sm"><span className="font-medium">Nota de RRHH:</span> {data.fec.nota}</p>}
      {isLoading && <p className="text-sm text-muted-foreground">Cargando…</p>}
      {!abre && <p className="text-sm text-muted-foreground">RRHH marcó este domingo como cerrado: no hay que convocar personal.</p>}

      {abre && !isLoading && (
        <>
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
            <span>Horarios habilitados: <span className="font-medium text-foreground">{franjas.map((f) => `${f.desde}–${f.hasta}`).join(" · ")}</span></span>
            <span className="flex items-center gap-1"><span className="inline-block h-2.5 w-2.5 rounded-full bg-primary" /> fichó ese domingo</span>
            <span className="flex items-center gap-1"><span className="inline-block h-2.5 w-2.5 rounded-full border border-muted-foreground/50" /> no vino</span>
          </div>

          <div>
            <div className="mb-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">{esRRHH ? "Personal" : "Tu equipo (primero)"}</div>
            <div className="divide-y rounded-md border">
              {visibles.length === 0 && <p className="p-3 text-sm text-muted-foreground">No hay personas en tu equipo para mostrar.</p>}
              {visibles.map(renglon)}
            </div>
          </div>

          {disponibles.length > 0 && (
            <div>
              <div className="mb-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">Disponibles para cualquier sucursal</div>
              <div className="divide-y rounded-md border border-accent/40">{disponibles.map(renglon)}</div>
              <p className="mt-1 text-xs text-muted-foreground">Su sucursal ({Array.from(new Set(disponibles.map((d) => d.sucursal))).join(", ")}) no abre los domingos: tenelos en cuenta para que no queden afuera.</p>
            </div>
          )}

          {otros.length > 0 && (
            <div>
              <Button variant="ghost" size="sm" className="gap-1 px-1" aria-expanded={otrosAbierto} onClick={() => setVerOtros(!otrosAbierto)}>
                {otrosAbierto ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                <Users className="h-4 w-4" /> Pedir personal de otras sucursales ({otros.length})
                {pedidosAfuera > 0 && <Badge className="ml-1">{pedidosAfuera} pedidos por vos</Badge>}
                {sinConvocarAfuera > 0 && <Badge variant="outline" className="ml-1 border-accent text-accent">{sinConvocarAfuera} sin convocar</Badge>}
              </Button>
              {otrosAbierto && (
                <div className="mt-1 space-y-3">
                  <p className="text-xs text-muted-foreground">Primero convocá a tu equipo. Si alguien ya fue pedido por otro encargado, lo ves acá y no se puede duplicar; el encargado de su sucursal tiene prioridad.</p>
                  {otrosPorSucursal.map((g) => (
                    <div key={g.sucursal}>
                      <div className="mb-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">{g.sucursal}</div>
                      <div className="divide-y rounded-md border">{g.filas.map(renglon)}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3">
            <span className="text-sm">
              <span className="font-semibold">{convocados}</span> {esRRHH ? "convocados en total" : "convocados por vos"}
              {pedidosTotalAfuera > 0 && !esRRHH && <span className="text-muted-foreground"> ({pedidosTotalAfuera} de otra sucursal)</span>}
              {conDescanso > 0 && <span className="text-destructive"> · {conDescanso} con {cfg.umbral_seguidos}+ domingos seguidos</span>}
              {faltanMotivos > 0 && <span className="text-accent"> · {faltanMotivos} de tu equipo sin motivo</span>}
            </span>
            {!esRRHH && (miConf
              ? <Button size="sm" variant="outline" onClick={reabrir}>Volver a editar</Button>
              : <Button size="sm" onClick={confirmar} disabled={!yoId}><CheckCircle2 className="mr-1 h-4 w-4" /> Confirmar personal del domingo</Button>)}
            {esRRHH && (
              <span className="text-xs text-muted-foreground">
                {data?.confs.length ? `Confirmaron: ${data.confs.map((c) => `${nomPersona(c.encargado_id)} (${fechaHoraArg(c.confirmado_at)})`).join(" · ")}` : "Todavía no confirmó ningún encargado."}
              </span>
            )}
          </div>
          <p className="text-xs text-muted-foreground">Si RRHH pide un ajuste, elegí de nuevo el horario de esa persona. Para cambiar algo después de confirmar, tocá “Volver a editar” y confirmá de nuevo.</p>
        </>
      )}
    </div>
  )
}
