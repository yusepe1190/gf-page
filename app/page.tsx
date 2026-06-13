import { Hero } from "@/components/hero"
import { Felicitacion } from "@/components/felicitacion"
import { MeHacesFeliz } from "@/components/me-haces-feliz"
import { Recuerdos } from "@/components/recuerdos"
import { Cierre } from "@/components/cierre"

export default function Page() {
  return (
    <main className="bg-background text-foreground">
      <Hero />
      <Felicitacion />
      <MeHacesFeliz />
      <Recuerdos />
      <Cierre />
    </main>
  )
}
