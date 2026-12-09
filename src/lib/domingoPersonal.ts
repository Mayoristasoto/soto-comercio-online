// Reglas puras de la confirmación del personal del domingo.
// Las usan el panel del encargado y la configuración de RRHH para que plazos,
// horarios habilitados e indicadores de domingos seguidos coincidan.

export type Franja = { desde: string; hasta: string }
export type DomingoConfig = {
  dia_limite: number // 1 = lunes … 6 = sábado de la semana de ese domingo
  hora_limite: string
  horarios: Franja[]
  umbral_seguidos: number
  domingos_historial: number
  /** Sucursales que no abren los domingos: su personal queda disponible para todas las demás. */
  sucursales_sin_domingo?: string[]
}
export type DomingoFecha = { fecha: string; abre: boolean; horarios: Franja[] | null; nota: string | null }
export type EstadoPlazo = "confirmado" | "en_plazo" | "vence_hoy" | "vencido"
export type Senal = "descanso" | "falta_motivo" | "ok"

export const CONFIG_DOMINGO_DEFECTO: DomingoConfig = {
  dia_limite: 4, hora_limite: "18:00", horarios: [{ desde: "08:00", hasta: "13:00" }], umbral_seguidos: 3, domingos_historial: 6,
}
export const DIAS_LIMITE = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"]
export const MOTIVOS_NO_CONVOCADO = [
  "Necesita descanso", "Pidió no venir", "No hace falta más gente", "Rotación del equipo", "No trabaja los domingos", "Otro",
]

const hhmm = (h: string) => (h || "").slice(0, 5)

export function sumarDias(fecha: string, n: number): string {
  const d = new Date(`${fecha}T00:00:00Z`)
  d.setUTCDate(d.getUTCDate() + n)
  return d.toISOString().slice(0, 10)
}

export const esDomingo = (fecha: string) => new Date(`${fecha}T00:00:00Z`).getUTCDay() === 0

/** Fecha de hoy en Argentina (UTC-3). */
export const hoyArgentina = (ahora: Date) => new Date(ahora.getTime() - 3 * 3600_000).toISOString().slice(0, 10)

/** Próximo domingo desde una fecha (si ya es domingo, ese mismo). */
export function proximoDomingo(fecha: string): string {
  const dow = new Date(`${fecha}T00:00:00Z`).getUTCDay()
  return sumarDias(fecha, dow === 0 ? 0 : 7 - dow)
}

/** Los n domingos anteriores a la fecha, del más reciente al más viejo. */
export function domingosAnteriores(fecha: string, n: number): string[] {
  return Array.from({ length: n }, (_, i) => sumarDias(fecha, -7 * (i + 1)))
}

/** Cuántos domingos seguidos fichó justo antes de la fecha. */
export function rachaDomingos(trabajados: string[], fecha: string, tope = 26): number {
  const set = new Set(trabajados)
  let n = 0
  while (n < tope && set.has(sumarDias(fecha, -7 * (n + 1)))) n++
  return n
}

/** Cuántos domingos seguidos lleva sin venir, mirando hasta `ventana` domingos. */
export function domingosSinVenir(trabajados: string[], fecha: string, ventana: number): number {
  const set = new Set(trabajados)
  let n = 0
  while (n < ventana && !set.has(sumarDias(fecha, -7 * (n + 1)))) n++
  return n
}

/** Horarios que el encargado puede usar ese domingo: los propios de la fecha o los generales. */
export function franjasDelDomingo(cfg: DomingoConfig, f?: DomingoFecha | null): { abre: boolean; franjas: Franja[] } {
  if (f && !f.abre) return { abre: false, franjas: [] }
  const propias = f?.horarios && f.horarios.length > 0 ? f.horarios : cfg.horarios
  return { abre: true, franjas: propias.map((x) => ({ desde: hhmm(x.desde), hasta: hhmm(x.hasta) })) }
}

export const franjasValidas = (fr: Franja[]) => fr.length > 0 && fr.every((x) => /^\d{2}:\d{2}$/.test(hhmm(x.desde)) && /^\d{2}:\d{2}$/.test(hhmm(x.hasta)) && hhmm(x.hasta) > hhmm(x.desde))

/** Momento límite (hora argentina) para confirmar el personal de ese domingo. */
export function limiteConfirmacion(domingo: string, diaLimite: number, horaLimite: string): Date {
  const dia = sumarDias(domingo, -(7 - diaLimite))
  return new Date(`${dia}T${hhmm(horaLimite)}:00-03:00`)
}

export function estadoPlazo(domingo: string, cfg: Pick<DomingoConfig, "dia_limite" | "hora_limite">, ahora: Date, confirmado: boolean): EstadoPlazo {
  if (confirmado) return "confirmado"
  const limite = limiteConfirmacion(domingo, cfg.dia_limite, cfg.hora_limite)
  if (ahora.getTime() > limite.getTime()) return "vencido"
  return hoyArgentina(ahora) === hoyArgentina(limite) ? "vence_hoy" : "en_plazo"
}

/**
 * Indicador por persona:
 * - "descanso": está convocada y ya viene fichando `umbral` domingos seguidos o más.
 * - "falta_motivo": trabajó algún domingo del historial, lleva `umbral` o más sin venir,
 *   no se la convoca, no está de vacaciones/licencia y nadie anotó el motivo.
 */
export function senalDomingo(p: {
  trabajados: string[]; fecha: string; umbral: number; ventana: number
  convocado: boolean; ausente: boolean; tieneMotivo: boolean
  /** Domingos anteriores en los que fue convocada, haya fichado o no. */
  convocadosAntes?: string[]
}): Senal {
  if (p.convocado) return rachaDomingos(p.trabajados, p.fecha) >= p.umbral ? "descanso" : "ok"
  if (p.ausente || p.tieneMotivo) return "ok"
  const ventana = Math.max(p.ventana, p.umbral)
  const anteriores = new Set(domingosAnteriores(p.fecha, ventana))
  // Cuenta como "tenida en cuenta" si fichó o si estaba convocada ese domingo.
  const considerados = [...p.trabajados, ...(p.convocadosAntes || [])]
  const vinoAlguna = considerados.some((d) => anteriores.has(d))
  return vinoAlguna && domingosSinVenir(considerados, p.fecha, ventana) >= p.umbral ? "falta_motivo" : "ok"
}

const ZONA = "America/Argentina/Buenos_Aires"
/** Hora argentina de un instante, sin depender de la zona del navegador: "10/12 18:00". */
export function fechaHoraArg(d: Date | string): string {
  const p = Object.fromEntries(new Intl.DateTimeFormat("es-AR", { timeZone: ZONA, day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
    .formatToParts(new Date(d)).map((x) => [x.type, x.value]))
  return `${p.day}/${p.month} ${p.hour}:${p.minute}`
}
/** "jueves 10/12 a las 18:00" en hora argentina. */
export function limiteEnTexto(d: Date): string {
  const dia = new Intl.DateTimeFormat("es-AR", { timeZone: ZONA, weekday: "long" }).format(d)
  const [f, h] = fechaHoraArg(d).split(" ")
  return `${dia} ${f} a las ${h}`
}
