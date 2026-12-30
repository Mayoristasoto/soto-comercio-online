import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useQuery, useQueryClient } from "@tanstack/react-query"
import { format } from "date-fns"
import { supabase } from "@/integrations/supabase/client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { toast } from "sonner"
import { CalendarDays, HandCoins, Shirt, ClipboardList } from "lucide-react"
import { NuevaSolicitud } from "@/components/solicitudes/NuevaSolicitud"
import { MisVacaciones } from "@/components/vacaciones/MisVacaciones"
import { useRutasPermitidas } from "@/hooks/useRutasPermitidas"
import { useRolePreview } from "@/contexts/RolePreviewContext"

const TIPOS: Record<string, string> = {
  adelanto_sueldo: "Adelanto de sueldo", elemento: "Uniforme / EPP", dia_medico: "Día médico", permiso: "Permiso",
  licencia_medica: "Licencia médica", cambio_horario: "Cambio de horario", vacaciones: "Vacaciones",
}
const ESTADOS: Record<string, { label: string; v: "default" | "secondary" | "destructive" | "outline" }> = {
  pendiente: { label: "Pendiente", v: "secondary" }, aprobada: { label: "Aprobada", v: "default" },
  rechazada: { label: "Rechazada", v: "destructive" }, cancelada: { label: "Cancelada", v: "outline" }, gozadas: { label: "Gozadas", v: "outline" },
}
const ELEMENTOS = ["Remera", "Chomba", "Pantalón", "Buzo", "Campera", "Calzado de seguridad", "Guantes", "Otro"]
const fecha = (d: string) => d ? d.slice(0, 10).split("-").reverse().join("/") : ""

export function MisSolicitudesPortal({ empleadoId }: { empleadoId: string }) {
  const qc = useQueryClient()
  const navigate = useNavigate()
  const { listo, puedeAbrir } = useRutasPermitidas()
  const rol = useRolePreview()?.rolEfectivo ?? undefined
  const [dialogo, setDialogo] = useState<"none" | "adelanto" | "uniforme" | "vacaciones">("none")
  const [u, setU] = useState({ elemento: "none", talle: "", cantidad: 1, motivo: "none", detalle: "" })
  const [enviando, setEnviando] = useState(false)

  const { data: items = [], isLoading } = useQuery({
    queryKey: ["mis-solicitudes-portal", empleadoId],
    queryFn: async () => {
      const [g, v] = await Promise.all([
        (supabase as any).from("solicitudes_generales").select("id, tipo_solicitud, estado, descripcion, fecha_solicitud, comentarios_aprobacion, monto, created_at").eq("empleado_id", empleadoId).neq("tipo_solicitud", "confirmacion_semana").order("created_at", { ascending: false }).limit(50),
        (supabase as any).from("solicitudes_vacaciones").select("id, estado, fecha_inicio, fecha_fin, created_at").eq("empleado_id", empleadoId).order("created_at", { ascending: false }).limit(20),
      ])
      const gen = (g.data || []).map((r: any) => ({ id: r.id, tipo: r.tipo_solicitud, estado: r.estado, detalle: r.descripcion || (r.monto ? `$ ${Number(r.monto).toLocaleString("es-AR")}` : ""), comentario: r.comentarios_aprobacion, creado: r.created_at }))
      const vac = (v.data || []).map((r: any) => ({ id: r.id, tipo: "vacaciones", estado: r.estado, detalle: `Del ${fecha(r.fecha_inicio)} al ${fecha(r.fecha_fin)}`, comentario: null, creado: r.created_at }))
      return [...gen, ...vac].sort((a, b) => (b.creado || "").localeCompare(a.creado || ""))
    },
  })

  const enviarUniforme = async () => {
    if (u.elemento === "none") { toast.error("Elegí qué necesitás"); return }
    setEnviando(true)
    const motivo = u.motivo === "none" ? "" : u.motivo
    const { error } = await (supabase as any).from("solicitudes_generales").insert({
      empleado_id: empleadoId, tipo_solicitud: "elemento", fecha_solicitud: format(new Date(), "yyyy-MM-dd"), estado: "pendiente",
      descripcion: `${u.elemento}${u.talle ? ` talle ${u.talle}` : ""} x${u.cantidad}${motivo ? ` — ${motivo}` : ""}${u.detalle ? `. ${u.detalle}` : ""}`,
      datos: { elemento: u.elemento, talle: u.talle, cantidad: u.cantidad, motivo, origen: "portal_empleado", solicitado_por: empleadoId },
    })
    setEnviando(false)
    if (error) { toast.error(error.message); return }
    toast.success("Pedido enviado a RRHH")
    setDialogo("none"); setU({ elemento: "none", talle: "", cantidad: 1, motivo: "none", detalle: "" })
    qc.invalidateQueries({ queryKey: ["mis-solicitudes-portal", empleadoId] })
  }

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-3">
        <Button variant="outline" className="h-auto py-4 flex-col gap-1" disabled={!listo} onClick={() => puedeAbrir("/vacaciones") ? navigate("/vacaciones") : setDialogo("vacaciones")}><CalendarDays className="h-6 w-6 text-primary" /><span className="font-semibold">Vacaciones</span><span className="text-xs text-muted-foreground">Ver días y pedir</span></Button>
        <Button variant="outline" className="h-auto py-4 flex-col gap-1" onClick={() => setDialogo("adelanto")}><HandCoins className="h-6 w-6 text-primary" /><span className="font-semibold">Adelanto o permiso</span><span className="text-xs text-muted-foreground">Adelanto, día médico o permiso</span></Button>
        <Button variant="outline" className="h-auto py-4 flex-col gap-1" onClick={() => setDialogo("uniforme")}><Shirt className="h-6 w-6 text-primary" /><span className="font-semibold">Uniforme / EPP</span><span className="text-xs text-muted-foreground">Pedir ropa o elementos</span></Button>
      </div>

      <Card>
        <CardHeader><CardTitle className="flex items-center gap-2"><ClipboardList className="h-5 w-5" /> Mis solicitudes</CardTitle><CardDescription>Estado de todo lo que pediste</CardDescription></CardHeader>
        <CardContent className="space-y-2">
          {isLoading && <p className="text-sm text-muted-foreground">Cargando…</p>}
          {!isLoading && !items.length && <p className="text-sm text-muted-foreground">Todavía no hiciste ninguna solicitud.</p>}
          {items.map((s: any) => {
            const e = ESTADOS[s.estado] || { label: s.estado, v: "outline" as const }
            return (
              <div key={s.tipo + s.id} className="flex flex-wrap items-start gap-2 border rounded-lg p-3">
                <div className="flex-1 min-w-[180px]">
                  <p className="font-medium">{TIPOS[s.tipo] || s.tipo}</p>
                  {s.detalle && <p className="text-sm text-muted-foreground">{s.detalle}</p>}
                  {s.comentario && <p className="text-xs mt-1">RRHH: {s.comentario}</p>}
                </div>
                <div className="text-right space-y-1"><Badge variant={e.v}>{e.label}</Badge><p className="text-xs text-muted-foreground">{fecha(s.creado)}</p></div>
              </div>
            )
          })}
        </CardContent>
      </Card>

      <Dialog open={dialogo === "adelanto"} onOpenChange={(o) => { if (!o) { setDialogo("none"); qc.invalidateQueries({ queryKey: ["mis-solicitudes-portal", empleadoId] }) } }}>
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto"><DialogHeader><DialogTitle>Nueva solicitud</DialogTitle></DialogHeader><NuevaSolicitud empleadoId={empleadoId} /></DialogContent>
      </Dialog>

      <Dialog open={dialogo === "vacaciones"} onOpenChange={(o) => { if (!o) { setDialogo("none"); qc.invalidateQueries({ queryKey: ["mis-solicitudes-portal", empleadoId] }) } }}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto"><DialogHeader><DialogTitle>Mis vacaciones</DialogTitle></DialogHeader><MisVacaciones empleadoId={empleadoId} rol={rol} /></DialogContent>
      </Dialog>

      <Dialog open={dialogo === "uniforme"} onOpenChange={(o) => !o && setDialogo("none")}>
        <DialogContent className="max-w-md">
          <DialogHeader><DialogTitle>Pedir uniforme o EPP</DialogTitle></DialogHeader>
          <div className="space-y-3">
            <div className="space-y-1"><Label>Qué necesitás</Label>
              <Select value={u.elemento} onValueChange={(v) => setU({ ...u, elemento: v })}><SelectTrigger><SelectValue placeholder="Elegí" /></SelectTrigger>
                <SelectContent><SelectItem value="none">Elegí</SelectItem>{ELEMENTOS.map((x) => <SelectItem key={x} value={x}>{x}</SelectItem>)}</SelectContent></Select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1"><Label htmlFor="u-talle">Talle</Label><Input id="u-talle" value={u.talle} onChange={(e) => setU({ ...u, talle: e.target.value })} /></div>
              <div className="space-y-1"><Label htmlFor="u-cant">Cantidad</Label><Input id="u-cant" type="number" min={1} value={u.cantidad} onChange={(e) => setU({ ...u, cantidad: Math.max(1, Number(e.target.value)) })} /></div>
            </div>
            <div className="space-y-1"><Label>Motivo</Label>
              <Select value={u.motivo} onValueChange={(v) => setU({ ...u, motivo: v })}><SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent><SelectItem value="none">Sin especificar</SelectItem><SelectItem value="Ingreso">Ingreso</SelectItem><SelectItem value="Rotura">Rotura</SelectItem><SelectItem value="Desgaste">Desgaste</SelectItem><SelectItem value="Cambio de talle">Cambio de talle</SelectItem></SelectContent></Select>
            </div>
            <div className="space-y-1"><Label htmlFor="u-det">Detalle (opcional)</Label><Textarea id="u-det" rows={2} value={u.detalle} onChange={(e) => setU({ ...u, detalle: e.target.value })} /></div>
            <Button className="w-full" onClick={enviarUniforme} disabled={enviando}>Enviar pedido</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
