import { cleanup, render, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { EvidenciaUploader } from '@/components/checklist/EvidenciaUploader'
const mocks = vi.hoisted(() => ({ permitido: true, firmar: vi.fn() }))
vi.mock('@/hooks/usePermissions', () => ({ usePermissions: () => ({ isAdmin: () => false, hasAnyPermission: () => mocks.permitido }) }))
vi.mock('@/integrations/supabase/client', () => ({ supabase: { storage: { from: () => ({ createSignedUrls: mocks.firmar }) } } }))
vi.mock('@/components/checklist/HistorialFotosItem', () => ({ HistorialFotosItem: () => null }))
vi.mock('@/components/checklist/FotoLightbox', () => ({ FotoLightbox: () => null }))
beforeEach(() => {
 mocks.permitido=true
 mocks.firmar.mockReset().mockResolvedValue({ data: [{ signedUrl: 'https://example.test/photo.jpg' }] })
})
afterEach(cleanup)
const props = { controlId: 'control', itemId: 'item', fotos: [{ id: 'foto', item_id: 'item', storage_path: 'control/item/photo.jpg', created_at: '2026-12-21' }], onChange: vi.fn() }
it('el permiso personal permite solicitar la foto sin ser administrador', async () => {
 render(<EvidenciaUploader {...props} />)
 await waitFor(() => expect(mocks.firmar).toHaveBeenCalledWith(['control/item/photo.jpg'], 3600))
})
it('sin permiso personal ni administrador no solicita las fotos', () => {
 mocks.permitido=false
 render(<EvidenciaUploader {...props} />)
 expect(mocks.firmar).not.toHaveBeenCalled()
})
