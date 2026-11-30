import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { format } from "date-fns";

export interface FeriadoTrabajadoRow {
  empleado_id: string;
  empleado_nombre: string;
  empleado_apellido: string;
  empleado_legajo: string | null;
  sucursal_id: string | null;
  sucursal_nombre: string | null;
  fecha: string;
  feriado_nombre: string;
  hora_entrada: string | null;
  hora_salida: string | null;
  horas_trabajadas: number;
}

export function FeriadosTrabajadosTable({ rows }: { rows: FeriadoTrabajadoRow[] }) {
  if (!rows.length) {
    return <p className="text-center py-8 text-muted-foreground">No hay empleados que hayan fichado en feriados en este período.</p>;
  }
  // Resumen por empleado: cantidad de feriados distintos trabajados y horas totales.
  const resumen = Object.values(rows.reduce<Record<string, { id: string; nombre: string; legajo: string | null; sucursal: string | null; fechas: Set<string>; horas: number }>>((acc, r) => {
    const e = acc[r.empleado_id] ||= { id: r.empleado_id, nombre: `${r.empleado_apellido}, ${r.empleado_nombre}`, legajo: r.empleado_legajo, sucursal: r.sucursal_nombre, fechas: new Set(), horas: 0 };
    e.fechas.add(r.fecha); e.horas += Number(r.horas_trabajadas) || 0;
    return acc;
  }, {})).sort((a, b) => b.fechas.size - a.fechas.size || a.nombre.localeCompare(b.nombre));
  return (
    <div className="space-y-6 overflow-auto">
      <div>
        <h3 className="mb-2 font-semibold">Resumen por empleado</h3>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Empleado</TableHead>
              <TableHead>Sucursal</TableHead>
              <TableHead className="text-center">Feriados trabajados</TableHead>
              <TableHead>Fechas</TableHead>
              <TableHead className="text-right">Hs totales</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {resumen.map((e) => (
              <TableRow key={e.id}>
                <TableCell className="font-medium">{e.nombre}{e.legajo && <span className="text-xs text-muted-foreground ml-2">#{e.legajo}</span>}</TableCell>
                <TableCell>{e.sucursal || "—"}</TableCell>
                <TableCell className="text-center text-lg font-bold text-primary">{e.fechas.size}</TableCell>
                <TableCell className="text-xs">{[...e.fechas].sort().map((f) => format(new Date(f + "T00:00:00"), "dd/MM")).join(", ")}</TableCell>
                <TableCell className="text-right font-mono">{e.horas.toFixed(2)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      <h3 className="font-semibold">Detalle</h3>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Fecha</TableHead>
            <TableHead>Feriado</TableHead>
            <TableHead>Empleado</TableHead>
            <TableHead>Sucursal</TableHead>
            <TableHead>Entrada</TableHead>
            <TableHead>Salida</TableHead>
            <TableHead className="text-right">Hs trabajadas</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((r, i) => (
            <TableRow key={i}>
              <TableCell>{format(new Date(r.fecha + "T00:00:00"), "dd/MM/yyyy")}</TableCell>
              <TableCell className="font-medium">{r.feriado_nombre}</TableCell>
              <TableCell>
                {r.empleado_apellido}, {r.empleado_nombre}
                {r.empleado_legajo && <span className="text-xs text-muted-foreground ml-2">#{r.empleado_legajo}</span>}
              </TableCell>
              <TableCell>{r.sucursal_nombre || "—"}</TableCell>
              <TableCell>{r.hora_entrada?.slice(0, 5) || "—"}</TableCell>
              <TableCell>{r.hora_salida?.slice(0, 5) || "—"}</TableCell>
              <TableCell className="text-right font-mono">{Number(r.horas_trabajadas).toFixed(2)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
