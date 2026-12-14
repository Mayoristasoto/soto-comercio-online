import EncargadoInsumos from "./pages/EncargadoInsumos";
import EncargadoInicio from "./pages/EncargadoInicio";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import { RolePreviewProvider } from "@/contexts/RolePreviewContext";
import { RoleViewFloatingBar } from "@/components/admin/RoleViewFloatingBar";
import { ThemeLoader } from "./components/ThemeLoader";

// Layout components
import UnifiedLayout from "./components/UnifiedLayout";
import { AdminLayout } from "./components/admin/AdminLayout";

// Pages
import Index from "./pages/Index";
import UnifiedAuth from "./pages/UnifiedAuth";
import ResetPassword from "./pages/ResetPassword";
import HomePublico from "./pages/HomePublico";
import Fichero from "./pages/Fichero";
import Tareas from "./pages/Tareas";
import Ranking from "./pages/Ranking";
import Desafios from "./pages/Desafios";
import Insignias from "./pages/Insignias";
import Premios from "./pages/Premios";
import Dashboard from "./pages/Dashboard";
import AdminDashboard from "./pages/AdminDashboard";
import AdminStats from "./pages/AdminStats";
import MedalManagement from "./pages/MedalManagement";
import Nomina from "./pages/Nomina";
import EmpleadoDashboard from "./pages/EmpleadoDashboard";
import Evaluaciones from "./pages/Evaluaciones";
import PreviewEvaluacion from "./pages/PreviewEvaluacion";
import MockupKioscoGerente from "./pages/MockupKioscoGerente";
import Vacaciones from "./pages/Vacaciones";
import Indicadores from "./pages/Indicadores";
import Calendarios from "./pages/Calendarios";
import Solicitudes from "./pages/Solicitudes";
import Anotaciones from "./pages/Anotaciones";
import AsignarSucursales from "./pages/AsignarSucursales";
import PlanificacionSemanal from "./pages/PlanificacionSemanal";
import EncargadoPlanificacionSemanal from "./pages/EncargadoPlanificacionSemanal";

import PreviewPanelEncargado from "./pages/PreviewPanelEncargado";
import PreviewPanelEncargado2 from "./pages/PreviewPanelEncargado2";
import EncargadoAjustarHorarios from "./pages/EncargadoAjustarHorarios";
import DesafiosTV from "./pages/DesafiosTV";
import RankingIncidencias from "./pages/RankingIncidencias";
import ListadoIncidencias from "./pages/ListadoIncidencias";

// Legacy pages (mantener por compatibilidad)
import Gondolas from "./pages/Gondolas";
import ControlInsumos from "./pages/ControlInsumos";
import ConfiguracionAdmin from "./pages/ConfiguracionAdmin";
import ConfiguracionUsuario from "./pages/ConfiguracionUsuario";
import CentroAccesos from "./pages/CentroAccesos";

import GondolasEdit from "./pages/GondolasEdit";
import GondolasEditV2 from "./pages/GondolasEditV2";
import Auth from "./pages/Auth";
import NotFound from "./pages/NotFound";
import KioscoCheckIn from "./pages/KioscoCheckIn";
import Autogestion from "./pages/Autogestion";
import PrintPreview from "./pages/PrintPreview";
import CalificarEmpleado from "./pages/CalificarEmpleado";
import CalificarEmpleadoV2 from "./pages/CalificarEmpleadoV2";
import DemoQRCalificacion from "./pages/DemoQRCalificacion";
import AdminAuthLogs from "./pages/AdminAuthLogs";
import SubirFotoFacial from "./pages/SubirFotoFacial";
import AprobarFotosFaciales from "./pages/AprobarFotosFaciales";
import ReportesHorarios from "./pages/ReportesHorarios";
import ConfirmacionStaffGerente from "./pages/ConfirmacionStaffGerente";
import KioscoFotoFacial from "./pages/KioscoFotoFacial";
import InformeEjecutivo from "./pages/InformeEjecutivo";
import PresentacionEjecutiva from "./pages/PresentacionEjecutiva";
import FichajeMetricas from "./pages/FichajeMetricas";
import InstructivoScreenshots from "./pages/InstructivoScreenshots";
import Payroll from "./pages/Payroll";
import Install from "./pages/Install";
import ConfiguracionTemas from "./pages/ConfiguracionTemas";
import AdminSeguridad from "./pages/AdminSeguridad";
import AdminOnboarding from "./pages/AdminOnboarding";
import EmpleadoPerfilPage from "./pages/EmpleadoPerfilPage";
import DashboardDemo from "./pages/DashboardDemo";
import KioscoDemo from "./pages/KioscoDemo";
import InstructivoDelegacionTareas from "./pages/InstructivoDelegacionTareas";
import Instructivo from "./pages/Instructivo";
import InstructivoGerente from "./pages/InstructivoGerente";
import EditorFechasIngreso from "./pages/EditorFechasIngreso";
import GruposEmpleados from "./pages/GruposEmpleados";
import TestKioskoAlertas from "./pages/TestKioskoAlertas";
import ReporteLlegadasTardeGerentes from "./pages/ReporteLlegadasTardeGerentes";
import Rentabilidad from "./pages/Rentabilidad";
import NovedadesAlert from "./pages/NovedadesAlert";
import TableroProyectos from "./pages/TableroProyectos";
import NovedadesLiquidacion from "./pages/NovedadesLiquidacion";
import ResumenMes from "./pages/ResumenMes";
import PerformanceIndividual from "./pages/PerformanceIndividual";
import IndiceAusentismo from "./pages/IndiceAusentismo";
import InformePuntualidad from "./pages/InformePuntualidad";
import Horario2 from "./pages/Horario2";
import WhatsAppEnvios from "./pages/WhatsAppEnvios";
import ReunionesCierre from "./pages/ReunionesCierre";
import UbicacionesFichaje from "./pages/UbicacionesFichaje";
import ChecklistControles from "./pages/ChecklistControles";
import EncuestasClientes from "./pages/EncuestasClientes";
import ControlesAcceso from "./pages/ControlesAcceso";
import ChecklistControlDetalle from "./pages/ChecklistControlDetalle";
import ChecklistPlantillas from "./pages/ChecklistPlantillas";
import InformeAsistenciaGerencial from "./pages/InformeAsistenciaGerencial";
import EntregasEmpleados from "./pages/EntregasEmpleados";
import PlanillaDescansos from "./pages/PlanillaDescansos";
import HorariosMasivos from "./pages/HorariosMasivos";
import OptimizadorHorarios from "./pages/OptimizadorHorarios";
import ControlesDashboard from "./pages/ControlesDashboard";
import RecorridoSalon from "./pages/RecorridoSalon";
import ReporteRapido from "./pages/ReporteRapido";
import RecorridoDetalle from "./pages/RecorridoDetalle";
import Entrevistas from "./pages/Entrevistas";
import Seleccion from "./pages/Seleccion";
import Postular from "./pages/Postular";
import ReservarEntrevista from "./pages/ReservarEntrevista";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <ThemeLoader>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
          <RolePreviewProvider>
          <RoleViewFloatingBar />
          <Routes>
          {/* Redirigir raíz a autenticación */}
          <Route path="/" element={<Navigate to="/auth" replace />} />
          
          {/* Autenticación unificada */}
          <Route path="/auth" element={<UnifiedAuth />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/unifiedauth" element={<ResetPassword />} />
          
          {/* Página única de Controles (login propio, solo checklist) */}
          <Route path="/controles" element={<ControlesAcceso />}>
            <Route index element={<ChecklistControles />} />
            <Route path="checklist" element={<Navigate to="/controles" replace />} />
            <Route path="checklist/plantillas" element={<ChecklistPlantillas />} />
            <Route path="checklist/:id" element={<ChecklistControlDetalle />} />
            <Route path="encuestas" element={<EncuestasClientes />} />
            {/* Compatibilidad con enlaces antiguos */}
            <Route path="plantillas" element={<Navigate to="/controles/checklist/plantillas" replace />} />
          </Route>

          {/* Panel personalizado para admin_rrhh (login propio, sin menú lateral) */}
          <Route path="/panel" element={<ControlesAcceso />}>
            <Route index element={<ControlesDashboard />} />
            <Route path="checklist" element={<ChecklistControles />} />
            <Route path="checklist/plantillas" element={<ChecklistPlantillas />} />
            <Route path="checklist/:id" element={<ChecklistControlDetalle />} />
            <Route path="performance" element={<PerformanceIndividual />} />
            <Route path="encuestas" element={<EncuestasClientes />} />
            <Route path="insumos" element={<ControlInsumos />} />
            <Route path="incidencias" element={<ListadoIncidencias />} />
            <Route path="resumen-mes" element={<ResumenMes />} />
            <Route path="vacaciones" element={<Vacaciones />} />
            <Route path="planificacion-semanal" element={<EncargadoPlanificacionSemanal />} />
            <Route path="anotaciones" element={<Anotaciones />} />
            <Route path="tablero" element={<TableroProyectos />} />
            <Route path="entregas" element={<EntregasEmpleados />} />
          </Route>

          {/* Instalación PWA */}
          <Route path="/install" element={<Install />} />
          
          {/* Rutas protegidas con layout unificado */}
          <Route path="/" element={<UnifiedLayout />}>
            {/* Dashboard Principal Unificado */}
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="mi-dashboard" element={<EmpleadoDashboard />} />
            
            {/* Módulo RRHH */}
            <Route path="rrhh/nomina" element={<Nomina />} />
            <Route path="rrhh/nomina/resumen" element={<Nomina />} />
            <Route path="rrhh/nomina/empleados" element={<Nomina />} />
            <Route path="rrhh/nomina/acceso-seguridad" element={<Nomina />} />
            <Route path="rrhh/nomina/puestos" element={<Nomina />} />
            <Route path="rrhh/nomina/documentos" element={<Nomina />} />
            <Route path="rrhh/nomina/permisos" element={<Nomina />} />
            <Route path="rrhh/nomina/doc-obligatorios" element={<Nomina />} />
            
            {/* Módulo Payroll */}
            <Route path="rrhh/payroll" element={<Payroll />} />
            <Route path="rrhh/nomina/asignaciones" element={<Nomina />} />
            <Route path="rrhh/nomina/vista-empleado" element={<Nomina />} />
            <Route path="rrhh/nomina/organigrama" element={<Nomina />} />
            <Route path="rrhh/evaluaciones" element={<Evaluaciones />} />
            <Route path="preview-evaluacion" element={<PreviewEvaluacion />} />
            <Route path="mockup-kiosco-gerente" element={<MockupKioscoGerente />} />
            <Route path="rrhh/vacaciones" element={<Vacaciones />} />
            <Route path="rrhh/indicadores" element={<Indicadores />} />
            <Route path="rrhh/calendarios" element={<Calendarios />} />
            <Route path="rrhh/solicitudes" element={<Solicitudes />} />
            <Route path="rrhh/anotaciones" element={<Anotaciones />} />
            <Route path="rrhh/subir-foto-facial" element={<SubirFotoFacial />} />
            <Route path="rrhh/informe-ejecutivo" element={<InformeEjecutivo />} />
            <Route path="rrhh/presentacion-ejecutiva" element={<PresentacionEjecutiva />} />
            <Route path="rrhh/entregas" element={<EntregasEmpleados />} />
            <Route path="rrhh/novedades-liquidacion" element={<NovedadesLiquidacion />} />
            <Route path="rrhh/resumen-mes" element={<ResumenMes />} />
            <Route path="rrhh/performance" element={<PerformanceIndividual />} />
            <Route path="rrhh/indice-ausentismo" element={<IndiceAusentismo />} />
            <Route path="rrhh/informe-puntualidad" element={<InformePuntualidad />} />
            <Route path="rrhh/horario-2" element={<Horario2 />} />
            <Route path="rrhh/whatsapp" element={<WhatsAppEnvios />} />
            <Route path="rrhh/reuniones-cierre" element={<ReunionesCierre />} />
            <Route path="rrhh/ubicaciones-fichaje" element={<UbicacionesFichaje />} />
            <Route path="rrhh/informe-asistencia-gerencial" element={<InformeAsistenciaGerencial />} />
            <Route path="rrhh/grupos-empleados" element={<GruposEmpleados />} />
            <Route path="rrhh/planilla-descansos" element={<PlanillaDescansos />} />
            <Route path="rrhh/checklist" element={<ChecklistControles />} />
            <Route path="rrhh/checklist/plantillas" element={<ChecklistPlantillas />} />
            <Route path="rrhh/checklist/:id" element={<ChecklistControlDetalle />} />
             <Route path="rrhh/encuestas" element={<EncuestasClientes />} />
             <Route path="rrhh/recorrido" element={<RecorridoSalon />} />
              <Route path="rrhh/recorrido/:id" element={<RecorridoDetalle />} />
              <Route path="reporte-rapido" element={<ReporteRapido />} />
            <Route path="rrhh/entrevistas" element={<Entrevistas />} />
            <Route path="rrhh/seleccion" element={<Seleccion />} />
            <Route path="rrhh/horarios/optimizador" element={<OptimizadorHorarios />} />
            
            {/* Módulo Operaciones */}
            <Route path="operaciones/fichero" element={<Fichero />} />
            <Route path="operaciones/fichero/reportes" element={<ReportesHorarios />} />
            <Route path="operaciones/fichero/informe" element={<Navigate to="/operaciones/fichero#misfichadas" replace />} />
            <Route path="operaciones/fichero/estado-animo" element={<Navigate to="/operaciones/fichero#estado-animo" replace />} />
            <Route path="operaciones/fichero/estadisticas" element={<Navigate to="/operaciones/fichero#estadisticas" replace />} />
            <Route path="operaciones/fichero/incidencias" element={<Navigate to="/operaciones/fichero#incidencias" replace />} />
            <Route path="operaciones/fichero/historial" element={<Navigate to="/operaciones/fichero#historial" replace />} />
            <Route path="operaciones/fichero/horarios" element={<Navigate to="/operaciones/fichero#horarios" replace />} />
            <Route path="operaciones/fichero/configuracion" element={<Navigate to="/operaciones/fichero#config" replace />} />
            <Route path="operaciones/fichero/administrar" element={<Navigate to="/operaciones/fichero#admin" replace />} />
            <Route path="operaciones/tareas" element={<Tareas />} />
            <Route path="operaciones/tareas/mis-tareas" element={<Tareas />} />
            <Route path="operaciones/tareas/asignadas" element={<Tareas />} />
            <Route path="operaciones/tareas/calendario" element={<Tareas />} />
            <Route path="operaciones/tareas/reportes" element={<Tareas />} />
            <Route path="instructivo/delegacion-tareas" element={<InstructivoDelegacionTareas />} />
            <Route path="instructivo" element={<Instructivo />} />
            <Route path="instructivo/gerente" element={<InstructivoGerente />} />
            <Route path="operaciones/novedades-alertas" element={<NovedadesAlert />} />
            <Route path="operaciones/confirmacion-staff" element={<ConfirmacionStaffGerente />} />
            {/* Módulo Reconocimiento */}
            <Route path="reconoce" element={<HomePublico />} />
            <Route path="reconoce/dashboard" element={<Dashboard />} />
            <Route path="reconoce/ranking" element={<Ranking />} />
            <Route path="reconoce/desafios" element={<Desafios />} />
            <Route path="reconoce/insignias" element={<Insignias />} />
            <Route path="reconoce/premios" element={<Premios />} />
            <Route path="medal-management" element={<MedalManagement />} />
            <Route path="reconoce/desafios-tv" element={<DesafiosTV />} />
            
            {/* Rutas directas para reconocimiento */}
            <Route path="ranking" element={<Ranking />} />
            <Route path="desafios" element={<Desafios />} />
            <Route path="insignias" element={<Insignias />} />
            <Route path="premios" element={<Premios />} />
            
            {/* Configuración de Usuario (accesible para todos) */}
            <Route path="mi-configuracion" element={<ConfiguracionUsuario />} />
            <Route path="centro-accesos" element={<CentroAccesos />} />

            <Route path="temas" element={<ConfiguracionTemas />} />
            
            {/* Módulo Administración con nuevo layout */}
            <Route path="admin" element={<AdminLayout />}>
              <Route index element={<AdminDashboard />} />
              <Route path="dashboard" element={<AdminStats />} />
              <Route path="empleados" element={<AdminDashboard />} />
              <Route path="empleados/:id" element={<EmpleadoPerfilPage />} />
              <Route path="asignar-sucursales" element={<AsignarSucursales />} />
              <Route path="planificacion-semanal" element={<PlanificacionSemanal />} />
              <Route path="mi-planificacion-semanal" element={<EncargadoPlanificacionSemanal />} />

              <Route path="horarios-masivos" element={<HorariosMasivos />} />
              <Route path="ranking-incidencias" element={<RankingIncidencias />} />
              <Route path="listado-incidencias" element={<ListadoIncidencias />} />
              <Route path="sucursales" element={<AdminDashboard />} />
              <Route path="gondolas" element={<Gondolas />} />
              <Route path="insumos" element={<ControlInsumos />} />
              <Route path="gondolasedit" element={<GondolasEdit />} />
              <Route path="gondolasedit-v2" element={<GondolasEditV2 />} />
              <Route path="configuracion" element={<ConfiguracionAdmin />} />
              <Route path="auth-logs" element={<AdminAuthLogs />} />
              <Route path="seguridad" element={<AdminSeguridad />} />
              <Route path="onboarding" element={<AdminOnboarding />} />
              <Route path="aprobar-fotos-faciales" element={<AprobarFotosFaciales />} />
              <Route path="instructivo-screenshots" element={<InstructivoScreenshots />} />
              <Route path="editor-fechas-ingreso" element={<EditorFechasIngreso />} />
              <Route path="preview-panel-encargado" element={<Navigate to="/panel-encargado" replace />} />
            </Route>
            
            {/* Módulo Finanzas / Rentabilidad */}
            <Route path="finanzas/rentabilidad" element={<Rentabilidad />} />
            
            {/* Tablero de Proyectos Kanban */}
            <Route path="tablero-proyectos" element={<TableroProyectos />} />

            {/* Métricas de Fichaje */}
            <Route path="fichaje-metricas" element={<FichajeMetricas />} />
            <Route path="operaciones/fichero/metricas" element={<FichajeMetricas />} />
            
            {/* Redirects de compatibilidad (rutas antiguas -> nuevas) */}
            <Route path="nomina" element={<Navigate to="/rrhh/nomina" replace />} />
            <Route path="evaluaciones" element={<Navigate to="/rrhh/evaluaciones" replace />} />
            <Route path="vacaciones" element={<Navigate to="/rrhh/vacaciones" replace />} />
            <Route path="solicitudes" element={<Navigate to="/rrhh/solicitudes" replace />} />
            <Route path="anotaciones" element={<Navigate to="/rrhh/anotaciones" replace />} />
            <Route path="fichero" element={<Navigate to="/operaciones/fichero" replace />} />
            <Route path="tareas" element={<Navigate to="/operaciones/tareas" replace />} />
            <Route path="tareas/:subpath" element={<Navigate to="/operaciones/tareas" replace />} />
            <Route path="desafios-tv" element={<Navigate to="/reconoce/desafios-tv" replace />} />
            <Route path="configuracion" element={<Navigate to="/admin/configuracion" replace />} />
          </Route>

          {/* Herramientas especiales (sin layout) */}
          <Route path="/kiosco" element={<KioscoCheckIn />} />
          <Route path="/kiosco-foto-facial" element={<KioscoFotoFacial />} />
          <Route path="/autogestion" element={<Autogestion />} />
          <Route path="/print-preview" element={<PrintPreview />} />
          <Route path="/dashboard-demo" element={<DashboardDemo />} />
          <Route path="/kiosco-demo" element={<KioscoDemo />} />
          <Route path="/test-kiosco-alertas" element={<TestKioskoAlertas />} />
          <Route path="/reporte-gerentes-tarde" element={<ReporteLlegadasTardeGerentes />} />
          
          {/* Calificación de empleados (página pública) */}
          <Route path="/entrevista/reservar/:token" element={<ReservarEntrevista />} />
          <Route path="/postular" element={<Postular />} />
          <Route path="/postular/:busquedaId" element={<Postular />} />
          <Route path="/calificar/:token" element={<CalificarEmpleado />} />
          <Route path="/calificar-v2/:token" element={<CalificarEmpleadoV2 />} />

          {/* Preview del panel de encargados (standalone) */}
          <Route path="/panel-encargado" element={<PreviewPanelEncargado2 />} />
          <Route path="/encargado/inicio" element={<EncargadoInicio />} />
          <Route path="/panel-encargado-clasico" element={<PreviewPanelEncargado />} />
          <Route path="/preview-panel-encargado" element={<Navigate to="/panel-encargado" replace />} />
          <Route path="/preview-panel-encargado-2" element={<Navigate to="/panel-encargado" replace />} />
          <Route path="/encargado/ajustar-horarios" element={<EncargadoAjustarHorarios />} />
          <Route path="/encargado/insumos" element={<EncargadoInsumos />} />

          
          {/* Generador de QR Demo (protegido) */}
          <Route path="/" element={<UnifiedLayout />}>
            <Route path="admin/demo-qr-calificacion" element={<DemoQRCalificacion />} />
          </Route>
          
          {/* Redirects legacy */}
          <Route path="/gondolas" element={<Navigate to="/admin/gondolas" replace />} />
          <Route path="/gondolasedit" element={<Navigate to="/admin/gondolasedit" replace />} />
          <Route path="/reconoce/auth" element={<Navigate to="/auth?redirect=/reconoce" replace />} />
          <Route path="/reconoce/home" element={<Navigate to="/reconoce" replace />} />
          <Route path="/reconoce/admin" element={<Navigate to="/admin" replace />} />
          
          {/* 404 - debe ir al final */}
          <Route path="*" element={<NotFound />} />
        </Routes>
          </RolePreviewProvider>
      </BrowserRouter>
    </TooltipProvider>
    </ThemeLoader>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
