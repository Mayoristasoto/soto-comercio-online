import { useEffect, useState } from "react"
import { Outlet, useNavigate, useLocation } from "react-router-dom"
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { UnifiedSidebar } from "@/components/UnifiedSidebar"
import { supabase } from "@/integrations/supabase/client"
import { useToast } from "@/hooks/use-toast"
import { Badge } from "@/components/ui/badge"
import { User, LogOut, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { GlobalSearch } from "@/components/GlobalSearch"
import { Breadcrumbs } from "@/components/Breadcrumbs"
import { NotificationCenter, useNotifications } from "@/components/ui/notification-center"
import { ShortcutsHelp, useKeyboardShortcuts } from "@/hooks/useKeyboardShortcuts"
import { ThemeSwitcher } from "@/components/ui/theme-switcher"
import { ForcedPasswordChange } from "@/components/employee/ForcedPasswordChange"
import { useEncargadoAccesos } from "@/hooks/useEncargadoAccesos"
import { ArrowLeft, Eye } from "lucide-react"
import { useRolePreview, ROL_LABEL, type RolApp } from "@/contexts/RolePreviewContext"
import { RoleViewSwitcher } from "@/components/admin/RoleViewSwitcher"
import { SelectorPerfilVista } from "@/components/navegacion/SelectorPerfilVista"
import { AlertasCampanita } from "@/components/AlertasCampanita"
import { useIsMobile } from "@/hooks/use-mobile"
import { rutasOperativasPersonales, rutaOperativaPermitida } from "@/lib/accesosBase"


export default function UnifiedLayout() {
  const navigate = useNavigate()
  const location = useLocation()
  const { toast } = useToast()
  const [loading, setLoading] = useState(true)
  const [debeCambiarPassword, setDebeCambiarPassword] = useState(false)
  const [soloReporte, setSoloReporte] = useState(false)
  const [rutasPersonales, setRutasPersonales] = useState<string[]>([])

  // Usuarios "solo reporte rápido": nunca salen de esa pantalla
  useEffect(() => {
    if (soloReporte && location.pathname !== '/reporte-rapido') {
      navigate('/reporte-rapido', { replace: true })
    }
  }, [soloReporte, location.pathname, navigate])
  const [userInfo, setUserInfo] = useState<{
    id: string
    nombre: string
    apellido: string
    email: string
    rol: string
    sucursal_id: string
    grupo_id?: string
    avatar_url?: string
  } | null>(null)

  // Vista simulada de rol (solo admin_rrhh): la UI usa el rol efectivo
  const preview = useRolePreview()
  const isMobileLayout = useIsMobile()
  useEffect(() => {
    if (userInfo?.rol) preview?.setRolReal(userInfo.rol)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userInfo?.rol])

  const rolEfectivo = preview?.enPreview ? preview.rolEfectivo! : userInfo?.rol ?? null
  const enPreview = !!preview?.enPreview
  const userInfoVista = userInfo ? { ...userInfo, rol: rolEfectivo ?? userInfo.rol } : null

  const volverAMiVista = () => {
    preview?.setRolVista(null)
    navigate('/dashboard', { replace: true })
  }

  const isGerenteUser = rolEfectivo === 'gerente_sucursal'
  const { accesos, loading: loadingAccesos } = useEncargadoAccesos()

  // El selector del encabezado solo se ve en md+ y fuera de la vista de gerente:
  // mientras está visible, la barra flotante se oculta para no duplicar el control.
  const headerSwitcherVisible = !!userInfo && !isGerenteUser && !isMobileLayout
  useEffect(() => {
    if (!headerSwitcherVisible || !preview) return
    preview.registrarHeaderSwitcher(true)
    return () => preview.registrarHeaderSwitcher(false)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [headerSwitcherVisible])

  // Los gerentes solo pueden navegar a los destinos de las tarjetas de su panel
  useEffect(() => {
    if (!isGerenteUser || loadingAccesos) return
    const permitidas = [
      '/panel-encargado',
      '/encargado',
      '/mi-dashboard',
      '/solicitudes',
      '/rrhh/solicitudes',
      '/mis-recibos',
      ...rutasPersonales,
      ...accesos.filter(a => a.activo).map(a => a.url.split('#')[0].split('?')[0]),
    ]
    const path = location.pathname
    const permitido = permitidas.some(r => path === r || path.startsWith(r + '/'))
    if (!permitido) {
      navigate('/panel-encargado', { replace: true })
    }
  }, [isGerenteUser, loadingAccesos, accesos, rutasPersonales, location.pathname, navigate])


  // Notificaciones
  const {
    notifications,
    addNotification,
    markAsRead,
    markAllAsRead,
    clear,
    clearAll,
  } = useNotifications();

  // Atajos de teclado globales
  useKeyboardShortcuts([
    {
      key: "h",
      ctrl: true,
      action: () => navigate("/"),
      description: "Ir al inicio",
      category: "Navegación",
    },
    {
      key: "d",
      ctrl: true,
      action: () => navigate("/dashboard"),
      description: "Ir al dashboard",
      category: "Navegación",
    },
    {
      key: "n",
      ctrl: true,
      action: () => navigate("/rrhh/nomina"),
      description: "Ir a nómina",
      category: "RRHH",
    },
  ]);

  useEffect(() => {
    checkAuth()
    
    // Escuchar cambios de autenticación
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        if (event === 'SIGNED_OUT' || !session) {
          navigate('/auth')
        } else if (event === 'SIGNED_IN' && location.pathname === '/auth') {
          // La redirección se maneja en checkAuth() basada en el rol
          checkAuth()
        }
      }
    )

    return () => subscription.unsubscribe()
  }, [navigate, location.pathname])

  const checkAuth = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser()
      
      if (!user) {
        navigate('/auth')
        return
      }

      // Verificar que el empleado existe en la base de datos
      const { data: empleado, error } = await supabase
        .from('empleados')
        .select('id, nombre, apellido, email, rol, sucursal_id, grupo_id, avatar_url, debe_cambiar_password, solo_reporte_rapido')
        .eq('user_id', user.id)
        .maybeSingle()

      if (error) {
        console.error('Error cargando empleado:', error)
        toast({
          title: "Error",
          description: "Error al cargar tu perfil de empleado",
          variant: "destructive"
        })
        await supabase.auth.signOut()
        navigate('/auth')
        return
      }

      if (!empleado) {
        console.log('No se encontró empleado para el usuario:', user.id)
        toast({
          title: "Error",
          description: "Tu perfil de empleado no está configurado. Contacta al administrador.",
          variant: "destructive"
        })
        await supabase.auth.signOut()
        navigate('/auth')
        return
      }

      // Guardar información del usuario
      const { data: permisos } = await supabase.from('empleado_permisos')
        .select('modulo, permiso, habilitado')
        .eq('empleado_id', empleado.id)
      const destinosPersonales = rutasOperativasPersonales(permisos || [])
      setRutasPersonales(destinosPersonales)
      setUserInfo({
        id: empleado.id,
        nombre: empleado.nombre,
        apellido: empleado.apellido,
        email: empleado.email,
        rol: empleado.rol,
        sucursal_id: empleado.sucursal_id,
        grupo_id: empleado.grupo_id,
        avatar_url: empleado.avatar_url
      })
      setDebeCambiarPassword(empleado.debe_cambiar_password || false)
      const soloReporte = !!(empleado as any).solo_reporte_rapido
      setSoloReporte(soloReporte)

      // Gerentes: acceso restringido a las tarjetas de su panel (manejado en efecto aparte)
      if (soloReporte) {
        if (location.pathname !== '/reporte-rapido') navigate('/reporte-rapido', { replace: true })
      } else if (empleado.rol === 'gerente_sucursal') {
        // no-op aquí
      } else if (empleado.rol === 'empleado') {
        const currentPath = location.pathname

        const empleadoRoutes = [
          '/mi-dashboard',
          '/reconoce/premios',
          '/rrhh/vacaciones',
          '/vacaciones', // redirect legacy
          '/rrhh/solicitudes',
          '/solicitudes', // redirect legacy
          '/operaciones/tareas',
          '/tareas', // redirect legacy
          '/operaciones/fichero',
          '/fichero', // redirect legacy
          '/reconoce',
          '/ranking',
          '/desafios',
          '/insignias',
          '/premios'
        ]

        const hasAccess = empleadoRoutes.some(route => currentPath.startsWith(route)) ||
          rutaOperativaPermitida(currentPath, destinosPersonales)

        if (!hasAccess) {
          navigate('/mi-dashboard')
        }
      }


    } catch (error) {
      console.error('Error verificando autenticación:', error)
      navigate('/auth')
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut()
      navigate('/auth')
    } catch (error) {
      console.error('Error al cerrar sesión:', error)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          <p className="text-muted-foreground">Cargando perfil...</p>
        </div>
      </div>
    )
  }

  // Para gerentes de sucursal en primer acceso: forzar cambio de contraseña
  // sin mostrar sidebar, solo el recuadro del formulario
  if (userInfo?.rol === 'gerente_sucursal' && debeCambiarPassword) {
    return (
      <ForcedPasswordChange
        empleadoId={userInfo.id}
        empleadoEmail={userInfo.email}
        onPasswordChanged={() => navigate('/encargado/inicio')}
        standalone
      />
    )
  }

  // Solo reporte rápido: pantalla única, sin menú, con botón para salir.
  if (soloReporte) {
    return (
      <div className="min-h-screen bg-background">
        <header className="sticky top-0 z-40 flex h-14 items-center justify-between border-b bg-background px-3">
          <span className="text-sm font-medium">{userInfo?.nombre} {userInfo?.apellido}</span>
          <Button variant="outline" size="sm" onClick={handleLogout}>
            <LogOut className="h-4 w-4 mr-1" /> Salir
          </Button>
        </header>
        <main>
          <Outlet context={{ userInfo: userInfoVista }} />
        </main>
      </div>
    )
  }

  // Gerentes: el destino de una tarjeta se muestra sin ningún layout del sistema.
  if (isGerenteUser) {
    return (
      <div className="min-h-screen bg-background">
        <Button
          variant="outline"
          size="sm"
          className="fixed left-3 top-3 z-50 bg-background shadow-sm"
          onClick={() => navigate('/panel-encargado')}
        >
          <ArrowLeft className="h-4 w-4 mr-1" />
          Volver a Gestión de Sucursal
        </Button>
        <main className="min-h-screen pt-14">
          <Outlet context={{ userInfo: userInfoVista }} />
        </main>
      </div>
    )
  }

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <UnifiedSidebar userInfo={userInfoVista} />
        
        <div className="flex-1 flex flex-col min-w-0">
          {/* Header unificado - Responsive */}
          <header className="sticky top-0 z-40 h-14 md:h-16 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 flex items-center px-3 md:px-6 gap-2 md:gap-4">
            <SidebarTrigger className="shrink-0" />
            
            {/* Búsqueda Global - Oculta en móvil muy pequeño */}
            <div className="flex-1 min-w-0">
              <Button
                variant="outline"
                size="sm"
                className="w-full max-w-sm justify-start text-muted-foreground h-9 md:h-10"
                onClick={() => {
                  const event = new KeyboardEvent('keydown', {
                    key: 'k',
                    ctrlKey: true,
                    bubbles: true
                  })
                  document.dispatchEvent(event)
                }}
              >
                <Search className="h-4 w-4 mr-2 shrink-0" />
                <span className="hidden sm:inline text-sm">Buscar...</span>
                <span className="sm:hidden text-sm">Buscar</span>
                <kbd className="pointer-events-none ml-auto hidden h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium opacity-100 md:flex">
                  <span className="text-xs">⌘</span>K
                </kbd>
              </Button>
            </div>
            
            {/* Notificaciones, tema y ayuda */}
            <div className="flex items-center gap-1 shrink-0">
              <NotificationCenter
                notifications={notifications}
                onMarkAsRead={markAsRead}
                onMarkAllAsRead={markAllAsRead}
                onClear={clear}
                onClearAll={clearAll}
              />
              <ThemeSwitcher />
              <ShortcutsHelp
                shortcuts={[
                  {
                    key: "k",
                    ctrl: true,
                    action: () => {},
                    description: "Búsqueda global",
                    category: "General",
                  },
                  {
                    key: "h",
                    ctrl: true,
                    action: () => {},
                    description: "Ir al inicio",
                    category: "Navegación",
                  },
                  {
                    key: "d",
                    ctrl: true,
                    action: () => {},
                    description: "Ir al dashboard",
                    category: "Navegación",
                  },
                  {
                    key: "?",
                    shift: true,
                    action: () => {},
                    description: "Mostrar atajos",
                    category: "General",
                  },
                ]}
              />
            </div>
            
            {/* Información del usuario - Adaptativa */}
            {userInfo && (
              <div className="flex items-center gap-2 md:gap-4 shrink-0">
                {/* Desktop: Nombre completo + Badge */}
                <div className="hidden lg:flex items-center gap-2">
                  <User className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">
                    {userInfo.nombre} {userInfo.apellido}
                  </span>
                  <Badge variant={enPreview ? "outline" : "secondary"} className="text-xs">
                    {rolEfectivo === 'admin_rrhh' ? 'Admin' : 
                     rolEfectivo === 'gerente_sucursal' ? 'Gerente' : 
                     rolEfectivo === 'lider_grupo' ? 'Líder' : 'Empleado'}
                  </Badge>
                    <RoleViewSwitcher />
                    <SelectorPerfilVista userId={userInfo.id} />
                    {preview.rolReal === 'admin_rrhh' && <AlertasCampanita />}
                  </div>
                
                {/* Tablet: Solo badge */}
                <div className="hidden md:flex lg:hidden items-center gap-2">
                  <Badge variant={enPreview ? "outline" : "secondary"} className="text-xs">
                    {rolEfectivo === 'admin_rrhh' ? 'Admin' : 
                     rolEfectivo === 'gerente_sucursal' ? 'Gerente' : 
                     rolEfectivo === 'lider_grupo' ? 'Líder' : 'Empleado'}
                  </Badge>
                    <RoleViewSwitcher compacto />
                    <SelectorPerfilVista userId={userInfo.id} compacto />
                    {preview.rolReal === 'admin_rrhh' && <AlertasCampanita />}
                  </div>
                
                {/* Botón logout - Adaptativo */}
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={handleLogout}
                  className="h-9"
                >
                  <LogOut className="h-4 w-4 md:mr-1" />
                  <span className="hidden md:inline text-sm">Salir</span>
                </Button>
              </div>
            )}
          </header>

          {/* Global Search Dialog */}
          <GlobalSearch userRole={rolEfectivo ?? undefined} />

          {enPreview && (
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-primary/30 bg-primary/10 px-3 py-2 text-sm md:px-6">
              <span className="flex items-center gap-2">
                <Eye className="h-4 w-4 text-primary" />
                Estás viendo la app como <strong>{ROL_LABEL[rolEfectivo as RolApp]}</strong>. Los
                datos siguen siendo los de tu cuenta.
              </span>
              <Button variant="secondary" size="sm" onClick={volverAMiVista}>
                Volver a mi vista
              </Button>
            </div>
          )}

          {/* Contenido principal - Responsive */}
          <main className="flex-1 overflow-auto bg-muted/30">
            <div className="py-4 md:py-6">
              <Breadcrumbs />
              <Outlet context={{ userInfo: userInfoVista }} />
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  )
}