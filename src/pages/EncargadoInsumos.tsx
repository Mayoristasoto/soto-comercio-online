import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import ControlInsumos from "./ControlInsumos"

// Control de insumos dentro del circuito del encargado, sin el menú de Administración.
export default function EncargadoInsumos() {
  return (
    <div className="min-h-screen bg-muted/30">
      <div className="mx-auto max-w-6xl px-4 pt-4">
        <Button asChild variant="outline" size="sm">
          <Link to="/panel-encargado?tab=salon"><ArrowLeft className="mr-1 h-4 w-4" /> Volver al Panel de Encargado</Link>
        </Button>
      </div>
      <div className="mx-auto max-w-6xl"><ControlInsumos /></div>
    </div>
  )
}
