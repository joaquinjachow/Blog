import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="flex flex-col gap-6">
            <Badge
              variant="secondary"
              className="w-fit bg-secondary text-secondary-foreground px-4 py-1.5 text-xs font-semibold uppercase tracking-widest"
            >
              Articulo Destacado
            </Badge>
            <h1 className="text-balance text-4xl font-bold leading-tight tracking-tight text-foreground font-serif md:text-5xl lg:text-6xl">
              El arte de crear experiencias digitales memorables
            </h1>
            <p className="max-w-lg text-pretty leading-relaxed text-muted-foreground">
              Exploramos las intersecciones entre el diseno, la tecnologia y la creatividad.
              Un espacio donde las ideas cobran vida y la innovacion se encuentra con la estetica.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="#articles"
                className="group inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all hover:opacity-90"
              >
                Explorar articulos
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#newsletter"
                className="inline-flex items-center gap-2 rounded-lg border border-border px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
              >
                Suscribirme
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src="/images/blog-hero.jpg"
                alt="Editorial hero image with abstract design"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-primary/10" />
            </div>
            <div className="absolute -bottom-4 -left-4 rounded-xl border border-border bg-card p-4 shadow-lg">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                  <span className="text-sm font-bold text-primary">12</span>
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground">Nuevos articulos</p>
                  <p className="text-sm font-bold text-foreground">Esta semana</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
