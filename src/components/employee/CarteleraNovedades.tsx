import { useEffect, useState } from "react"
import { useQuery } from "@tanstack/react-query"
import { supabase } from "@/integrations/supabase/client"
import { ChevronLeft, ChevronRight, Megaphone, ExternalLink } from "lucide-react"
import { ESTILOS_CARTELERA, NovedadCartelera } from "@/lib/cartelera"
import { cn } from "@/lib/utils"

export function CarteleraNovedades() {
  const { data: novedades = [] } = useQuery({
    queryKey: ["cartelera-vigente"],
    queryFn: async () => {
      const { data, error } = await (supabase as any)
        .from("cartelera_novedades")
        .select("*")
        .eq("activa", true)
        .order("orden", { ascending: true })
        .order("created_at", { ascending: false })
      if (error) throw error
      const hoy = new Date().toLocaleDateString("sv-SE", { timeZone: "America/Argentina/Buenos_Aires" })
      return (data as NovedadCartelera[]).filter((n) => n.fecha_desde <= hoy && (!n.fecha_hasta || n.fecha_hasta >= hoy))
    },
  })
  const [i, setI] = useState(0)
  const total = novedades.length

  useEffect(() => {
    if (total < 2) return
    const t = setInterval(() => setI((x) => (x + 1) % total), 8000)
    return () => clearInterval(t)
  }, [total])

  if (!total) return null
  const n = novedades[Math.min(i, total - 1)]
  const estilo = ESTILOS_CARTELERA[n.estilo] ?? ESTILOS_CARTELERA.primario

  return (
    <section aria-label="Cartelera de novedades" className={cn("relative rounded-xl p-5 sm:p-6 shadow-md min-h-[140px]", estilo.clase)}>
      <div className="flex items-center gap-2 text-xs uppercase tracking-wide opacity-80 mb-2">
        <Megaphone className="h-4 w-4" /> Novedades {total > 1 && `· ${i + 1} de ${total}`}
      </div>
      <h2 className="text-xl sm:text-2xl font-bold pr-16">{n.titulo}</h2>
      {n.mensaje && <p className="mt-2 whitespace-pre-line text-sm sm:text-base opacity-95">{n.mensaje}</p>}
      {n.enlace_url && (
        <a href={n.enlace_url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 mt-3 text-sm font-semibold underline underline-offset-4">
          {n.enlace_texto || "Ver más"} <ExternalLink className="h-3.5 w-3.5" />
        </a>
      )}
      {total > 1 && (
        <>
          <div className="absolute top-4 right-4 flex gap-1">
            <button aria-label="Anterior" onClick={() => setI((i - 1 + total) % total)} className="rounded-full p-1 bg-black/15 hover:bg-black/25"><ChevronLeft className="h-4 w-4" /></button>
            <button aria-label="Siguiente" onClick={() => setI((i + 1) % total)} className="rounded-full p-1 bg-black/15 hover:bg-black/25"><ChevronRight className="h-4 w-4" /></button>
          </div>
          <div className="flex gap-1.5 mt-4">
            {novedades.map((x, k) => (
              <button key={x.id} aria-label={`Novedad ${k + 1}`} onClick={() => setI(k)} className={cn("h-1.5 rounded-full transition-all bg-current", k === i ? "w-6 opacity-90" : "w-2 opacity-40")} />
            ))}
          </div>
        </>
      )}
    </section>
  )
}
