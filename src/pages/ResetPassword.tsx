import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { supabase } from "@/integrations/supabase/client"
import { validatePassword } from "@/lib/passwordValidation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function ResetPassword() {
  const [status, setStatus] = useState<"checking" | "ready" | "invalid" | "done">("checking")
  const [password, setPassword] = useState("")
  const [confirmation, setConfirmation] = useState("")
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    let active = true
    const hash = new URLSearchParams(window.location.hash.slice(1))
    const query = new URLSearchParams(window.location.search)
    // The SDK consumes type=recovery and establishes the session before getUser resolves.
    const invalidLink = hash.has("error") || query.has("error")
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (active && !invalidLink && event === "PASSWORD_RECOVERY" && session) setStatus("ready")
    })
    if (invalidLink) {
      setStatus("invalid")
    } else {
      supabase.auth.getUser().then(({ data, error }) => {
        if (active) setStatus(!error && data.user ? "ready" : "invalid")
      }).catch(() => { if (active) setStatus("invalid") })
    }
    return () => { active = false; subscription.unsubscribe() }
  }, [])

  const save = async (event: React.FormEvent) => {
    event.preventDefault()
    if (status !== "ready" || saving) return
    const validation = validatePassword(password)
    if (!validation.isValid) { setError(validation.errors.join(". ")); return }
    if (password !== confirmation) { setError("Las contraseñas no coinciden."); return }
    setSaving(true)
    setError("")
    try {
      const { data: { user }, error: sessionError } = await supabase.auth.getUser()
      if (sessionError || !user) { setStatus("invalid"); return }
      const { error: updateError } = await supabase.auth.updateUser({ password })
      if (updateError) { setError("No pudimos guardar la contraseña. Probá con otra clave o solicitá un nuevo enlace."); return }
      setPassword("")
      setConfirmation("")
      window.history.replaceState(null, "", window.location.pathname)
      setStatus("done")
    } catch {
      setError("No pudimos conectar. Intentá nuevamente.")
    } finally { setSaving(false) }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Restablecer contraseña</CardTitle>
          <CardDescription>Sistema Soto · Acceso a tu cuenta</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {status === "checking" && <p role="status">Verificando el enlace...</p>}
          {status === "invalid" && <>
            <p role="alert">El enlace venció o no es válido. Solicitá un nuevo correo de recuperación.</p>
            <Button asChild className="w-full"><Link to="/auth?recuperar=1">Solicitar nuevo enlace</Link></Button>
          </>}
          {status === "ready" && <form onSubmit={save} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="recovery-password">Nueva contraseña</Label>
              <Input id="recovery-password" type="password" autoComplete="new-password" value={password} onChange={e => setPassword(e.target.value)} required disabled={saving} />
              <p className="text-sm text-muted-foreground">Mínimo 8 caracteres, una mayúscula, una minúscula y un número. Evitá claves comunes.</p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="recovery-confirmation">Confirmar nueva contraseña</Label>
              <Input id="recovery-confirmation" type="password" autoComplete="new-password" value={confirmation} onChange={e => setConfirmation(e.target.value)} required disabled={saving} />
            </div>
            {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
            <Button type="submit" className="w-full" disabled={saving}>{saving ? "Guardando..." : "Guardar nueva contraseña"}</Button>
          </form>}
          {status === "done" && <>
            <p role="status">Tu contraseña se actualizó correctamente.</p>
            <Button asChild className="w-full"><Link to="/auth">Continuar</Link></Button>
          </>}
        </CardContent>
      </Card>
    </div>
  )
}