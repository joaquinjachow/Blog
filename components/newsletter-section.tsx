"use client"

import { useState } from "react"
import { Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function NewsletterSection() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubmitted(true)
      setEmail("")
    }
  }

  return (
    <section id="newsletter" className="mx-auto max-w-7xl px-6 py-16 md:py-24">
      <div className="relative overflow-hidden rounded-3xl bg-primary px-8 py-16 text-center md:px-16 md:py-20">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -left-20 -top-20 h-60 w-60 rounded-full bg-accent" />
          <div className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-accent" />
        </div>
        <div className="relative z-10 mx-auto max-w-xl">
          <h2 className="text-balance text-3xl font-bold text-primary-foreground font-serif md:text-4xl">
            Mantente inspirado
          </h2>
          <p className="mt-4 text-pretty text-primary-foreground/80">
            Recibe los mejores articulos directamente en tu correo. Sin spam, solo contenido que vale la pena.
          </p>

          {submitted ? (
            <div className="mt-8 rounded-xl bg-primary-foreground/10 p-6 backdrop-blur-sm">
              <p className="text-lg font-semibold text-primary-foreground">
                Gracias por suscribirte
              </p>
              <p className="mt-1 text-sm text-primary-foreground/80">
                Pronto recibiras nuestro mejor contenido.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <Input
                type="email"
                placeholder="tu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-12 flex-1 rounded-xl border-primary-foreground/20 bg-primary-foreground/10 text-primary-foreground placeholder:text-primary-foreground/50 focus-visible:ring-primary-foreground/30"
              />
              <Button
                type="submit"
                className="h-12 rounded-xl bg-primary-foreground text-primary hover:bg-primary-foreground/90 px-6"
              >
                <Send className="mr-2 h-4 w-4" />
                Suscribirme
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
