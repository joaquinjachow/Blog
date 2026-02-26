import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { ArticlesSection } from "@/components/articles-section"
import { CategoriesSection } from "@/components/categories-section"
import { NewsletterSection } from "@/components/newsletter-section"
import { AboutSection } from "@/components/about-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <HeroSection />
        <ArticlesSection />
        <CategoriesSection />
        <AboutSection />
        <NewsletterSection />
      </main>
      <Footer />
    </div>
  )
}
