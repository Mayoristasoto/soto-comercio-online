import { describe, expect, it } from 'vitest'
import { rutasOperativasPersonales, rutaOperativaPermitida } from '@/lib/accesosBase'

describe('accesos operativos por persona', () => {
  it('permite pantalla y detalle con el permiso recién cargado, sin abrir otros destinos', () => {
    const destinos = rutasOperativasPersonales([
      { modulo: 'checklist', permiso: 'operar_todas', habilitado: true },
      { modulo: 'recorrido', permiso: 'operar_todas', habilitado: true },
    ])
    expect(rutaOperativaPermitida('/rrhh/checklist', destinos)).toBe(true)
    expect(rutaOperativaPermitida('/rrhh/checklist/control-id', destinos)).toBe(true)
    expect(rutaOperativaPermitida('/rrhh/recorrido/recorrido-id', destinos)).toBe(true)
    expect(rutaOperativaPermitida('/rrhh/checklist-otra', destinos)).toBe(false)
    expect(rutaOperativaPermitida('/admin/configuracion', destinos)).toBe(false)
    expect(rutaOperativaPermitida('/rrhh/checklist', [])).toBe(false)
  })
  it('habilita exclusivamente Checklist y Recorrido solicitados', () => {
    expect(rutasOperativasPersonales([
      { modulo: 'checklist', permiso: 'operar', habilitado: true },
      { modulo: 'recorrido', permiso: 'operar_todas', habilitado: true },
      { modulo: 'sistema', permiso: 'operar_todas', habilitado: true },
    ])).toEqual(['/rrhh/checklist', '/rrhh/recorrido'])
  })
  it('no habilita permisos desactivados o de otra acción', () => {
    expect(rutasOperativasPersonales([
      { modulo: 'checklist', permiso: 'operar', habilitado: false },
      { modulo: 'recorrido', permiso: 'view', habilitado: true },
    ])).toEqual([])
  })
  it('sin permisos no agrega destinos y no duplica rutas', () => {
    expect(rutasOperativasPersonales([])).toEqual([])
    expect(rutasOperativasPersonales([
      { modulo: 'checklist', permiso: 'operar', habilitado: true },
      { modulo: 'checklist', permiso: 'operar_todas', habilitado: true },
    ])).toEqual(['/rrhh/checklist'])
  })
})