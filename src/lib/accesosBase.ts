// Juego base de accesos por rol, definido por path de `app_pages`.
// Admin RRHH siempre tiene todo, por eso no se enumera.

const EMPLEADO = [
  "/dashboard",
  "/autogestion",
  "#asistencia",
  "/operaciones/fichero",
  "/operaciones/fichero#misfichadas",
  "/operaciones/fichero#estado-animo",
  "#vacaciones-licencias",
  "/vacaciones",
  "/solicitudes",
  "#operaciones",
  "/tareas",
  "/instructivo/delegacion-tareas",
  "/reporte-rapido",
  "#personal",
  "/evaluaciones",
]

const LIDER = [
  ...EMPLEADO,
  "/operaciones/fichero#estadisticas",
  "/operaciones/novedades-alertas",
  "/rrhh/grupos-empleados",
]

const GERENTE = [
  ...LIDER,
  "/operaciones/fichero#incidencias",
  "/operaciones/fichero#horarios",
  "/rrhh/indice-ausentismo",
  "/rrhh/informe-asistencia-gerencial",
  "/operaciones/confirmacion-staff",
  "/rrhh/checklist",
  "/rrhh/recorrido",
  "/rrhh/encuestas",
  "/anotaciones3",
  "/tablero-proyectos",
  "#reconocimiento",
  "/desafios",
  "/premios",
  "/ranking",
  "/insignias",
  "#comercial",
  "/gondolas",
  "/gondolas-edit",
  "/comercio",
]

export const ACCESOS_BASE: Record<string, string[] | "todo"> = {
  empleado: EMPLEADO,
  lider_grupo: LIDER,
  gerente_sucursal: GERENTE,
  admin_rrhh: "todo",
}

export function rolTieneAccesoBase(rol: string, path: string): boolean {
  const base = ACCESOS_BASE[rol]
  if (!base) return false
  if (base === "todo") return true
  return base.includes(path)
}

// Solo estos permisos operativos agregan destinos; nunca habilitan RRHH completo.
export function rutasOperativasPersonales(permisos: { modulo: string; permiso: string; habilitado: boolean }[]): string[] {
  const rutas: Record<string, string> = { checklist: '/rrhh/checklist', recorrido: '/rrhh/recorrido' }
  return [...new Set(permisos
    .filter(p => p.habilitado && ['operar', 'operar_todas'].includes(p.permiso) && rutas[p.modulo])
    .map(p => rutas[p.modulo]))]
}

export function rutaOperativaPermitida(path: string, destinos: string[]): boolean {
  return destinos.some(route => path === route || path.startsWith(route + '/'))
}

// Pantallas que cada rol restringido puede abrir. El layout las usa para bloquear y las
// pantallas para no ofrecer un botón que devolvería al inicio.
const RUTAS_EMPLEADO = [
  '/mi-dashboard', '/reconoce/premios', '/rrhh/vacaciones', '/vacaciones', '/rrhh/solicitudes', '/solicitudes',
  '/operaciones/tareas', '/tareas', '/operaciones/fichero', '/fichero', '/reconoce', '/ranking', '/desafios',
  '/insignias', '/premios',
]
const RUTAS_ENCARGADO = ['/panel-encargado', '/encargado', '/mi-dashboard', '/solicitudes', '/rrhh/solicitudes', '/mis-recibos']
const REDIRECCIONES: Record<string, string> = { '/tareas': '/operaciones/tareas' }

export function puedeAbrirRuta(
  rol: string,
  path: string,
  opciones: { accesos: { url: string; activo: boolean }[]; personales: string[] },
): boolean {
  const limpio = path.split(/[?#]/)[0]
  if (rutaOperativaPermitida(limpio, opciones.personales)) return true
  if (rol === 'empleado') return RUTAS_EMPLEADO.some(r => limpio.startsWith(r))
  if (rol === 'gerente_sucursal') {
    const activos = opciones.accesos.filter(a => a.activo).map(a => a.url.split(/[?#]/)[0])
    return rutaOperativaPermitida(REDIRECCIONES[limpio] ?? limpio, [...RUTAS_ENCARGADO, ...activos])
  }
  return true
}
