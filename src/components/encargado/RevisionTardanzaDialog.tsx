import { useEffect, useState } from "react"
import { supabase } from "@/integrations/supabase/client"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { toast } from "sonner"
import { format } from "date-fns"

const MOTIVOS: Record<string, string> = {
  cambio_horario: "Tenía un cambio de horario", autorizado: "Yo lo autoricé a entrar más tarde",
  tramite: "Trámite o motivo personal avisado", error_fichaje: "Error al fichar / kiosco", otro: "Otro motivo",
}
export type Tardanza = { id: string; empleado_id: string; fecha: string; programada: string; real: string; minutos: number }

// El encargado solo pide la revisión; RRHH decide si la justifica o la anula.
export function RevisionTardanzaDialog({ t, nombre, onClose, onEnviado }: { t: Tardanza | null; nombre: string; onClose: () => void; onEnviado: (id: string) => void }) {
  const [motivo, setMotivo] = useState("cambio_horario")
  const [detalle, setDetalle] = useState("")
  const [enviando, setEnviando] = useState(false)
  useEffect(() => { setMotivo("cambio_horario"); setDetalle("") }, [t?.id])
  if (!t) return null
  const enviar = async () => {
    setEnviando(true)
    const { error } = await (supabase as any).from("solicitudes_generales").insert({
      empleado_id: t.empleado_id, tipo_solicitud: "revision_tardanza", fecha_solicitud: format(new Date(), "yyyy-MM-dd"), estado: "pendiente",
      descripcion: `Revisar llegada tarde del ${t.fecha.slice(8)}/${t.fecha.slice(5, 7)} (${t.minutos} min): ${MOTIVOS[motivo]}${detalle ? `. ${detalle}` : ""}`,
      datos: { tardio_id: t.id, fecha: t.fecha, minutos: t.minutos, motivo, origen: "panel_encargado" },
    })
    setEnviando(false)
    if (error) { toast.error(error.message); return }
    toast.success("Pedido de revisión enviado a RRHH"); onEnviado(t.id); onClose()
  }
  return (
    <Dialog open onOpenChange={(o) => !o && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Pedir revisión de llegada tarde</DialogTitle>
          <DialogDescription>{nombre} · {t.fecha.slice(8)}/{t.fecha.slice(5, 7)} · debía entrar {t.programada?.slice(0, 5)}, entró {t.real?.slice(0, 5)} ({t.minutos} min). RRHH decide si se justifica.</DialogDescription>
        </DialogHeader>
        <div className="space-y-3">
          <div className="space-y-1"><Label>Motivo</Label>
            <Select value={motivo} onValueChange={setMotivo}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>{Object.entries(MOTIVOS).map(([k, v]) => <SelectItem key={k} value={k}>{v}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <div className="space-y-1"><Label>Detalle (opcional)</Label><Textarea value={detalle} onChange={(e) => setDetalle(e.target.value)} placeholder="Ej.: esa semana entraba 08:30 por cambio con Lamas" /></div>
        </div>
        <DialogFooter><Button disabled={enviando} onClick={enviar}>Enviar a RRHH</Button></DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
