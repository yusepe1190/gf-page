import { Heart } from "lucide-react"

export function Cierre() {
  return (
    <footer className="bg-primary px-6 py-24 text-center text-primary-foreground">
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-6">
        <Heart className="size-10 fill-primary-foreground" />
        <h2 className="text-balance font-heading text-4xl font-bold leading-tight md:text-5xl">
          Feliz cumpleaños, Mia
        </h2>
        <p className="text-pretty text-lg leading-relaxed text-primary-foreground/85">
          Que este año esté lleno de buena música, planes contigo y, por qué no,
          un concierto algún día. Gracias por ser como eres. Te quiero.
        </p>
        <p className="mt-4 font-sans text-sm uppercase tracking-[0.3em] text-primary-foreground/70">
          Con cariño, tu novio
        </p>
      </div>
    </footer>
  )
}
