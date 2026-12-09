import { useMemo } from "react"
import { useQuery, useQueryClient } from "@tanstack/react-query"
import { supabase } from "@/integrations/supabase/client"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { toast } from "sonner"
import { format, parseISO } from "date-fns"
import { es } from "date-fns/locale"
import { BedDouble, CheckCircle2, Clock, HelpCircle, Sun, TriangleAlert } from "lucide-react"
import { cn } from "@/lib/utils"
import {
  CONFIG_DOMINGO_DEFECTO, MOTIVOS_NO_CONVOCADO, domingosAnteriores, estadoPlazo, franjasDelDomingo,
  fechaHoraArg, limiteConfirmacion, limiteEnTexto, rachaDomingos, senalDomingo, sumarDias, type DomingoConfig, type DomingoFecha,
} from "@/lib/domingoPersonal"

type Fila = { id: string; empleado_id: string; hora_entrada: string; hora_salida: string; estado: string; comentario_rrhh: string | null }
type Motivo = { id: string; empleado_id: string; motivo: string; detalle: string | null }
type Conf = { encargado_id: string; confirmado_at: string }
type Props = {
  fecha: string
  empleados: { id: string; nombre: string; apellido: string }[]
  yoId: string | null
  esRRHH: boolean
  /** Personas de vacaciones o licencia ese domingo: no se convocan ni se les pide motivo. */
  ausentes?: Record<string, string>
  /** Si se filtra por sucursal, qué personas se muestran; la confirmación siempre mira a todo el equipo. */
  mostrar?: Set<string>
}

const db = supabase as any
const clave = (d: string, h: string) => `${d.slice(0, 5)}-${h.slice(0, 5)}`
const corta = (f: string) => `${f.slice(8)}/${f.slice(5, 7)}`

export function PersonalDomingo({ fecha, empleados, yoId, esRRHH, ausentes = {}, mostrar }: Props) {
  const qc = useQueryClient()
  const { data, isLoading } = useQuery({
    queryKey: ["domingo", fecha, yoId],
    queryFn: async () => {
      const [cfg, fec, per, mot, conf, hist, prev] = await Promise.all([
        db.from("domingo_config").select("dia_limite, hora_limite, horarios, umbral_seguidos, domingos_historial").eq("id", 1).maybeSingle(),
        db.from("domingo_fechas").select("fecha, abre, horarios, nota").eq("fecha", fecha).maybeSingle(),
        db.from("domingo_personal").select("id, empleado_id, hora_entrada, hora_salida, estado, comentario_rrhh").eq("fecha", fecha),
        db.from("domingo_no_convocados").select("id, empleado_id, motivo, detalle").eq("fecha", fecha),
        db.from("domingo_confirmaciones").select("encargado_id, confirmado_at").eq("fecha", fecha),
        db.rpc("domingo_historial", { p_fecha: fecha, p_semanas: 12 }),
        db.from("domingo_personal").select("empleado_id, fecha").gte("fecha", sumarDias(fecha, -84)).lt("fecha", fecha),
      ])
      const error = cfg.error || fec.error || per.error || mot.error || conf.error || hist.error || prev.error
      if (error) throw error
      const convocadosAntes: Record<string, string[]> = {}
      for (const h of (prev.data || []) as { empleado_id: string; fecha: string }[]) (convocadosAntes[h.empleado_id] ||= []).push(h.fecha)
      const trabajados: Record<string, string[]> = {}
      for (const h of (hist.data || []) as { empleado_id: string; fecha: string }[]) (trabajados[h.empleado_id] ||= []).push(h.fecha)
      return {
        cfg: { ...CONFIG_DOMINGO_DEFECTO, ...(cfg.data || {}) } as DomingoConfig,
        fec: (fec.data || null) as DomingoFecha | null,
        filas: (per.data || []) as Fila[], motivos: (mot.data || []) as Motivo[], confs: (conf.data || []) as Conf[], trabajados, convocadosAntes,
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

  const filas = useMemo(() => [...empleados].sort((a, b) => a.apellido.localeCompare(b.apellido)).map((e) => {
    const turno = data?.filas.find((f) => f.empleado_id === e.id)
    const motivo = data?.motivos.find((m) => m.empleado_id === e.id)
    const trabajados = data?.trabajados[e.id] || []
    const ausente = ausentes[e.id]
    return {
      e, turno, motivo, trabajados, ausente, racha: rachaDomingos(trabajados, fecha),
      senal: senalDomingo({ trabajados, fecha, umbral: cfg.umbral_seguidos, ventana: cfg.domingos_historial, convocado: !!turno, ausente: !!ausente, tieneMotivo: !!motivo, convocadosAntes: data?.convocadosAntes[e.id] }),
    }
  }), [empleados, data, ausentes, fecha, cfg.umbral_seguidos, cfg.domingos_historial])

  const visibles = mostrar ? filas.filter((f) => mostrar.has(f.e.id)) : filas
  const bloqueado = !esRRHH && !!miConf
  const convocados = filas.filter((f) => f.turno).length
  const faltanMotivos = filas.filter((f) => f.senal === "falta_motivo").length
  const conDescanso = filas.filter((f) => f.senal === "descanso").length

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
    await db.from("domingo_no_convocados").delete().eq("fecha", fecha).eq("empleado_id", empleadoId)
    recargar()
  }
  const setMotivo = async (empleadoId: string, valor: string) => {
    if (valor === "none") { ok((await db.from("domingo_no_convocados").delete().eq("fecha", fecha).eq("empleado_id", empleadoId)).error); return }
    let detalle: string | null = null
    if (valor === "Otro") {
      detalle = window.prompt("Contá brevemente el motivo")?.trim() || null
      if (!detalle) return
    }
    ok((await db.from("domingo_no_convocados").upsert({
      fecha, empleado_id: empleadoId, motivo: valor, detalle, cargado_por: yoId, updated_at: new Date().toISOString(),
    }, { onConflict: "fecha,empleado_id" })).error)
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
  const nomEnc = (id: string) => { const e = empleados.find((x) => x.id === id); return e ? `${e.apellido}, ${e.nombre}` : "Otro encargado" }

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

          <div className="divide-y rounded-md border">
            {visibles.length === 0 && <p className="p-3 text-sm text-muted-foreground">No hay personas en tu equipo para mostrar.</p>}
            {visibles.map(({ e, turno, motivo, trabajados, ausente, racha, senal }) => {
              const actual = turno ? clave(turno.hora_entrada, turno.hora_salida) : "none"
              const opciones = franjas.map((f) => clave(f.desde, f.hasta))
              if (turno && !opciones.includes(actual)) opciones.push(actual)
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
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {senal === "descanso" && <Badge variant="destructive" className="gap-1"><BedDouble className="h-3 w-3" /> Viene fichando {racha} domingos seguidos: necesita descanso</Badge>}
                    {senal === "falta_motivo" && <Badge variant="outline" className="gap-1 border-accent text-accent"><HelpCircle className="h-3 w-3" /> No la estás convocando, ¿hay algún motivo?</Badge>}
                    {turno?.estado === "ajuste_pedido" && <Badge variant="destructive">RRHH pide ajuste: {turno.comentario_rrhh}</Badge>}
                    {ausente ? <Badge variant="secondary">{ausente}</Badge> : (
                      <>
                        <Select value={actual} disabled={bloqueado} onValueChange={(v) => setHorario(e.id, v, turno)}>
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
                        {esRRHH && turno && turno.estado !== "ajuste_pedido" && <Button size="sm" variant="outline" onClick={() => pedirAjuste(turno.id)}>Pedir ajuste</Button>}
                      </>
                    )}
                  </div>
                </div>
              )
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="text-sm">
              <span className="font-semibold">{convocados}</span> convocados{mostrar && visibles.length < filas.length ? " en todo tu equipo" : ""}
              {conDescanso > 0 && <span className="text-destructive"> · {conDescanso} con {cfg.umbral_seguidos}+ domingos seguidos</span>}
              {faltanMotivos > 0 && <span className="text-accent"> · {faltanMotivos} sin motivo</span>}
            </span>
            {!esRRHH && (miConf
              ? <Button size="sm" variant="outline" onClick={reabrir}>Volver a editar</Button>
              : <Button size="sm" onClick={confirmar} disabled={!yoId}><CheckCircle2 className="mr-1 h-4 w-4" /> Confirmar personal del domingo</Button>)}
            {esRRHH && (
              <span className="text-xs text-muted-foreground">
                {data?.confs.length ? `Confirmaron: ${data.confs.map((c) => `${nomEnc(c.encargado_id)} (${fechaHoraArg(c.confirmado_at)})`).join(" · ")}` : "Todavía no confirmó ningún encargado."}
              </span>
            )}
          </div>
          <p className="text-xs text-muted-foreground">Si RRHH pide un ajuste, elegí de nuevo el horario de esa persona. Para cambiar algo después de confirmar, tocá “Volver a editar” y confirmá de nuevo.</p>
        </>
      )}
    </div>
  )
}
