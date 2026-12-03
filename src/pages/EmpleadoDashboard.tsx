import { useState, useEffect } from "react"
import { useOutletContext, useLocation, useSearchParams } from "react-router-dom"
import { Home, ClipboardList } from "lucide-react"
import { CarteleraNovedades } from "@/components/employee/CarteleraNovedades"
import { MisSolicitudesPortal } from "@/components/employee/MisSolicitudesPortal"
import EmployeePuesto from "@/components/employee/EmployeePuesto"
import MisRecibos from "@/pages/MisRecibos"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  User,
  CheckCircle2,
  BookOpen,
  FileText,
  Trophy,
  Calendar,
  Target,
  Award,
  Briefcase
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { supabase } from "@/integrations/supabase/client"
import { useToast } from "@/hooks/use-toast"
import { EmployeeDocuments } from "@/components/employee/EmployeeDocuments"
import { EmployeeTrainings } from "@/components/employee/EmployeeTrainings"
import { EmployeeBadges } from "@/components/employee/EmployeeBadges"
import { EmployeePrizes } from "@/components/employee/EmployeePrizes"
import { EmployeeTasks } from "@/components/employee/EmployeeTasks"
import { EventCards } from "@/components/employee/EventCards"
import { ConfirmarEntregas } from "@/components/employee/ConfirmarEntregas"
import { HistorialEntregas } from "@/components/employee/HistorialEntregas"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Package, Star } from "lucide-react"
import CalificacionesEmpleado from "@/components/employee/CalificacionesEmpleado"
import { EmpleadoInstructivo } from "@/components/employee/EmpleadoInstructivo"
import { EmpleadoPermisosDemo } from "@/components/employee/EmpleadoPermisosDemo"
import { ForcedPasswordChange } from "@/components/employee/ForcedPasswordChange"
import { ForcedDocumentSigning } from "@/components/employee/ForcedDocumentSigning"
import { OnboardingDashboard } from "@/components/employee/OnboardingDashboard"
import { OnboardingDashboardEnhanced } from "@/components/employee/OnboardingDashboardEnhanced"
import { useOnboarding } from "@/hooks/useOnboarding"
import { MiPuntualidad } from "@/components/employee/MiPuntualidad"
import { MisDocumentosIngreso } from "@/components/employee/MisDocumentosIngreso"

interface UserInfo {
  id: string
  nombre: string
  apellido: string
  email: string
  rol: string
  sucursal_id: string
  grupo_id?: string
  avatar_url?: string
}

export default function EmpleadoDashboard() {
  const { userInfo } = useOutletContext<{ userInfo: UserInfo }>()
  const { toast } = useToast()
  const location = useLocation()
  const [searchParams, setSearchParams] = useSearchParams()
  const [puestoId, setPuestoId] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [activeEntregasTab, setActiveEntregasTab] = useState("pendientes")
  const [debeCambiarPassword, setDebeCambiarPassword] = useState(false)
  const [debeFirmarDocumentos, setDebeFirmarDocumentos] = useState(false)
  const [stats, setStats] = useState({
    tareas: 0,
    capacitaciones: 0,
    documentos: 0,
    puntos: 0
  })

  // Hook de onboarding
  const { isInOnboarding, loading: onboardingLoading } = useOnboarding(userInfo?.id)

  useEffect(() => {
    if (userInfo) {
      checkPasswordChange()
      loadDashboardData()
    }
  }, [userInfo])

  const checkPasswordChange = async () => {
    try {
      const { data, error } = await supabase
        .from('empleados')
        .select('debe_cambiar_password, debe_firmar_documentos_iniciales, puesto_id')
        .eq('id', userInfo.id)
        .single()

      if (error) throw error
      setDebeCambiarPassword(data?.debe_cambiar_password || false)
      setDebeFirmarDocumentos((data as any)?.debe_firmar_documentos_iniciales || false)
      setPuestoId((data as any)?.puesto_id || null)
    } catch (error) {
      console.error('Error checking password change requirement:', error)
    }
  }

  // Detectar hash en la URL para scroll y cambio de tab
  useEffect(() => {
    const hash = location.hash.replace('#', '')
    if (hash === 'entregas') {
      // Hacer scroll al elemento de entregas
      setTimeout(() => {
        const element = document.getElementById('entregas-section')
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      }, 100)
    }
  }, [location.hash])

  const loadDashboardData = async () => {
    try {
      // Cargar estadísticas básicas
      const [tareasRes, capacitacionesRes, documentosRes, insigniasRes] = await Promise.all([
        supabase.from('tareas').select('id').eq('asignado_a', userInfo.id),
        supabase.from('asignaciones_capacitacion').select('id').eq('empleado_id', userInfo.id),
        supabase.from('asignaciones_documentos_obligatorios').select('id').eq('empleado_id', userInfo.id),
        supabase
          .from('insignias_empleado')
          .select(`
            id,
            insignias!inner(puntos_valor)
          `)
          .eq('empleado_id', userInfo.id)
      ])

      // Calcular puntos totales de las medallas obtenidas
      const totalPuntos = insigniasRes.data?.reduce((sum, insignia) => {
        return sum + (insignia.insignias?.puntos_valor || 0)
      }, 0) || 0

      setStats({
        tareas: tareasRes.data?.length || 0,
        capacitaciones: capacitacionesRes.data?.length || 0,
        documentos: documentosRes.data?.length || 0,
        puntos: totalPuntos
      })
    } catch (error) {
      console.error('Error cargando datos:', error)
      toast({
        title: "Error",
        description: "No se pudieron cargar algunos datos del dashboard",
        variant: "destructive"
      })
    } finally {
      setLoading(false)
    }
  }

  if (loading || onboardingLoading) {
    return (
      <div className="p-6 space-y-6">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-muted rounded w-1/3"></div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[1,2,3,4].map(i => (
              <div key={i} className="h-24 bg-muted rounded"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  // Si está en período de onboarding (primeros 30 días), mostrar dashboard especial
  if (isInOnboarding) {
    return (
      <div className="p-6 space-y-6" data-tour="dashboard">
        {debeCambiarPassword && (
          <ForcedPasswordChange 
            empleadoId={userInfo.id}
            empleadoEmail={userInfo.email}
            onPasswordChanged={() => setDebeCambiarPassword(false)}
          />
        )}
        {!debeCambiarPassword && debeFirmarDocumentos && (
          <ForcedDocumentSigning
            empleadoId={userInfo.id}
            onAllDocumentsSigned={() => setDebeFirmarDocumentos(false)}
          />
        )}
        
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <User className="h-8 w-8 text-primary" />
            Bienvenido, {userInfo.nombre}
          </h1>
          <p className="text-muted-foreground mt-2">
            Completa tu proceso de incorporación para acceder a todas las funcionalidades
          </p>
        </div>

        <CarteleraNovedades />
        <OnboardingDashboardEnhanced />
      </div>
    )
  }

  const seccion = searchParams.get("seccion") || "inicio"
  const irA = (v: string) => setSearchParams((p) => { const n = new URLSearchParams(p); if (v === "inicio") n.delete("seccion"); else n.set("seccion", v); return n }, { replace: true })

  return (
    <div className="p-4 sm:p-6 space-y-6" data-tour="dashboard">
      {debeCambiarPassword && (
        <ForcedPasswordChange 
          empleadoId={userInfo.id}
          empleadoEmail={userInfo.email}
          onPasswordChanged={() => setDebeCambiarPassword(false)}
        />
      )}
      {!debeCambiarPassword && debeFirmarDocumentos && (
        <ForcedDocumentSigning
          empleadoId={userInfo.id}
          onAllDocumentsSigned={() => setDebeFirmarDocumentos(false)}
        />
      )}
      <div data-tour="sidebar">
        <h1 className="text-2xl sm:text-3xl font-bold flex items-center gap-2">
          <User className="h-7 w-7 text-primary" />
          Hola, {userInfo.nombre}
        </h1>
        <p className="text-muted-foreground mt-1">Tu espacio personal en Mayorista Soto</p>
      </div>

      <CarteleraNovedades />

      <Tabs value={seccion} onValueChange={irA}>
        <TabsList className="flex flex-wrap h-auto justify-start gap-1">
          <TabsTrigger value="inicio"><Home className="h-4 w-4 mr-1" />Inicio</TabsTrigger>
          <TabsTrigger value="solicitudes"><ClipboardList className="h-4 w-4 mr-1" />Mis solicitudes</TabsTrigger>
          <TabsTrigger value="puesto"><Briefcase className="h-4 w-4 mr-1" />Mi puesto y reglamento</TabsTrigger>
          <TabsTrigger value="capacitaciones"><BookOpen className="h-4 w-4 mr-1" />Capacitaciones</TabsTrigger>
          <TabsTrigger value="recibos"><FileText className="h-4 w-4 mr-1" />Recibos de sueldo</TabsTrigger>
        </TabsList>

        <TabsContent value="inicio" className="space-y-6 mt-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { k: "solicitudes", t: "Mis solicitudes", d: "Vacaciones, adelantos y uniforme", I: ClipboardList },
              { k: "puesto", t: "Mi puesto y reglamento", d: "Manual y reglamento interno", I: Briefcase },
              { k: "capacitaciones", t: "Capacitaciones", d: `${stats.capacitaciones} asignadas`, I: BookOpen },
              { k: "recibos", t: "Recibos de sueldo", d: "Ver y descargar", I: FileText },
            ].map(({ k, t, d, I }) => (
              <button key={k} onClick={() => irA(k)} className="text-left rounded-xl border bg-card p-4 hover:border-primary hover:shadow-sm transition">
                <I className="h-6 w-6 text-primary mb-2" />
                <p className="font-semibold leading-tight">{t}</p>
                <p className="text-xs text-muted-foreground mt-1">{d}</p>
              </button>
            ))}
          </div>
          <MisDocumentosIngreso empleadoId={userInfo.id} />
          <MiPuntualidad empleadoId={userInfo.id} />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card data-tour="tareas">
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><CheckCircle2 className="h-5 w-5 text-primary" />Mis tareas</CardTitle>
                <CardDescription>Tareas asignadas y su estado</CardDescription>
              </CardHeader>
              <CardContent><EmployeeTasks empleadoId={userInfo.id} /></CardContent>
            </Card>
            <Card id="entregas-section">
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><Package className="h-5 w-5 text-primary" />Mis entregas de elementos</CardTitle>
                <CardDescription>Confirmá lo que recibiste</CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs value={activeEntregasTab} onValueChange={setActiveEntregasTab}>
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="pendientes">Pendientes</TabsTrigger>
                    <TabsTrigger value="historial">Historial</TabsTrigger>
                  </TabsList>
                  <TabsContent value="pendientes"><ConfirmarEntregas /></TabsContent>
                  <TabsContent value="historial"><HistorialEntregas /></TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="solicitudes" className="mt-4">
          <MisSolicitudesPortal empleadoId={userInfo.id} />
        </TabsContent>

        <TabsContent value="puesto" className="space-y-6 mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><FileText className="h-5 w-5 text-primary" />Reglamento interno y documentos</CardTitle>
              <CardDescription>Leé y confirmá la lectura de los documentos asignados</CardDescription>
            </CardHeader>
            <CardContent><EmployeeDocuments empleadoId={userInfo.id} /></CardContent>
          </Card>
          <EmployeePuesto empleado={{ id: userInfo.id, nombre: userInfo.nombre, apellido: userInfo.apellido, puesto_id: puestoId || undefined }} />
        </TabsContent>

        <TabsContent value="capacitaciones" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><BookOpen className="h-5 w-5 text-primary" />Mis capacitaciones</CardTitle>
              <CardDescription>Avanzá con los cursos asignados y rendí las evaluaciones</CardDescription>
            </CardHeader>
            <CardContent><EmployeeTrainings empleadoId={userInfo.id} /></CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="recibos" className="mt-4">
          <MisRecibos />
        </TabsContent>
      </Tabs>
    </div>
  )
}
