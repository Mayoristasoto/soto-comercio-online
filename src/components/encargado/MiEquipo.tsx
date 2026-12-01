import { useState } from "react"
import { supabase } from "@/integrations/supabase/client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Users } from "lucide-react"
import { toast } from "sonner"
import { AvisoAusenciaDialog } from "./AvisoAusenciaDialog"

type Emp = { id: string; nombre: string; apellido: string; sucursal_id: string | null; puesto_id: string | null }
const CATEGORIAS: Record<string, string> = {
  actitud_positiva: "Felicitación / actitud positiva", mejora_desempeno: "Mejora de desempeño", tardanza: "Tardanza",
  uso_celular: "Uso de celular", no_uso_uniforme: "No usa uniforme", orden_no_acatada: "Orden no acatada", otro: "Otro hecho",
}

// Sin sueldos ni datos sensibles: solo nombre, puesto y sucursal. Las notas las revisa RRHH; el encargado no sanciona.
export function MiEquipo({ empleados, puestos, nomSuc, yoId }: { empleados: Emp[]; puestos: Record<string, string>; nomSuc: (id: string | null) => string; yoId: string | null }) {
  const [nota, setNota] = useState<string | null>(null)
  const [aviso, setAviso] = useState<string | null>(null)
  const [cat, setCat] = useState("actitud_positiva")
  const [titulo, setTitulo] = useState("")
  const [desc, setDesc] = useState("")
  const [enviando, setEnviando] = useState(false)
  const lista = [...empleados].sort((a, b) => a.apellido.localeCompare(b.apellido))

  const guardar = async () => {
    if (!nota || !yoId || !titulo.trim()) { toast.error("Escribí un título"); return }
    setEnviando(true)
    const { error } = await (supabase as any).from("empleados_anotaciones").insert({
      empleado_id: nota, creado_por: yoId, categoria: cat, titulo: titulo.trim(), descripcion: desc.trim() || null,
      requiere_seguimiento: cat !== "actitud_positiva" && cat !== "mejora_desempeno",
    })
    setEnviando(false)
    if (error) { toast.error(error.message.includes("row-level") ? "Solo podés anotar a personas de tu sucursal." : error.message); return }
    toast.success("Nota guardada en el legajo"); setNota(null); setTitulo(""); setDesc("")
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2"><Users className="h-5 w-5 text-primary" /> Mi equipo</CardTitle>
        <CardDescription>{lista.length} personas. Podés dejar notas de hechos o felicitaciones y avisar ausencias; RRHH decide sanciones y licencias.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="divide-y rounded-md border">
          {lista.map((e) => (
            <div key={e.id} className="flex flex-wrap items-center gap-2 p-2 text-sm">
              <span className="min-w-48 font-medium">{e.apellido}, {e.nombre}</span>
              <span className="text-xs text-muted-foreground">{(e.puesto_id && puestos[e.puesto_id]) || "Sin puesto"} · {nomSuc(e.sucursal_id)}</span>
              <div className="ml-auto flex gap-1">
                <Button size="sm" variant="outline" onClick={() => setNota(e.id)}>Anotar</Button>
                <Button size="sm" variant="ghost" onClick={() => setAviso(e.id)}>Aviso de ausencia</Button>
              </div>
            </div>
          ))}
          {lista.length === 0 && <p className="p-3 text-sm text-muted-foreground">Todavía no tenés personas asignadas.</p>}
        </div>
      </CardContent>
      <Dialog open={!!nota} onOpenChange={(o) => !o && setNota(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Nota para el legajo</DialogTitle>
            <DialogDescription>{lista.find((e) => e.id === nota)?.apellido}. Queda a tu nombre y la ve RRHH.</DialogDescription>
          </DialogHeader>
          <div className="space-y-3">
            <div className="space-y-1"><Label>Tipo</Label>
              <Select value={cat} onValueChange={setCat}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{Object.entries(CATEGORIAS).map(([k, v]) => <SelectItem key={k} value={k}>{v}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div className="space-y-1"><Label>Título</Label><Input value={titulo} onChange={(e) => setTitulo(e.target.value)} /></div>
            <div className="space-y-1"><Label>Qué pasó</Label><Textarea value={desc} onChange={(e) => setDesc(e.target.value)} /></div>
          </div>
          <DialogFooter><Button disabled={enviando} onClick={guardar}>Guardar nota</Button></DialogFooter>
        </DialogContent>
      </Dialog>
      <AvisoAusenciaDialog empleados={lista} empleadoId={aviso} yoId={yoId} onClose={() => setAviso(null)} />
    </Card>
  )
}
