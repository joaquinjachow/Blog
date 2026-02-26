import { BlogCard, FeaturedBlogCard, type BlogPost } from "@/components/blog-card"

const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "Principios del diseno minimalista en la era digital",
    excerpt:
      "Descubre como el minimalismo puede transformar la experiencia del usuario y crear interfaces mas efectivas y elegantes.",
    category: "Diseno",
    image: "/images/blog-1.jpg",
    readTime: "5 min",
    date: "22 Feb 2026",
    author: "Ana Garcia",
  },
  {
    id: 2,
    title: "Arquitectura moderna: donde la forma se encuentra con la funcion",
    excerpt:
      "Un recorrido por los edificios mas innovadores que estan redefiniendo nuestro paisaje urbano.",
    category: "Arquitectura",
    image: "/images/blog-2.jpg",
    readTime: "8 min",
    date: "18 Feb 2026",
    author: "Carlos Ruiz",
  },
  {
    id: 3,
    title: "La conexion entre la naturaleza y el bienestar creativo",
    excerpt:
      "Estudios recientes demuestran como la naturaleza potencia nuestra capacidad creativa y productividad.",
    category: "Bienestar",
    image: "/images/blog-3.jpg",
    readTime: "6 min",
    date: "15 Feb 2026",
    author: "Maria Lopez",
  },
  {
    id: 4,
    title: "Galerias virtuales: el futuro del arte contemporaneo",
    excerpt:
      "Como la tecnologia esta democratizando el acceso al arte y creando nuevas formas de expresion.",
    category: "Arte",
    image: "/images/blog-4.jpg",
    readTime: "7 min",
    date: "10 Feb 2026",
    author: "Pablo Torres",
  },
  {
    id: 5,
    title: "Fotografia de paisajes: capturando la esencia del momento",
    excerpt:
      "Tecnicas avanzadas para capturar la belleza natural con una perspectiva unica y personal.",
    category: "Fotografia",
    image: "/images/blog-5.jpg",
    readTime: "4 min",
    date: "5 Feb 2026",
    author: "Laura Sanchez",
  },
  {
    id: 6,
    title: "Herramientas creativas para el disenador moderno",
    excerpt:
      "Una seleccion curada de las mejores herramientas que todo creativo deberia conocer en 2026.",
    category: "Recursos",
    image: "/images/blog-6.jpg",
    readTime: "10 min",
    date: "1 Feb 2026",
    author: "Diego Herrera",
  },
]

export function ArticlesSection() {
  const featured = blogPosts[0]
  const rest = blogPosts.slice(1)

  return (
    <section id="articles" className="mx-auto max-w-7xl px-6 py-16 md:py-24">
      <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Blog
          </p>
          <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight text-foreground font-serif md:text-4xl">
            Articulos recientes
          </h2>
        </div>
        <p className="max-w-md text-pretty text-muted-foreground">
          Ideas, reflexiones y guias para los creativos y pensadores del mundo digital.
        </p>
      </div>

      <div className="mb-8">
        <FeaturedBlogCard post={featured} />
      </div>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((post) => (
          <BlogCard key={post.id} post={post} />
        ))}
      </div>
    </section>
  )
}
