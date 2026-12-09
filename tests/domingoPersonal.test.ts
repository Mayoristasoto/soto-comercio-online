import { describe, expect, it } from "vitest"
import {
  CONFIG_DOMINGO_DEFECTO, domingosAnteriores, estadoPlazo, franjasDelDomingo, franjasValidas,
  fechaHoraArg, limiteConfirmacion, limiteEnTexto, proximoDomingo, rachaDomingos, senalDomingo,
} from "../src/lib/domingoPersonal"

const DOM = "2026-12-13" // domingo
const base = { fecha: DOM, umbral: 3, ventana: 6, ausente: false, tieneMotivo: false }

describe("domingos seguidos", () => {
  it("lista los domingos anteriores del más reciente al más viejo", () => {
    expect(domingosAnteriores(DOM, 3)).toEqual(["2026-12-06", "2026-11-29", "2026-11-22"])
  })
  it("cuenta la racha y la corta en el primer domingo sin fichar", () => {
    expect(rachaDomingos(["2026-12-06", "2026-11-29", "2026-11-22"], DOM)).toBe(3)
    expect(rachaDomingos(["2026-12-06", "2026-11-22"], DOM)).toBe(1)
    expect(rachaDomingos(["2026-11-29"], DOM)).toBe(0)
  })
  it("avisa descanso si se convoca a quien viene fichando los últimos tres domingos", () => {
    const trabajados = ["2026-12-06", "2026-11-29", "2026-11-22"]
    expect(senalDomingo({ ...base, trabajados, convocado: true })).toBe("descanso")
    expect(senalDomingo({ ...base, trabajados: trabajados.slice(0, 2), convocado: true })).toBe("ok")
    expect(senalDomingo({ ...base, trabajados, convocado: false })).toBe("ok")
  })
  it("pide motivo si alguien que venía los domingos lleva tres sin ser convocado", () => {
    const trabajados = ["2026-11-15"]
    expect(senalDomingo({ ...base, trabajados, convocado: false })).toBe("falta_motivo")
    expect(senalDomingo({ ...base, trabajados, convocado: false, tieneMotivo: true })).toBe("ok")
    expect(senalDomingo({ ...base, trabajados, convocado: false, ausente: true })).toBe("ok")
    expect(senalDomingo({ ...base, trabajados: [], convocado: false })).toBe("ok")
    expect(senalDomingo({ ...base, trabajados: ["2026-11-29"], convocado: false })).toBe("ok")
  })
  it("no pide motivo si estuvo convocada hace poco aunque no haya fichado", () => {
    expect(senalDomingo({ ...base, trabajados: ["2026-11-15"], convocadosAntes: ["2026-12-06"], convocado: false })).toBe("ok")
  })
})

describe("plazo y horarios", () => {
  it("el límite cae el día configurado de esa semana, en hora argentina", () => {
    expect(limiteConfirmacion(DOM, 4, "18:00").toISOString()).toBe("2026-12-10T21:00:00.000Z")
    expect(limiteConfirmacion(DOM, 6, "12:00:00").toISOString()).toBe("2026-12-12T15:00:00.000Z")
  })
  it("muestra el límite en hora argentina sin importar la zona del navegador", () => {
    const l = limiteConfirmacion(DOM, 4, "18:00")
    expect(fechaHoraArg(l)).toBe("10/12 18:00")
    expect(limiteEnTexto(l)).toBe("jueves 10/12 a las 18:00")
  })
  it("marca en plazo, vence hoy, vencido y confirmado", () => {
    const cfg = { dia_limite: 4, hora_limite: "18:00" }
    expect(estadoPlazo(DOM, cfg, new Date("2026-12-09T15:00:00Z"), false)).toBe("en_plazo")
    expect(estadoPlazo(DOM, cfg, new Date("2026-12-10T15:00:00Z"), false)).toBe("vence_hoy")
    expect(estadoPlazo(DOM, cfg, new Date("2026-12-10T21:01:00Z"), false)).toBe("vencido")
    expect(estadoPlazo(DOM, cfg, new Date("2026-12-11T15:00:00Z"), true)).toBe("confirmado")
  })
  it("usa los horarios propios del domingo, si no los generales, y nada si está cerrado", () => {
    const cfg = CONFIG_DOMINGO_DEFECTO
    expect(franjasDelDomingo(cfg, null)).toEqual({ abre: true, franjas: [{ desde: "08:00", hasta: "13:00" }] })
    expect(franjasDelDomingo(cfg, { fecha: DOM, abre: true, horarios: [{ desde: "09:00:00", hasta: "14:00:00" }], nota: null }).franjas)
      .toEqual([{ desde: "09:00", hasta: "14:00" }])
    expect(franjasDelDomingo(cfg, { fecha: DOM, abre: true, horarios: [], nota: null }).franjas).toEqual(cfg.horarios)
    expect(franjasDelDomingo(cfg, { fecha: DOM, abre: false, horarios: null, nota: null })).toEqual({ abre: false, franjas: [] })
  })
  it("rechaza franjas vacías o con salida antes de la entrada", () => {
    expect(franjasValidas([])).toBe(false)
    expect(franjasValidas([{ desde: "13:00", hasta: "08:00" }])).toBe(false)
    expect(franjasValidas([{ desde: "08:00", hasta: "13:00" }])).toBe(true)
  })
  it("encuentra el próximo domingo", () => {
    expect(proximoDomingo("2026-12-09")).toBe(DOM)
    expect(proximoDomingo(DOM)).toBe(DOM)
  })
})
