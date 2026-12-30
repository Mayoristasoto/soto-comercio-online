import { describe, expect, it } from 'vitest'
import { rutasOperativasPersonales, rutaOperativaPermitida, puedeAbrirRuta } from '@/lib/accesosBase'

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
  it('un encargado abre lo que RRHH activó y sus permisos personales, nada más', () => {
    const accesos = [
      { url: '/operaciones/tareas', activo: true },
      { url: '/operaciones/fichero#cambios', activo: true },
      { url: '/rrhh/vacaciones', activo: false },
    ]
    const abre = (path: string, personales: string[] = []) => puedeAbrirRuta('gerente_sucursal', path, { accesos, personales })
    expect(abre('/operaciones/tareas')).toBe(true)
    expect(abre('/tareas')).toBe(true)
    expect(abre('/encargado/insumos')).toBe(true)
    expect(abre('/rrhh/vacaciones')).toBe(false)
    expect(abre('/rrhh/recorrido')).toBe(false)
    expect(abre('/rrhh/recorrido/id', ['/rrhh/recorrido'])).toBe(true)
    expect(abre('/admin/configuracion', ['/rrhh/recorrido'])).toBe(false)
  })
  it('el empleado queda limitado a lo suyo y RRHH abre todo', () => {
    const sin = { accesos: [], personales: [] }
    expect(puedeAbrirRuta('empleado', '/vacaciones', sin)).toBe(true)
    expect(puedeAbrirRuta('empleado', '/rrhh/recorrido', sin)).toBe(false)
    expect(puedeAbrirRuta('admin_rrhh', '/rrhh/recorrido', sin)).toBe(true)
  })
})
