import { useEffect, useMemo, useState } from "react"
import { supabase } from "@/integrations/supabase/client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { toast } from "sonner"
import { format } from "date-fns"
import { CheckCircle2, Clock, Loader2, PackageCheck, Plus, Shirt, XCircle } from "lucide-react"

type Pedido = {
  id: string; empleado_id: string; empleado: string; created_at: string; estado: string
  descripcion: string | null; comentario: string | null
  datos: { elemento?: string; talle?: string; cantidad?: number; motivo?: string; entregado_at?: string } | null
}
type Etapa = "pendiente" | "listo" | "entregado" | "rechazado"
const etapaDe = (p: Pedido): Etapa =>
  p.datos?.entregado_at ? "entregado" : p.estado === "aprobada" ? "listo" : p.estado === "rechazada" || p.estado === "cancelada" ? "rechazado" : "pendiente"
const ETAPA: Record<Etapa, { t: string; c: string; i: typeof Clock }> = {
  pendiente: { t: "Pendiente en RRHH", c: "bg-amber-100 text-amber-800 border-amber-200", i: Clock },
  listo: { t: "Listo para entregar", c: "bg-blue-100 text-blue-800 border-blue-200", i: PackageCheck },
  entregado: { t: "Entregado", c: "bg-emerald-100 text-emerald-800 border-emerald-200", i: CheckCircle2 },
  rechazado: { t: "Rechazado", c: "bg-red-100 text-red-800 border-red-200", i: XCircle },
}

export function PedidosEpp({ gerente, recarga, onNuevo }: { gerente: string | null; recarga: number; onNuevo: () => void }) {
  const [pedidos, setPedidos] = useState<Pedido[]>([])
  const [cargando, setCargando] = useState(true)
  const [filtro, setFiltro] = useState<"activos" | Etapa | "todos">("activos")
  const [marcando, setMarcando] = useState<string | null>(null)
  const [tick, setTick] = useState(0)

  useEffect(() => {
    ;(async () => {
      setCargando(true)
      const { data, error } = await (supabase as any).rpc("panel_encargado_pedidos", { p_gerente: gerente })
      setCargando(false)
      if (error) { toast.error(error.message); return }
      setPedidos((data || []) as Pedido[])
    })()
  }, [gerente, recarga, tick])

  const cuenta = useMemo(() => {
    const c: Record<Etapa, number> = { pendiente: 0, listo: 0, entregado: 0, rechazado: 0 }
    pedidos.forEach((p) => c[etapaDe(p)]++)
    return c
  }, [pedidos])

  const visibles = pedidos.filter((p) => {
    const e = etapaDe(p)
    return filtro === "todos" ? true : filtro === "activos" ? e === "pendiente" || e === "listo" : e === filtro
  })

  const entregar = async (id: string) => {
    setMarcando(id)
    const { error } = await (supabase as any).rpc("panel_encargado_marcar_entregado", { p_id: id })
    setMarcando(null)
    if (error) { toast.error(error.message); return }
    toast.success("Marcado como entregado")
    setTick((t) => t + 1)
  }

  return (
    <Card className="lg:col-span-3">
      <CardHeader className="flex flex-row flex-wrap items-start justify-between gap-3 space-y-0">
        <div>
          <CardTitle className="flex items-center gap-2"><Shirt className="h-5 w-5 text-secondary" /> Uniformes y EPP</CardTitle>
          <CardDescription>Pedí elementos para tu equipo y seguí en qué estado está cada pedido.</CardDescription>
        </div>
        <Button onClick={onNuevo}><Plus className="mr-1 h-4 w-4" /> Nuevo pedido</Button>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
          {(["pendiente", "listo", "entregado", "rechazado"] as Etapa[]).map((e) => {
            const I = ETAPA[e].i
            return (
              <button key={e} onClick={() => setFiltro(e)}
                className={`rounded-lg border p-3 text-left transition hover:shadow-sm ${filtro === e ? "ring-2 ring-primary" : ""}`}>
                <div className="flex items-center gap-2 text-xs text-muted-foreground"><I className="h-4 w-4" /> {ETAPA[e].t}</div>
                <div className="text-2xl font-semibold">{cuenta[e]}</div>
              </button>
            )
          })}
        </div>

        <Tabs value={filtro} onValueChange={(v) => setFiltro(v as any)}>
          <TabsList>
            <TabsTrigger value="activos">En curso</TabsTrigger>
            <TabsTrigger value="todos">Todos</TabsTrigger>
          </TabsList>
        </Tabs>

        {cargando ? (
          <div className="flex justify-center py-6"><Loader2 className="h-5 w-5 animate-spin text-muted-foreground" /></div>
        ) : visibles.length === 0 ? (
          <p className="rounded-lg border border-dashed py-6 text-center text-sm text-muted-foreground">No hay pedidos en esta vista.</p>
        ) : (
          <ul className="divide-y rounded-lg border">
            {visibles.map((p) => {
              const e = etapaDe(p); const I = ETAPA[e].i
              const d = p.datos || {}
              return (
                <li key={p.id} className="flex flex-wrap items-center gap-3 p-3">
                  <div className="min-w-0 flex-1">
                    <div className="font-medium">{p.empleado}</div>
                    <div className="text-sm text-muted-foreground">
                      {d.elemento ? `${d.elemento}${d.talle ? ` · talle ${d.talle}` : ""} · x${d.cantidad ?? 1}${d.motivo ? ` · ${d.motivo}` : ""}` : p.descripcion}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Pedido el {format(new Date(p.created_at), "dd/MM")}
                      {d.entregado_at ? ` · entregado el ${format(new Date(d.entregado_at), "dd/MM")}` : ""}
                      {p.comentario ? ` · RRHH: ${p.comentario}` : ""}
                    </div>
                  </div>
                  <Badge variant="outline" className={`gap-1 ${ETAPA[e].c}`}><I className="h-3 w-3" />{ETAPA[e].t}</Badge>
                  {e === "listo" && (
                    <Button size="sm" variant="outline" disabled={marcando === p.id} onClick={() => entregar(p.id)}>
                      {marcando === p.id ? <Loader2 className="h-4 w-4 animate-spin" /> : "Marcar entregado"}
                    </Button>
                  )}
                </li>
              )
            })}
          </ul>
        )}
      </CardContent>
    </Card>
  )
}
