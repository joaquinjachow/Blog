import Image from "next/image"
import { Clock, ArrowUpRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export interface BlogPost {
  id: number
  title: string
  excerpt: string
  category: string
  image: string
  readTime: string
  date: string
  author: string
}

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all hover:shadow-lg hover:border-primary/30">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={post.image}
          alt={post.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-primary/5 transition-colors group-hover:bg-primary/10" />
        <Badge
          variant="secondary"
          className="absolute left-4 top-4 bg-card/90 text-card-foreground backdrop-blur-sm text-xs"
        >
          {post.category}
        </Badge>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span>{post.date}</span>
          <span className="h-1 w-1 rounded-full bg-muted-foreground" />
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {post.readTime}
          </span>
        </div>
        <h3 className="text-balance text-lg font-bold leading-snug text-foreground font-serif transition-colors group-hover:text-primary">
          {post.title}
        </h3>
        <p className="flex-1 text-pretty text-sm leading-relaxed text-muted-foreground">
          {post.excerpt}
        </p>
        <div className="flex items-center justify-between pt-2">
          <span className="text-xs font-medium text-muted-foreground">
            Por {post.author}
          </span>
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </article>
  )
}

export function FeaturedBlogCard({ post }: { post: BlogPost }) {
  return (
    <article className="group grid overflow-hidden rounded-2xl border border-border bg-card transition-all hover:shadow-lg hover:border-primary/30 md:grid-cols-2">
      <div className="relative aspect-[16/10] overflow-hidden md:aspect-auto md:min-h-[320px]">
        <Image
          src={post.image}
          alt={post.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-primary/5 transition-colors group-hover:bg-primary/10" />
      </div>
      <div className="flex flex-col justify-center gap-4 p-8">
        <Badge
          variant="secondary"
          className="w-fit bg-secondary text-secondary-foreground text-xs"
        >
          {post.category}
        </Badge>
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span>{post.date}</span>
          <span className="h-1 w-1 rounded-full bg-muted-foreground" />
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {post.readTime}
          </span>
        </div>
        <h3 className="text-balance text-2xl font-bold leading-snug text-foreground font-serif transition-colors group-hover:text-primary">
          {post.title}
        </h3>
        <p className="text-pretty leading-relaxed text-muted-foreground">
          {post.excerpt}
        </p>
        <div className="flex items-center gap-3 pt-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-bold">
            {post.author.charAt(0)}
          </div>
          <span className="text-sm font-medium text-foreground">
            {post.author}
          </span>
        </div>
      </div>
    </article>
  )
}
