import { cleanup, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, expect, it, vi } from 'vitest'
import RecorridoSalon from '@/pages/RecorridoSalon'

const mocks = vi.hoisted(() => ({ admin: false }))
const filas: Record<string, unknown[]> = {
  sucursales: [{ id: 's1', nombre: 'José Martí' }],
  recorridos: [{ id: 'r1', sucursal_id: 's1', titulo: 'Recorrido mañana', estado: 'en_curso', fecha_hora: '2026-12-30T12:00:00Z' }],
}
vi.mock('@/integrations/supabase/client', () => ({
  supabase: {
    auth: { getUser: async () => ({ data: { user: { id: 'u1' } } }) },
    rpc: async () => ({ data: mocks.admin }),
    from: (tabla: string) => {
      const q: any = { then: (ok: any) => Promise.resolve({ data: filas[tabla] ?? [], error: null }).then(ok) }
      for (const m of ['select', 'eq', 'order', 'limit']) q[m] = () => q
      return q
    },
  },
}))
vi.mock('@/pages/GondolasEditV2', () => ({ default: () => null }))
vi.mock('@/components/recorrido/EspaciosEditor', () => ({ EspaciosEditor: () => null }))
vi.mock('@/components/recorrido/HallazgosAbiertos', () => ({ HallazgosAbiertos: () => null }))
vi.mock('@/components/recorrido/ReportesRapidosLista', () => ({ ReportesRapidosLista: () => null }))
afterEach(cleanup)

const abrir = () => render(<MemoryRouter><RecorridoSalon /></MemoryRouter>)

it('quien solo opera recorridos puede crear, pero no eliminar ni configurar', async () => {
  mocks.admin = false
  abrir()
  await screen.findByText('Recorrido mañana')
  expect(screen.getByRole('button', { name: 'Nuevo recorrido' })).toBeInTheDocument()
  expect(screen.queryByRole('button', { name: 'Eliminar recorrido' })).toBeNull()
  for (const name of ['Góndolas', 'Criterios', 'Editor de layout']) expect(screen.queryByRole('tab', { name })).toBeNull()
})

it('RRHH conserva la eliminación y la configuración', async () => {
  mocks.admin = true
  abrir()
  expect(await screen.findByRole('button', { name: 'Eliminar recorrido' })).toBeInTheDocument()
  for (const name of ['Góndolas', 'Criterios', 'Editor de layout']) expect(screen.getByRole('tab', { name })).toBeInTheDocument()
})
