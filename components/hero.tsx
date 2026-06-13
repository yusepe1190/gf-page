import Image from "next/image"
import { Heart } from "lucide-react"

export function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-20 text-center">
      <Image
        src="/images/bts-concert.png"
        alt=""
        aria-hidden="true"
        fill
        priority
        className="pointer-events-none object-cover opacity-35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background"
      />

      <div className="relative z-10 flex flex-col items-center gap-6">
        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-4 py-1.5 text-sm font-medium text-foreground/90 backdrop-blur">
          <Heart className="size-4 fill-primary text-primary" />
          14 de junio
        </span>

        <p className="font-sans text-lg uppercase tracking-[0.3em] text-accent">
          Feliz cumple
        </p>

        <h1 className="text-balance font-heading text-7xl font-bold leading-none text-foreground md:text-9xl">
          Mia
        </h1>

        <p className="max-w-md text-pretty text-lg leading-relaxed text-foreground/80">
          Otro mes más, y otra excusa perfecta para recordarte lo afortunado que
          soy de tenerte. Te armé esto con mucho cariño y ayuda de la ia, obvio, mucho morado.
          Borahae o como le digan tus chinos xd.
        </p>

        <a
          href="#felicitacion"
          className="mt-4 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-medium text-primary-foreground transition-transform hover:scale-105"
        >
          Empieza a leer
          <Heart className="size-4" />
        </a>
      </div>
    </section>
  )
}
