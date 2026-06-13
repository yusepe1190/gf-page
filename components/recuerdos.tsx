import { Quote } from "lucide-react"

const recuerdos = [
  {
    fecha: "Cuando te conocí",
    text: "Me acuerdo que en algún momento salió el tema de BTS y ya no paraste de hablar. Ahí supe que esto iba a ser bueno. Ahi deje esa oracion por la ia, me dio risa JJAJAAJAJA",
  },
  {
    fecha: "Nuestras maratones",
    text: "Ahora que tenes pc, tenemos que ver unas pelis, ahi compre amazon prime lol, los podemos ver en discord jeje",
  },
  {
    fecha: "Los días normales",
    text: "No necesitamos hacer mucho. Un reel racista, mensajes bonitos y ya me alegras el día.",
  },
  {
    fecha: "Hoy",
    text: "Y aquí estamos, un mes más. Gracias por dejarme estar a tu lado para todo esto.",
  },
]

export function Recuerdos() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-3xl">
        <div className="mb-16 text-center">
          <p className="mb-3 font-sans text-sm uppercase tracking-[0.3em] text-accent">
            Nuestros momentos
          </p>
          <h2 className="text-balance font-heading text-4xl font-bold text-foreground md:text-5xl">
            Un poquito de nosotros
          </h2>
        </div>

        <ol className="relative flex flex-col gap-10 border-l border-border pl-8">
          {recuerdos.map((r) => (
            <li key={r.fecha} className="relative">
              <span className="absolute -left-[2.55rem] top-1 flex size-5 items-center justify-center rounded-full border-2 border-primary bg-background">
                <span className="size-2 rounded-full bg-primary" />
              </span>
              <h3 className="mb-2 font-heading text-xl font-bold text-foreground">
                {r.fecha}
              </h3>
              <p className="text-pretty leading-relaxed text-muted-foreground">
                {r.text}
              </p>
            </li>
          ))}
        </ol>

        <figure className="mt-20 rounded-3xl border border-border bg-card p-10 text-center">
          <Quote className="mx-auto mb-4 size-8 text-primary" />
          <blockquote className="text-balance font-heading text-2xl font-medium leading-relaxed text-foreground md:text-3xl">
            Si la vida es un concierto, me alegra estar en tu sección viéndote
            disfrutar de los chinitos cochinos. Eres mi persona favorita.
          </blockquote>
          <figcaption className="mt-6 font-sans text-sm uppercase tracking-[0.2em] text-muted-foreground">
            Borahae, para ti
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
