import { 
  Home, 
  Award, 
  Clock, 
  CheckSquare, 
  Settings, 
  Users,
  BarChart3,
  Calendar,
  Trophy,
  Target,
  Building2,
  UserCheck,
  FileText,
  User,
  ClipboardCheck,
  Plane,
  FileSignature,
  FileWarning,
  ChevronDown,
  LogOut,
  Moon,
  Sun,
  AlertTriangle,
  History,
  Shield,
  Briefcase,
  Package,
  Map as MapIcon,
  X,
  Pencil
} from "lucide-react"
import { Separator } from "@/components/ui/separator"
import { NavLink, useLocation } from "react-router-dom"
import { useMemo, useState } from "react"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
} from "@/components/ui/sidebar"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { useSidebarLinks } from "@/hooks/useSidebarLinks"
import { useAccesosRapidos } from "@/hooks/useAccesosRapidos"
import { AccesosRapidosDialog } from "@/components/AccesosRapidosDialog"
import { Star, Plus } from "lucide-react"
import { supabase } from "@/integrations/supabase/client"
import { useNavigate } from "react-router-dom"
import { toast } from "sonner"
import { useTheme } from "next-themes"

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

interface UnifiedSidebarProps {
  userInfo: UserInfo | null
}


// Mapa de iconos disponibles
const iconMap: Record<string, any> = {
  Home, Award, Clock, CheckSquare, Settings, Users, BarChart3,
  Calendar, Trophy, Target, Building2, UserCheck, FileText,
  User, ClipboardCheck, Plane, FileSignature, FileWarning,
  LayoutDashboard: Home,
  ClipboardList: ClipboardCheck,
  Gift: Award,
  DollarSign: FileText,
  BookOpen: FileText,
  Shield,
  Briefcase: Building2,
  Tablet: Building2,
  Tv: Building2,
  Edit: FileText,
  Medal: Award,
  AlertTriangle,
  History,
  Package,
  Map: MapIcon,
  Monitor: Building2,
  Camera: Building2
}

// Secciones que no están en app_pages pero se pueden fijar como acceso rápido
const SECCIONES_EXTRA: { path: string; nombre: string; icon: string; grupo?: string }[] = [
  { path: "/rrhh/recorrido", nombre: "Recorrido de Salón", icon: "Map", grupo: "Operaciones" },
  { path: "/rrhh/checklist", nombre: "Checklist de Control", icon: "ClipboardCheck", grupo: "Operaciones" },
  { path: "/rrhh/entrevistas", nombre: "Entrevistas", icon: "Calendar", grupo: "RRHH" },
  { path: "/rrhh/seleccion", nombre: "Selección / ATS", icon: "Briefcase", grupo: "RRHH" },
  { path: "/controles", nombre: "Controles", icon: "Shield", grupo: "Operaciones" },
  { path: "/centro-accesos", nombre: "Centro de accesos", icon: "Home", grupo: "Mi cuenta" },
  { path: "/mi-configuracion", nombre: "Mi Configuración", icon: "Settings", grupo: "Mi cuenta" },
]

// Mapa de colores para cada icono
const iconColors: Record<string, string> = {
  Home: "text-blue-500",
  Award: "text-yellow-500",
  Trophy: "text-amber-500",
  Medal: "text-orange-500",
  Clock: "text-green-500",
  CheckSquare: "text-emerald-500",
  ClipboardCheck: "text-teal-500",
  Settings: "text-gray-500",
  Users: "text-purple-500",
  User: "text-violet-500",
  UserCheck: "text-indigo-500",
  BarChart3: "text-cyan-500",
  Calendar: "text-pink-500",
  Target: "text-red-500",
  Building2: "text-slate-500",
  FileText: "text-blue-400",
  FileSignature: "text-fuchsia-500",
  FileWarning: "text-orange-600",
  Plane: "text-sky-500",
  LayoutDashboard: "text-blue-500",
  ClipboardList: "text-teal-500",
  Gift: "text-yellow-500",
  DollarSign: "text-green-600",
  BookOpen: "text-indigo-500",
  Shield: "text-red-600",
  Briefcase: "text-slate-600",
  Tablet: "text-slate-500",
  Tv: "text-slate-500",
  Edit: "text-blue-400",
  AlertTriangle: "text-amber-600",
  History: "text-gray-600",
  Package: "text-orange-500"
}

const getIconColor = (iconName: string): string => {
  return "text-muted-foreground"
}

export function UnifiedSidebar({ userInfo }: UnifiedSidebarProps) {
  const location = useLocation()
  const navigate = useNavigate()
  const { theme, setTheme } = useTheme()
  const { links, loading } = useSidebarLinks(userInfo?.rol || null)
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set())
  const { accesos, toggle: toggleAcceso, quitar: quitarAcceso } = useAccesosRapidos(userInfo?.id)
  const [dialogAccesos, setDialogAccesos] = useState(false)
  const [modoEditar, setModoEditar] = useState(false)
  const esAdmin = userInfo?.rol === 'admin_rrhh'

  // Oculta una sección del menú para TODOS los roles (app_pages.mostrar_en_sidebar = false).
  // Se vuelve a activar desde Configuración > Accesos por rol.
  const ocultarLink = async (id: string, nombre: string) => {
    const { error } = await supabase
      .from("app_pages")
      .update({ mostrar_en_sidebar: false })
      .eq("id", id)
    if (error) {
      toast.error("No se pudo ocultar: " + error.message)
      return
    }
    toast.success(`"${nombre}" se ocultó del menú`)
  }

  const BotonOcultar = ({ id, nombre, right = "right-1" }: { id: string; nombre: string; right?: string }) => (
    <button
      type="button"
      title={`Ocultar "${nombre}" del menú`}
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        ocultarLink(id, nombre)
      }}
      className={`absolute ${right} top-1/2 z-10 -translate-y-1/2 rounded p-1 text-muted-foreground hover:bg-destructive/10 hover:text-destructive`}
    >
      <X className="h-3.5 w-3.5" />
    </button>
  )


  // Secciones disponibles (aplanadas) para elegir accesos rápidos
  const seccionesDisponibles = useMemo(() => {
    const out: { path: string; nombre: string; icon: string; grupo?: string }[] = []
    const walk = (items: any[], grupo?: string) => {
      for (const it of items || []) {
        if (it.tipo === 'separator') continue
        if (it.path && !it.path.startsWith('#')) {
          out.push({ path: it.path, nombre: it.nombre, icon: it.icon, grupo })
        }
        if (it.children?.length) walk(it.children, it.nombre)
      }
    }
    walk(links as any[])
    const seen = new Set<string>()
    return [...out, ...SECCIONES_EXTRA].filter((s) =>
      seen.has(s.path) ? false : (seen.add(s.path), true)
    )
  }, [links])

  const currentFullPath = `${location.pathname}${location.hash || ''}`
  
  const isActive = (path: string) => {
    // Si el path tiene un hash, comparar incluyendo el hash
    if (path.includes('#')) {
      return currentFullPath === path
    }
    if (path.includes('?') || path === '/mi-dashboard') {
      return `${location.pathname}${location.search}` === path
    }
    // Si no tiene hash, comparar solo el pathname
    return location.pathname === path || location.pathname.startsWith(path + "/")
  }

  const getInitials = (nombre: string, apellido: string) => {
    return `${nombre.charAt(0)}${apellido.charAt(0)}`.toUpperCase()
  }

  const getRoleBadgeVariant = (rol: string) => {
    switch (rol) {
      case 'admin_rrhh': return 'destructive'
      case 'gerente_sucursal': return 'default'
      case 'lider_grupo': return 'secondary'
      default: return 'outline'
    }
  }

  const getIcon = (iconName: string) => {
    return iconMap[iconName] || FileText
  }

  // Normaliza rutas mal configuradas desde la BD
  const fixPath = (path: string, name?: string) => {
    if (!path) return path
    let p = path

    // Correcciones específicas conocidas
    if (p.includes('anotaciones3') || p === '/reconoce/admin') {
      p = '/rrhh/anotaciones'
    }

    // Si el nombre sugiere "Anotaciones" pero la ruta no coincide, corrige
    if (name && name.toLowerCase().includes('anotacion') && !p.includes('/anotaciones')) {
      p = '/rrhh/anotaciones'
    }

    return p
  }

  const toggleExpanded = (linkId: string) => {
    setExpandedItems(prev => {
      const newSet = new Set(prev)
      if (newSet.has(linkId)) {
        newSet.delete(linkId)
      } else {
        newSet.add(linkId)
      }
      return newSet
    })
  }

  const handleLogout = async () => {
    try {
      const { error } = await supabase.auth.signOut()
      if (error) throw error
      toast.success("Sesión cerrada correctamente")
      navigate("/auth")
    } catch (error: any) {
      toast.error("Error al cerrar sesión: " + error.message)
    }
  }

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark")
  }

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center space-x-2 px-2 py-2">
          <img 
            src="/lovable-uploads/4070ebac-75fa-40a1-a6a6-59de784f9cb2.png" 
            alt="Soto Logo" 
            className="h-8 w-auto"
          />
          <div className="flex flex-col">
            <span className="font-semibold text-sm">Sistema Soto</span>
            <span className="text-xs text-muted-foreground">Multi-Sucursal</span>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        {userInfo?.rol !== 'empleado' && (
        <SidebarGroup>
          <SidebarGroupLabel className="flex items-center justify-between">
            <span>Accesos rápidos</span>
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6"
              title="Agregar acceso rápido"
              onClick={() => setDialogAccesos(true)}
            >
              <Plus className="h-3.5 w-3.5" />
            </Button>
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {accesos.length === 0 && (
                <p className="px-3 py-1 text-xs text-muted-foreground">
                  Agregá secciones con el botón +
                </p>
              )}
              {accesos.map((acceso) => {
                const AccesoIcon = getIcon(acceso.icon)
                const activo = isActive(acceso.path)
                return (
                  <SidebarMenuItem key={acceso.path} className="group/acceso">
                    <SidebarMenuButton
                      asChild
                      isActive={activo}
                      tooltip={acceso.nombre}
                      className={`my-0.5 rounded-md ${activo ? 'bg-primary/15 text-primary font-semibold' : ''}`}
                    >
                      <NavLink to={acceso.path} className="flex items-center gap-2">
                        <AccesoIcon className="h-4 w-4 shrink-0" />
                        <span className="truncate text-sm">{acceso.nombre}</span>
                        <Star className="ml-auto h-3 w-3 shrink-0 text-muted-foreground group-hover/acceso:hidden" />
                      </NavLink>
                    </SidebarMenuButton>
                    <button
                      type="button"
                      title="Quitar acceso"
                      onClick={(e) => {
                        e.preventDefault()
                        quitarAcceso(acceso.path)
                      }}
                      className="absolute right-1 top-1/2 hidden -translate-y-1/2 rounded p-1 text-muted-foreground hover:bg-destructive/10 hover:text-destructive group-hover/acceso:block"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        )}

        <AccesosRapidosDialog
          open={dialogAccesos}
          onOpenChange={setDialogAccesos}
          secciones={seccionesDisponibles}
          accesos={accesos}
          onToggle={toggleAcceso}
        />


        {loading ? (
          <div className="p-4 text-center text-sm text-muted-foreground">
            Cargando menú...
          </div>
        ) : (
          <>
            {/* Renderizar links dinámicamente desde la base de datos */}
            {links.length > 0 && (
              <SidebarGroup>
                <SidebarGroupLabel className="flex items-center justify-between">
                  <span>Navegación</span>
                  {esAdmin && (
                    <Button
                      variant={modoEditar ? "secondary" : "ghost"}
                      size="icon"
                      className="h-6 w-6"
                      title={modoEditar ? "Salir del modo editar" : "Editar menú (ocultar secciones)"}
                      onClick={() => setModoEditar((v) => !v)}
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </Button>
                  )}
                </SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {links.map((link) => {
                      // Si es un separador, renderizar Separator
                      if ((link as any).tipo === 'separator') {
                        return (
                          <div key={link.id} className="px-2 py-2">
                            <Separator />
                            {link.nombre && (
                              <p className="text-xs text-muted-foreground mt-2 px-2 font-medium">
                                {link.nombre}
                              </p>
                            )}
                          </div>
                        )
                      }

                      // Renderizar link normal
                      const Icon = getIcon(link.icon)
                      const hasChildren = link.children && link.children.length > 0
                      
                      // Comparar con el path completo incluyendo hash si el link tiene hash
                      const linkPath = fixPath(link.path, link.nombre)
                      const isCurrentPath = linkPath.includes('#') 
                        ? currentFullPath === linkPath 
                        : isActive(linkPath)
                      
                      // Auto-expandir si algún hijo está activo
                      const hasActiveChild = hasChildren && link.children.some((child: any) => {
                        const childPath = fixPath(child.path, child.nombre)
                        return childPath.includes('#') 
                          ? currentFullPath === childPath 
                          : location.pathname === childPath
                      })
                      const shouldBeExpanded = expandedItems.has(link.id) || hasActiveChild
                      
                      return (
                        <Collapsible
                          key={link.id}
                          open={shouldBeExpanded}
                          onOpenChange={() => toggleExpanded(link.id)}
                          className="group/collapsible"
                        >
                          <SidebarMenuItem>
                            {hasChildren ? (
                              <CollapsibleTrigger asChild>
                                <SidebarMenuButton 
                                  tooltip={link.descripcion || link.nombre}
                                  isActive={isCurrentPath || hasActiveChild}
                                  className={`
                                    h-auto min-h-0 items-center gap-2 rounded-md px-2 py-1.5 mt-3 mb-0.5
                                    text-[11px] font-semibold uppercase tracking-wide
                                    transition-colors
                                    ${isCurrentPath || hasActiveChild
                                      ? 'text-primary hover:bg-accent/60'
                                      : 'text-muted-foreground hover:bg-accent/60 hover:text-foreground'
                                    }
                                  `}
                                >
                                  <Icon className={`h-4 w-4 shrink-0 ${isCurrentPath || hasActiveChild ? 'text-primary' : 'text-muted-foreground'}`} />
                                  <span className="truncate">{link.nombre}</span>
                                  <ChevronDown 
                                    className={`ml-auto h-4 w-4 transition-transform duration-200 ${isCurrentPath || hasActiveChild ? 'text-primary' : 'text-muted-foreground'}`}
                                  />
                                </SidebarMenuButton>
                              </CollapsibleTrigger>
                            ) : (
                              <SidebarMenuButton 
                                asChild 
                                isActive={isCurrentPath}
                                tooltip={link.descripcion || link.nombre}
                                className={`
                                  transition-all duration-200 my-0.5 rounded-md
                                  ${isCurrentPath 
                                    ? 'bg-primary text-primary-foreground font-semibold hover:bg-primary/90 shadow-sm' 
                                    : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                                  }
                                `}
                              >
                                <NavLink to={fixPath(link.path, link.nombre)} className="flex items-center gap-3 px-3 py-2">
                                  <Icon className={`h-4 w-4 shrink-0 ${isCurrentPath ? 'text-primary-foreground' : ''}`} />
                                  <span className="text-sm">{link.nombre}</span>
                                </NavLink>
                              </SidebarMenuButton>
                            )}
                            {modoEditar && esAdmin && (
                              <BotonOcultar id={link.id} nombre={link.nombre} right={hasChildren ? "right-8" : "right-1"} />
                            )}
                          </SidebarMenuItem>
                          
                          {/* Renderizar hijos si existen */}
                          {hasChildren && (
                            <CollapsibleContent>
                              <SidebarMenuSub className="ml-3 border-l border-border/50">
                                {link.children.map((child) => {
                                   const ChildIcon = getIcon(child.icon)
                                   const childPath = fixPath(child.path, child.nombre)
                                   const isChildActive = childPath.includes('#')
                                     ? currentFullPath === childPath
                                     : location.pathname === childPath
                                   const childHasChildren = (child as any).children && (child as any).children.length > 0
                                   const childHasActiveGrand = childHasChildren && (child as any).children.some((g: any) => {
                                     const grandPath = fixPath(g.path, g.nombre)
                                     return grandPath.includes('#')
                                       ? currentFullPath === grandPath
                                       : location.pathname === grandPath
                                   })

                                   if (childHasChildren) {
                                     const open = expandedItems.has(child.id) || isChildActive || childHasActiveGrand
                                      return (
                                          <Collapsible key={child.id} open={open} onOpenChange={() => toggleExpanded(child.id)} className="group/collapsible">
                                           <SidebarMenuSubItem className="relative">
                                            <CollapsibleTrigger asChild>
                                              <SidebarMenuSubButton 
                                                isActive={isChildActive}
                                                className={`
                                                  transition-all duration-200 my-0.5 rounded-md pl-4
                                                  ${isChildActive || childHasActiveGrand
                                                    ? 'bg-primary/15 text-primary font-semibold hover:bg-primary/20' 
                                                    : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                                                  }
                                                `}
                                              >
                                                <ChildIcon className={`h-3.5 w-3.5 shrink-0 ${isChildActive || childHasActiveGrand ? 'text-primary' : ''}`} />
                                                <span className="text-xs truncate flex-1">{child.nombre}</span>
                                                 <ChevronDown className={`h-3 w-3 shrink-0 transition-transform duration-200 ${isChildActive || childHasActiveGrand ? 'text-primary' : ''}`} />
                                               </SidebarMenuSubButton>
                                             </CollapsibleTrigger>
                                             {modoEditar && esAdmin && (
                                               <BotonOcultar id={child.id} nombre={child.nombre} right="right-8" />
                                             )}
                                           </SidebarMenuSubItem>
                                         <CollapsibleContent>
                                           <SidebarMenuSub className="ml-2 border-l border-border/50">
                                             {(child as any).children.map((grand: any) => {
                                               const GrandIcon = getIcon(grand.icon)
                                               const grandPath = fixPath(grand.path, grand.nombre)
                                               const isGrandActive = grandPath.includes('#')
                                                 ? currentFullPath === grandPath
                                                 : location.pathname === grandPath
                                               return (
                                                    <SidebarMenuSubItem key={grand.id} className="relative">
                                                      <SidebarMenuSubButton 
                                                        asChild 
                                                        isActive={isGrandActive}
                                                        className={`
                                                          transition-all duration-200 my-0.5 rounded-md pl-3
                                                          ${isGrandActive 
                                                            ? 'bg-primary text-primary-foreground font-semibold hover:bg-primary/90 shadow-sm' 
                                                            : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                                                          }
                                                        `}
                                                      >
                                                        <NavLink to={fixPath(grand.path, grand.nombre)} className="flex items-center gap-2">
                                                           <GrandIcon className={`h-3.5 w-3.5 shrink-0 ${isGrandActive ? 'text-primary-foreground' : ''}`} />
                                                           <span className="text-xs truncate">{grand.nombre}</span>
                                                         </NavLink>
                                                       </SidebarMenuSubButton>
                                                       {modoEditar && esAdmin && (
                                                         <BotonOcultar id={grand.id} nombre={grand.nombre} />
                                                       )}
                                                    </SidebarMenuSubItem>
                                               )
                                            })}
                                          </SidebarMenuSub>
                                        </CollapsibleContent>
                                      </Collapsible>
                                    )
                                  }

                                    return (
                                      <SidebarMenuSubItem key={child.id} className="relative">
                                       <SidebarMenuSubButton 
                                         asChild 
                                         isActive={isChildActive}
                                         className={`
                                           transition-all duration-200 my-0.5 rounded-md pl-4
                                           ${isChildActive 
                                             ? 'bg-primary text-primary-foreground font-semibold hover:bg-primary/90 shadow-sm' 
                                             : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                                           }
                                         `}
                                       >
                                          <NavLink to={fixPath(child.path, child.nombre)} className="flex items-center gap-2">
                                            <ChildIcon className={`h-3.5 w-3.5 shrink-0 ${isChildActive ? 'text-primary-foreground' : ''}`} />
                                            <span className="text-xs truncate">{child.nombre}</span>
                                          </NavLink>
                                        </SidebarMenuSubButton>
                                        {modoEditar && esAdmin && (
                                          <BotonOcultar id={child.id} nombre={child.nombre} />
                                        )}
                                      </SidebarMenuSubItem>
                                   )
                                })}
                              </SidebarMenuSub>
                            </CollapsibleContent>
                          )}
                        </Collapsible>
                      )
                    })}
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            )}
          </>
        )}
      </SidebarContent>

      <SidebarFooter>
        {userInfo && (
          <div className="p-3 border-t space-y-3">
            <div className="flex items-center space-x-3">
              <Avatar className="h-10 w-10">
                <AvatarImage src={userInfo.avatar_url} />
                <AvatarFallback>
                  {getInitials(userInfo.nombre, userInfo.apellido)}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">
                  {userInfo.nombre} {userInfo.apellido}
                </p>
                <div className="flex items-center space-x-1">
                  <Badge 
                    variant={getRoleBadgeVariant(userInfo.rol)} 
                    className="text-xs"
                  >
                    {userInfo.rol === 'admin_rrhh' ? 'Admin' : 
                     userInfo.rol === 'gerente_sucursal' ? 'Gerente' : 
                     userInfo.rol === 'lider_grupo' ? 'Líder' : 'Empleado'}
                  </Badge>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button 
                variant="outline" 
                size="sm" 
                onClick={toggleTheme}
                className="flex-1"
              >
                {theme === "dark" ? (
                  <>
                    <Sun className="h-4 w-4 mr-2" />
                    Modo Claro
                  </>
                ) : (
                  <>
                    <Moon className="h-4 w-4 mr-2" />
                    Modo Oscuro
                  </>
                )}
              </Button>
              <Button 
                variant="destructive" 
                size="sm" 
                onClick={handleLogout}
                className="flex-1"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Salir
              </Button>
            </div>
          </div>
        )}
      </SidebarFooter>
    </Sidebar>
  )
}