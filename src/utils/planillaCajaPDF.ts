import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const MESES = ["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"];

// Planilla mensual de caja: una hoja A4 por colaborador, una fila por día del mes.
export function generarPlanillasCaja(nombres: string[], anio: number, mes: number) {
  const doc = new jsPDF({ unit: "mm", format: "a4", orientation: "portrait" });
  const dias = new Date(anio, mes, 0).getDate();
  nombres.forEach((n, i) => {
    if (i > 0) doc.addPage();
    doc.setFont("helvetica", "bold"); doc.setFontSize(16);
    doc.text(`Caja - ${n}`, 105, 16, { align: "center" });
    doc.setFontSize(9); doc.setFont("helvetica", "normal");
    doc.text(`${MESES[mes - 1]} ${anio}`, 105, 21, { align: "center" });
    autoTable(doc, {
      startY: 24, margin: { left: 8, right: 8 },
      head: [["Día", "Balance", "Firma Empleado", "Firma Encargado", "Observaciones"]],
      body: Array.from({ length: dias }, (_, d) => [String(d + 1), "", "", "", ""]),
      theme: "grid",
      styles: { fontSize: 9, minCellHeight: (297 - 24 - 20) / (dias + 1), valign: "middle", lineColor: 0, lineWidth: 0.3, textColor: 0 },
      headStyles: { fillColor: [255, 255, 255], textColor: 0, fontStyle: "bold", halign: "center" },
      columnStyles: { 0: { cellWidth: 14, halign: "center" }, 1: { cellWidth: 27 }, 2: { cellWidth: 37 }, 3: { cellWidth: 44 } },
    });
  });
  doc.save(`Planillas_caja_${MESES[mes - 1]}_${anio}.pdf`);
}
