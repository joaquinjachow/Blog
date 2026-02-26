import { Users, PenTool, Eye } from "lucide-react"

const stats = [
  {
    icon: PenTool,
    value: "200+",
    label: "Articulos publicados",
  },
  {
    icon: Users,
    value: "15K",
    label: "Lectores mensuales",
  },
  {
    icon: Eye,
    value: "50K",
    label: "Visitas al mes",
  },
]

export function AboutSection() {
  return (
    <section id="about" className="border-t border-border bg-secondary/30">
      <div className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">
              Nosotros
            </p>
            <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight text-foreground font-serif md:text-4xl">
              Un espacio para mentes creativas
            </h2>
            <p className="mt-6 text-pretty leading-relaxed text-muted-foreground">
              Velvet Journal nacio de la pasion por compartir ideas que inspiran. Somos un equipo de disenadores, escritores y creativos que creen en el poder de las historias bien contadas y el diseno con proposito.
            </p>
            <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
              Cada articulo es una invitacion a explorar nuevas perspectivas, aprender algo nuevo y conectar con una comunidad que valora la calidad sobre la cantidad.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col items-center gap-3 rounded-xl border border-border bg-card p-6 text-center"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <stat.icon className="h-6 w-6 text-primary" />
                </div>
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
