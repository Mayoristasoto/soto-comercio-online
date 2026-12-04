import { useState } from "react"
import { supabase } from "@/integrations/supabase/client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Users, Printer } from "lucide-react"
import { Checkbox } from "@/components/ui/checkbox"
import { generarPlanillasCaja } from "@/utils/planillaCajaPDF"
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
  const [cajaAbierta, setCajaAbierta] = useState(false)
  const [mesCaja, setMesCaja] = useState(() => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}` })
  const [selCaja, setSelCaja] = useState<Set<string>>(new Set())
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
        <div className="pt-1"><Button size="sm" variant="outline" onClick={() => { setSelCaja(new Set(lista.map((e) => e.id))); setCajaAbierta(true) }}><Printer className="mr-1 h-4 w-4" /> Planillas de caja</Button></div>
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
      <Dialog open={cajaAbierta} onOpenChange={setCajaAbierta}>
        <DialogContent className="max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Imprimir planillas de caja</DialogTitle>
            <DialogDescription>Una hoja por persona con los días del mes, balance, firmas y observaciones.</DialogDescription>
          </DialogHeader>
          <div className="space-y-3">
            <div className="space-y-1"><Label>Mes</Label><Input type="month" value={mesCaja} onChange={(e) => setMesCaja(e.target.value)} /></div>
            <div className="flex items-center justify-between text-sm">
              <span>{selCaja.size} seleccionadas</span>
              <Button size="sm" variant="ghost" onClick={() => setSelCaja(selCaja.size === lista.length ? new Set() : new Set(lista.map((e) => e.id)))}>{selCaja.size === lista.length ? "Ninguna" : "Todas"}</Button>
            </div>
            <div className="divide-y rounded-md border">
              {lista.map((e) => (
                <label key={e.id} className="flex cursor-pointer items-center gap-2 p-2 text-sm">
                  <Checkbox checked={selCaja.has(e.id)} onCheckedChange={(c) => { const n = new Set(selCaja); c ? n.add(e.id) : n.delete(e.id); setSelCaja(n) }} />
                  {e.apellido}, {e.nombre}
                </label>
              ))}
            </div>
          </div>
          <DialogFooter>
            <Button disabled={selCaja.size === 0 || !mesCaja} onClick={() => {
              const [a, m] = mesCaja.split("-").map(Number)
              generarPlanillasCaja(lista.filter((e) => selCaja.has(e.id)).map((e) => `${e.nombre.split(" ")[0]} ${e.apellido.split(" ")[0]}`), a, m)
              setCajaAbierta(false)
            }}><Printer className="mr-1 h-4 w-4" /> Descargar PDF</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <AvisoAusenciaDialog empleados={lista} empleadoId={aviso} yoId={yoId} onClose={() => setAviso(null)} />
    </Card>
  )
}
