import {
  Palette,
  Camera,
  Code,
  Lightbulb,
  BookOpen,
  Sparkles,
} from "lucide-react"

const categories = [
  {
    name: "Diseno",
    description: "Tendencias, principios y herramientas de diseno",
    icon: Palette,
    count: 24,
  },
  {
    name: "Fotografia",
    description: "Tecnicas, inspiracion y equipo fotografico",
    icon: Camera,
    count: 18,
  },
  {
    name: "Tecnologia",
    description: "Innovacion, desarrollo y herramientas digitales",
    icon: Code,
    count: 31,
  },
  {
    name: "Creatividad",
    description: "Procesos creativos y pensamiento lateral",
    icon: Lightbulb,
    count: 15,
  },
  {
    name: "Cultura",
    description: "Arte, literatura y eventos culturales",
    icon: BookOpen,
    count: 22,
  },
  {
    name: "Tendencias",
    description: "Lo ultimo en el mundo del diseno y arte",
    icon: Sparkles,
    count: 12,
  },
]

export function CategoriesSection() {
  return (
    <section id="categories" className="border-y border-border bg-secondary/50">
      <div className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <div className="mb-12 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Explora
          </p>
          <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight text-foreground font-serif md:text-4xl">
            Categorias
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-pretty text-muted-foreground">
            Navega por nuestras categorias y encuentra el contenido que mas te inspire.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => (
            <a
              key={cat.name}
              href="#"
              className="group flex items-start gap-4 rounded-xl border border-border bg-card p-6 transition-all hover:shadow-md hover:border-primary/30"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <cat.icon className="h-6 w-6" />
              </div>
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-foreground">{cat.name}</h3>
                  <span className="rounded-full bg-secondary px-2 py-0.5 text-xs font-medium text-muted-foreground">
                    {cat.count}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">{cat.description}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
