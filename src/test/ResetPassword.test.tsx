import { beforeEach, afterEach, describe, expect, it, vi } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { MemoryRouter } from "react-router-dom"
import ResetPassword from "@/pages/ResetPassword"

const auth = vi.hoisted(() => ({
  getUser: vi.fn(), updateUser: vi.fn(), onAuthStateChange: vi.fn(),
}))
vi.mock("@/integrations/supabase/client", () => ({ supabase: { auth } }))

beforeEach(() => {
  vi.resetAllMocks()
  window.history.replaceState(null, "", "/reset-password")
  auth.getUser.mockResolvedValue({ data: { user: { id: "test-user" } }, error: null })
  auth.updateUser.mockResolvedValue({ error: null })
  auth.onAuthStateChange.mockReturnValue({ data: { subscription: { unsubscribe: vi.fn() } } })
})
afterEach(cleanup)

async function openForm() {
  render(<MemoryRouter><ResetPassword /></MemoryRouter>)
  await screen.findByLabelText("Nueva contraseña")
}
function submit(password: string, confirmation = password) {
  fireEvent.change(screen.getByLabelText("Nueva contraseña"), { target: { value: password } })
  fireEvent.change(screen.getByLabelText("Confirmar nueva contraseña"), { target: { value: confirmation } })
  fireEvent.click(screen.getByRole("button", { name: "Guardar nueva contraseña" }))
}

describe("recuperación de contraseña", () => {
  it.each(["Aa7", "sotoclave9", "SOTOCLAVE9", "SotoClave"])("rechaza una clave que no cumple la política: %s", async password => {
    await openForm()
    submit(password)
    await screen.findByRole("alert")
    expect(auth.updateUser).not.toHaveBeenCalled()
  })
  it("rechaza confirmaciones diferentes", async () => {
    await openForm()
    submit("SotoClave9", "OtraClave9")
    expect(await screen.findByRole("alert")).toHaveTextContent("Las contraseñas no coinciden")
    expect(auth.updateUser).not.toHaveBeenCalled()
  })
  it("actualiza una clave válida sin pedir la anterior", async () => {
    await openForm()
    submit("SotoClave9")
    await screen.findByText("Tu contraseña se actualizó correctamente.")
    expect(auth.updateUser).toHaveBeenCalledExactlyOnceWith({ password: "SotoClave9" })
  })
  it("no permite cambiar la clave sin sesión válida", async () => {
    auth.getUser.mockResolvedValue({ data: { user: null }, error: new Error("expired") })
    render(<MemoryRouter><ResetPassword /></MemoryRouter>)
    expect(await screen.findByRole("alert")).toHaveTextContent("El enlace venció")
    expect(auth.updateUser).not.toHaveBeenCalled()
  })
  it("rechaza el enlace vencido aunque haya una sesión anterior", async () => {
    window.history.replaceState(null, "", "/reset-password#error=access_denied&error_code=otp_expired")
    render(<MemoryRouter><ResetPassword /></MemoryRouter>)
    expect(await screen.findByRole("alert")).toHaveTextContent("El enlace venció")
    expect(auth.getUser).not.toHaveBeenCalled()
  })
  it("revalida la sesión antes de guardar", async () => {
    await openForm()
    auth.getUser.mockResolvedValue({ data: { user: null }, error: new Error("expired") })
    submit("SotoClave9")
    await screen.findByRole("alert")
    expect(auth.updateUser).not.toHaveBeenCalled()
  })
  it("no informa éxito si el guardado falla", async () => {
    auth.updateUser.mockResolvedValue({ error: new Error("rejected") })
    await openForm()
    submit("SotoClave9")
    expect(await screen.findByRole("alert")).toHaveTextContent("No pudimos guardar")
    expect(screen.queryByText("Tu contraseña se actualizó correctamente.")).not.toBeInTheDocument()
  })
})