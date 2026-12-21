import { describe, expect, it } from 'vitest'
import { rutasOperativasPersonales } from '@/lib/accesosBase'

describe('accesos operativos por persona', () => {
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