import Image from "next/image"

export function MeHacesFeliz() {
  const razones = [
    "Me contagias tu emoción cuando hablas de lo que te gusta, aunque no entienda ni la mitad.",
    "Contigo hasta los planes más aburridos terminan siendo divertidos.",
    "Me conoces tan bien que sabes qué decir cuando ando mal.",
    "Haces que las cosas normales del día a día valgan la pena.",
  ]

  return (
    <section className="bg-secondary/30 px-6 py-24">
      <div className="mx-auto grid max-w-5xl items-center gap-12 md:grid-cols-2">
        <div className="overflow-hidden rounded-3xl border border-border">
          <Image
            src="/images/bts1.jpg"
            alt="Un lightstick morado iluminado en la oscuridad"
            width={700}
            height={700}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="flex flex-col gap-6">
          <p className="font-sans text-sm uppercase tracking-[0.3em] text-accent">
            Lo feliz que me haces
          </p>
          <h2 className="text-balance font-heading text-4xl font-bold text-foreground md:text-5xl">
            Contigo todo es más fácil
          </h2>
          <p className="text-pretty leading-relaxed text-muted-foreground">
            Aunque sea a distancia, la verdad es que me has caído bien, sos buena onda y cariñosa,
            espero que podamos disfrutar juntos mas de lo nuestro, te quiero mucho mi niña 
          </p>

          <ul className="flex flex-col gap-4">
            {razones.map((r) => (
              <li key={r} className="flex items-start gap-3">
                <span className="mt-2 size-2 shrink-0 rounded-full bg-primary" />
                <span className="text-pretty leading-relaxed text-foreground/85">
                  {r}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
