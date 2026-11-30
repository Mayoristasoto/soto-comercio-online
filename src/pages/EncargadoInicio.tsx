import { useNavigate } from "react-router-dom"
import { Building2, User } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export default function EncargadoInicio() {
  const navigate = useNavigate()
  const opciones = [
    { titulo: "Gestión de Sucursal y Equipo", desc: "Planificación semanal, domingos, ausencias y pedidos de tu equipo.", icon: Building2, url: "/panel-encargado" },
    { titulo: "Mi Espacio Personal", desc: "Tus recibos, documentos, francos y solicitudes de vacaciones.", icon: User, url: "/mi-dashboard" },
  ]
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <div className="w-full max-w-3xl space-y-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold">¿A dónde querés entrar?</h1>
          <p className="text-muted-foreground">Podés cambiar en cualquier momento.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {opciones.map(o => (
            <Card key={o.url} role="button" tabIndex={0} onClick={() => navigate(o.url)}
              onKeyDown={e => e.key === "Enter" && navigate(o.url)}
              className="cursor-pointer transition hover:border-primary hover:shadow-md">
              <CardContent className="p-8 flex flex-col items-center text-center gap-3">
                <o.icon className="h-12 w-12 text-primary" />
                <h2 className="text-lg font-semibold">{o.titulo}</h2>
                <p className="text-sm text-muted-foreground">{o.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
