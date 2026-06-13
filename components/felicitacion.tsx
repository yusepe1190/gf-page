import { Cake, Music, Sparkles } from "lucide-react"

const messages = [
  {
    icon: Cake,
    title: "Es tu día",
    text: "Espero que lo pases tuani a tu manera: pasando con tu familia, comiendo rico y escuchando a tus chinos de BTS a todo volumen. Te lo mereces.",
  },
  {
    icon: Music,
    title: "Tu soundtrack",
    text: "Sé que cada canción tiene su momento contigo. Hoy que suenen las que más te gustan, porque este día va totalmente dedicado a ti.",
  },
  {
    icon: Sparkles,
    title: "Lo que vales",
    text: "Se que no tiene que ser un dia especial para decirtelo, pero creo que te lo mereces, te esfuerzas mucho. En serio.",
  },
]

export function Felicitacion() {
  return (
    <section id="felicitacion" className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <div className="mb-16 text-center">
          <p className="mb-3 font-sans text-sm uppercase tracking-[0.3em] text-accent">
            Para ti
          </p>
          <h2 className="text-balance font-heading text-4xl font-bold text-foreground md:text-5xl">
            Feliz cumpleaños, amor
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {messages.map((m) => (
            <article
              key={m.title}
              className="flex flex-col items-center gap-4 rounded-3xl border border-border bg-card p-8 text-center transition-transform hover:-translate-y-1"
            >
              <span className="flex size-14 items-center justify-center rounded-full bg-secondary text-primary">
                <m.icon className="size-6" />
              </span>
              <h3 className="font-heading text-xl font-bold text-foreground">
                {m.title}
              </h3>
              <p className="text-pretty leading-relaxed text-muted-foreground">
                {m.text}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
