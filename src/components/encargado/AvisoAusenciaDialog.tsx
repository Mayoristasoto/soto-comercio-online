import { useEffect, useState } from "react"
import { supabase } from "@/integrations/supabase/client"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { toast } from "sonner"
import { format } from "date-fns"

type Emp = { id: string; nombre: string; apellido: string }
const TIPOS: Record<string, string> = {
  tardanza: "Avisó que llega tarde", ausencia: "Avisó que falta", enfermedad: "Avisó que está enfermo (trae certificado)",
}

// El encargado solo deja el aviso: RRHH decide si se justifica o se carga como licencia.
export function AvisoAusenciaDialog({ empleados, empleadoId, yoId, onClose }: { empleados: Emp[]; empleadoId: string | null; yoId: string | null; onClose: () => void }) {
  const [emp, setEmp] = useState("none")
  const [tipo, setTipo] = useState("ausencia")
  const [fecha, setFecha] = useState(format(new Date(), "yyyy-MM-dd"))
  const [detalle, setDetalle] = useState("")
  const [enviando, setEnviando] = useState(false)
  useEffect(() => { if (empleadoId) { setEmp(empleadoId); setDetalle(""); setFecha(format(new Date(), "yyyy-MM-dd")) } }, [empleadoId])

  const enviar = async () => {
    if (emp === "none") { toast.error("Elegí a la persona"); return }
    setEnviando(true)
    const { error } = await (supabase as any).from("solicitudes_generales").insert({
      empleado_id: emp, tipo_solicitud: "aviso_ausencia", fecha_solicitud: fecha, estado: "pendiente",
      descripcion: `${TIPOS[tipo]}${detalle ? `. ${detalle}` : ""}`,
      datos: { tipo, fecha, cargado_por: yoId, origen: "panel_encargado" },
    })
    setEnviando(false)
    if (error) { toast.error(error.message); return }
    toast.success("Aviso enviado a RRHH"); onClose()
  }

  return (
    <Dialog open={!!empleadoId} onOpenChange={(o) => !o && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Aviso de ausencia o tardanza</DialogTitle>
          <DialogDescription>Queda registrado para RRHH. No cambia fichadas ni anula incidencias.</DialogDescription>
        </DialogHeader>
        <div className="space-y-3">
          <div className="space-y-1"><Label>Persona</Label>
            <Select value={emp} onValueChange={setEmp}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="none">Elegí</SelectItem>
                {empleados.map((e) => <SelectItem key={e.id} value={e.id}>{e.apellido}, {e.nombre}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1"><Label>Qué pasó</Label>
              <Select value={tipo} onValueChange={setTipo}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{Object.entries(TIPOS).map(([k, v]) => <SelectItem key={k} value={k}>{v}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div className="space-y-1"><Label>Día</Label><Input type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} /></div>
          </div>
          <div className="space-y-1"><Label>Detalle (opcional)</Label><Textarea value={detalle} onChange={(e) => setDetalle(e.target.value)} placeholder="Ej.: avisó por WhatsApp a las 7:10, llega 9:00" /></div>
        </div>
        <DialogFooter><Button disabled={enviando} onClick={enviar}>Enviar a RRHH</Button></DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
