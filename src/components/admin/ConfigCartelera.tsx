import { useState } from "react"
import { useQuery, useQueryClient } from "@tanstack/react-query"
import { supabase } from "@/integrations/supabase/client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { toast } from "sonner"
import { Megaphone, Pencil, Plus, Trash2 } from "lucide-react"
import { ESTILOS_CARTELERA, EstiloCartelera, NovedadCartelera } from "@/lib/cartelera"
import { cn } from "@/lib/utils"

const vacio = { titulo: "", mensaje: "", estilo: "primario" as EstiloCartelera, enlace_url: "", enlace_texto: "", sucursal_id: "none", fecha_desde: new Date().toLocaleDateString("sv-SE", { timeZone: "America/Argentina/Buenos_Aires" }), fecha_hasta: "", orden: 0, activa: true }

export default function ConfigCartelera() {
  const qc = useQueryClient()
  const [form, setForm] = useState<typeof vacio>(vacio)
  const [editId, setEditId] = useState<string | null>(null)
  const [guardando, setGuardando] = useState(false)

  const { data: sucursales = [] } = useQuery({
    queryKey: ["sucursales-activas-cartelera"],
    queryFn: async () => (await supabase.from("sucursales").select("id, nombre").eq("activa", true).order("nombre")).data || [],
  })
  const { data: lista = [] } = useQuery({
    queryKey: ["cartelera-admin"],
    queryFn: async () => {
      const { data, error } = await (supabase as any).from("cartelera_novedades").select("*").order("orden").order("created_at", { ascending: false })
      if (error) throw error
      return data as NovedadCartelera[]
    },
  })

  const refrescar = () => { qc.invalidateQueries({ queryKey: ["cartelera-admin"] }); qc.invalidateQueries({ queryKey: ["cartelera-vigente"] }) }

  const guardar = async () => {
    if (!form.titulo.trim()) { toast.error("Poné un título"); return }
    setGuardando(true)
    const fila = {
      titulo: form.titulo.trim(), mensaje: form.mensaje.trim(), estilo: form.estilo,
      enlace_url: form.enlace_url.trim() || null, enlace_texto: form.enlace_texto.trim() || null,
      sucursal_id: form.sucursal_id === "none" ? null : form.sucursal_id,
      fecha_desde: form.fecha_desde, fecha_hasta: form.fecha_hasta || null, orden: Number(form.orden) || 0, activa: form.activa,
    }
    const q = (supabase as any).from("cartelera_novedades")
    const { error } = editId ? await q.update(fila).eq("id", editId) : await q.insert(fila)
    setGuardando(false)
    if (error) { toast.error(error.message); return }
    toast.success(editId ? "Novedad actualizada" : "Novedad publicada")
    setForm(vacio); setEditId(null); refrescar()
  }

  const editar = (n: NovedadCartelera) => {
    setEditId(n.id)
    setForm({ titulo: n.titulo, mensaje: n.mensaje, estilo: n.estilo, enlace_url: n.enlace_url || "", enlace_texto: n.enlace_texto || "", sucursal_id: n.sucursal_id || "none", fecha_desde: n.fecha_desde, fecha_hasta: n.fecha_hasta || "", orden: n.orden, activa: n.activa })
  }
  const borrar = async (id: string) => {
    if (!confirm("¿Borrar esta novedad?")) return
    const { error } = await (supabase as any).from("cartelera_novedades").delete().eq("id", id)
    if (error) toast.error(error.message); else refrescar()
  }
  const alternar = async (n: NovedadCartelera) => {
    const { error } = await (supabase as any).from("cartelera_novedades").update({ activa: !n.activa }).eq("id", n.id)
    if (error) toast.error(error.message); else refrescar()
  }
  const nombreSucursal = (id: string | null) => (id ? sucursales.find((s: any) => s.id === id)?.nombre || "Sucursal" : "Todas las sucursales")

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Megaphone className="h-5 w-5" /> {editId ? "Editar novedad" : "Nueva novedad para la cartelera"}</CardTitle>
          <CardDescription>Se muestra arriba de todo en el inicio de cada empleado mientras esté vigente.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2">
          <div className="md:col-span-2 space-y-1"><Label htmlFor="cart-titulo">Título</Label><Input id="cart-titulo" value={form.titulo} onChange={(e) => setForm({ ...form, titulo: e.target.value })} placeholder="Ej: El cobro de diciembre es el viernes 4" /></div>
          <div className="md:col-span-2 space-y-1"><Label htmlFor="cart-mensaje">Mensaje</Label><Textarea id="cart-mensaje" rows={3} value={form.mensaje} onChange={(e) => setForm({ ...form, mensaje: e.target.value })} /></div>
          <div className="space-y-1"><Label>Color</Label>
            <Select value={form.estilo} onValueChange={(v) => setForm({ ...form, estilo: v as EstiloCartelera })}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>{Object.entries(ESTILOS_CARTELERA).map(([k, v]) => <SelectItem key={k} value={k}>{v.label}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <div className="space-y-1"><Label>Quién la ve</Label>
            <Select value={form.sucursal_id} onValueChange={(v) => setForm({ ...form, sucursal_id: v })}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent><SelectItem value="none">Todas las sucursales</SelectItem>{sucursales.map((s: any) => <SelectItem key={s.id} value={s.id}>{s.nombre}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <div className="space-y-1"><Label htmlFor="cart-desde">Mostrar desde</Label><Input id="cart-desde" type="date" value={form.fecha_desde} onChange={(e) => setForm({ ...form, fecha_desde: e.target.value })} /></div>
          <div className="space-y-1"><Label htmlFor="cart-hasta">Hasta (opcional)</Label><Input id="cart-hasta" type="date" value={form.fecha_hasta} onChange={(e) => setForm({ ...form, fecha_hasta: e.target.value })} /></div>
          <div className="space-y-1"><Label htmlFor="cart-url">Enlace (opcional)</Label><Input id="cart-url" value={form.enlace_url} onChange={(e) => setForm({ ...form, enlace_url: e.target.value })} placeholder="https://..." /></div>
          <div className="space-y-1"><Label htmlFor="cart-texto">Texto del enlace</Label><Input id="cart-texto" value={form.enlace_texto} onChange={(e) => setForm({ ...form, enlace_texto: e.target.value })} placeholder="Ver más" /></div>
          <div className="space-y-1"><Label htmlFor="cart-orden">Orden</Label><Input id="cart-orden" type="number" value={form.orden} onChange={(e) => setForm({ ...form, orden: Number(e.target.value) })} /></div>
          <div className="flex items-center gap-2 pt-6"><Switch id="cart-activa" checked={form.activa} onCheckedChange={(v) => setForm({ ...form, activa: v })} /><Label htmlFor="cart-activa">Activa</Label></div>
          <div className={cn("md:col-span-2 rounded-lg p-4", ESTILOS_CARTELERA[form.estilo].clase)}>
            <p className="font-bold">{form.titulo || "Vista previa"}</p><p className="text-sm whitespace-pre-line">{form.mensaje}</p>
          </div>
          <div className="md:col-span-2 flex gap-2">
            <Button onClick={guardar} disabled={guardando}><Plus className="h-4 w-4 mr-1" />{editId ? "Guardar cambios" : "Publicar"}</Button>
            {editId && <Button variant="outline" onClick={() => { setEditId(null); setForm(vacio) }}>Cancelar</Button>}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Novedades cargadas</CardTitle></CardHeader>
        <CardContent className="space-y-2">
          {!lista.length && <p className="text-sm text-muted-foreground">Todavía no hay novedades.</p>}
          {lista.map((n) => (
            <div key={n.id} className="flex flex-wrap items-center gap-3 border rounded-lg p-3">
              <div className={cn("h-8 w-2 rounded", ESTILOS_CARTELERA[n.estilo]?.clase)} />
              <div className="flex-1 min-w-[200px]">
                <p className="font-medium">{n.titulo}</p>
                <p className="text-xs text-muted-foreground">{nombreSucursal(n.sucursal_id)} · desde {n.fecha_desde.split("-").reverse().join("/")}{n.fecha_hasta ? ` hasta ${n.fecha_hasta.split("-").reverse().join("/")}` : ""}</p>
              </div>
              <Badge variant={n.activa ? "default" : "secondary"}>{n.activa ? "Activa" : "Pausada"}</Badge>
              <Switch checked={n.activa} onCheckedChange={() => alternar(n)} aria-label="Activa" />
              <Button size="icon" variant="ghost" onClick={() => editar(n)} aria-label="Editar"><Pencil className="h-4 w-4" /></Button>
              <Button size="icon" variant="ghost" onClick={() => borrar(n.id)} aria-label="Borrar"><Trash2 className="h-4 w-4" /></Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
