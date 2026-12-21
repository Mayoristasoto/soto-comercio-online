import { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ClipboardCheck, Loader2, Plus, Search, LayoutList, Trash2 } from "lucide-react";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { usePermissions } from "@/hooks/usePermissions";
import { formatArgentinaDateTime } from "@/lib/dateUtils";
import { getChecklistBase } from "@/lib/checklistBase";
import { NuevoControlDialog } from "@/components/checklist/NuevoControlDialog";
import { ResumenChecklist } from "@/components/checklist/ResumenChecklist";
import type { ChecklistEstadoItem } from "@/components/checklist/checklistTypes";

interface ControlRow {
  id: string;
  titulo: string | null;
  fecha_hora: string;
  estado: string;
  sucursal_id: string;
  sucursal_nombre: string | null;
  items: { estado: ChecklistEstadoItem | null }[];
}

const TODAS = "todas";

export default function ChecklistControles() {
  const { pathname } = useLocation();
  const base = getChecklistBase(pathname);
  const [controles, setControles] = useState<ControlRow[]>([]);
  const [sucursales, setSucursales] = useState<{ id: string; nombre: string }[]>([]);
  const [loading, setLoading] = useState(true);
  const [nuevoOpen, setNuevoOpen] = useState(false);
  const [filtroSucursal, setFiltroSucursal] = useState(TODAS);
  const [filtroEstado, setFiltroEstado] = useState(TODAS);
  const [busqueda, setBusqueda] = useState("");
  const { isAdmin } = usePermissions();

  const eliminarControl = async (controlId: string) => {
    const db = supabase as any;
    const { error } = await db.from("checklist_controles").delete().eq("id", controlId);
    if (error) {
      toast.error("No se pudo eliminar: " + error.message);
      return;
    }
    setControles((prev) => prev.filter((c) => c.id !== controlId));
    toast.success("Control eliminado");
  };

  const cargar = async () => {
    setLoading(true);
    try {
      const db = supabase as any;
      const suc = await db.from("sucursales").select("id, nombre").order("nombre");
      setSucursales(suc.data || []);

      const { data } = await db
        .from("checklist_controles")
        .select("id, titulo, fecha_hora, estado, sucursal_id, checklist_control_items(estado)")
        .order("fecha_hora", { ascending: false })
        .limit(300);

      const mapSuc = new Map<string, string>((suc.data || []).map((s: any) => [s.id, s.nombre]));
      setControles(
        (data || []).map((c: any) => ({
          id: c.id,
          titulo: c.titulo,
          fecha_hora: c.fecha_hora,
          estado: c.estado,
          sucursal_id: c.sucursal_id,
          sucursal_nombre: mapSuc.get(c.sucursal_id) ?? null,
          items: c.checklist_control_items || [],
        }))
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargar();
  }, []);

  const filtrados = useMemo(
    () =>
      controles.filter((c) => {
        if (filtroSucursal !== TODAS && c.sucursal_id !== filtroSucursal) return false;
        if (filtroEstado !== TODAS && c.estado !== filtroEstado) return false;
        if (busqueda.trim()) {
          const t = `${c.titulo ?? ""} ${c.sucursal_nombre ?? ""}`.toLowerCase();
          if (!t.includes(busqueda.trim().toLowerCase())) return false;
        }
        return true;
      }),
    [controles, filtroSucursal, filtroEstado, busqueda]
  );

  const itemsTotales = filtrados.flatMap((c) => c.items);

  return (
    <div className="space-y-6 p-4 md:p-6">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="flex items-center gap-2 text-2xl font-bold">
            <ClipboardCheck className="h-6 w-6 text-primary" />
            Checklist de Control
          </h1>
          <p className="text-sm text-muted-foreground">
            Controles por sucursal con estados, observaciones y evidencia fotográfica.
          </p>
        </div>
        <div className="flex gap-2">
          {isAdmin() && <Button variant="outline" asChild>
            <Link to={`${base}/plantillas`}>
              <LayoutList className="mr-2 h-4 w-4" />
              Plantillas
            </Link>
          </Button>}
          <Button onClick={() => setNuevoOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Nuevo control
          </Button>
        </div>
      </header>

      <ResumenChecklist items={itemsTotales} />

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Historial de controles</CardTitle>
          <CardDescription>{filtrados.length} control(es)</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="space-y-1">
              <Label>Sucursal</Label>
              <Select value={filtroSucursal} onValueChange={setFiltroSucursal}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={TODAS}>Todas</SelectItem>
                  {sucursales.map((s) => (
                    <SelectItem key={s.id} value={s.id}>
                      {s.nombre}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1">
              <Label>Estado</Label>
              <Select value={filtroEstado} onValueChange={setFiltroEstado}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={TODAS}>Todos</SelectItem>
                  <SelectItem value="borrador">Borrador</SelectItem>
                  <SelectItem value="cerrado">Cerrado</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1">
              <Label>Buscar</Label>
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  className="pl-8"
                  placeholder="Título o sucursal"
                  value={busqueda}
                  onChange={(e) => setBusqueda(e.target.value)}
                />
              </div>
            </div>
          </div>

          {loading ? (
            <div className="flex justify-center py-10">
              <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
            </div>
          ) : filtrados.length === 0 ? (
            <p className="py-10 text-center text-sm text-muted-foreground">No hay controles para estos filtros.</p>
          ) : (
            <>
              {/* Móvil: tarjetas apiladas */}
              <div className="space-y-2 md:hidden">
                {filtrados.map((c) => (
                  <div key={c.id} className="rounded-lg border p-3">
                    <Link to={`${base}/${c.id}`} className="block active:opacity-70">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium">{c.sucursal_nombre ?? "—"}</p>
                          <p className="truncate text-xs text-muted-foreground">
                            {formatArgentinaDateTime(c.fecha_hora)}
                          </p>
                        </div>
                        <Badge variant={c.estado === "cerrado" ? "secondary" : "outline"}>
                          {c.estado === "cerrado" ? "Cerrado" : "Borrador"}
                        </Badge>
                      </div>
                      <div className="mt-2">
                        <ResumenChecklist items={c.items} compacto />
                      </div>
                    </Link>
                    {isAdmin() && (
                      <div className="mt-2 flex justify-end">
                        <EliminarControlBoton onConfirm={() => eliminarControl(c.id)} />
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Escritorio: tabla */}
              <div className="hidden overflow-x-auto md:block">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Fecha y hora</TableHead>
                      <TableHead>Sucursal</TableHead>
                      <TableHead>Título</TableHead>
                      <TableHead>Resumen</TableHead>
                      <TableHead>Estado</TableHead>
                      <TableHead />
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filtrados.map((c) => (
                      <TableRow key={c.id}>
                        <TableCell className="whitespace-nowrap text-sm">
                          {formatArgentinaDateTime(c.fecha_hora)}
                        </TableCell>
                        <TableCell className="text-sm">{c.sucursal_nombre ?? "—"}</TableCell>
                        <TableCell className="text-sm">{c.titulo ?? "Control"}</TableCell>
                        <TableCell>
                          <ResumenChecklist items={c.items} compacto />
                        </TableCell>
                        <TableCell>
                          <Badge variant={c.estado === "cerrado" ? "secondary" : "outline"}>
                            {c.estado === "cerrado" ? "Cerrado" : "Borrador"}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-1">
                            <Button variant="ghost" size="sm" asChild>
                              <Link to={`${base}/${c.id}`}>Abrir</Link>
                            </Button>
                            {isAdmin() && <EliminarControlBoton onConfirm={() => eliminarControl(c.id)} />}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {/* Botón flotante en móvil */}
      <Button
        size="lg"
        className="fixed bottom-5 right-5 z-40 h-14 rounded-full shadow-lg md:hidden"
        onClick={() => setNuevoOpen(true)}
      >
        <Plus className="mr-2 h-5 w-5" />
        Nuevo control
      </Button>


      <NuevoControlDialog
        open={nuevoOpen}
        onOpenChange={(v) => {
          setNuevoOpen(v);
          if (!v) cargar();
        }}
      />
    </div>
  );
}

function EliminarControlBoton({ onConfirm }: { onConfirm: () => void }) {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="ghost" size="sm" className="text-destructive">
          <Trash2 className="h-4 w-4" />
          <span className="ml-1 md:hidden">Eliminar</span>
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>¿Eliminar este control?</AlertDialogTitle>
          <AlertDialogDescription>
            Se borran también sus ítems, fotos y registros de actividad. No se puede deshacer.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancelar</AlertDialogCancel>
          <AlertDialogAction onClick={onConfirm}>Eliminar</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
