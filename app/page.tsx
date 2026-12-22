import { Contact } from "@/components/contact"
import { Coverage } from "@/components/coverage"
import { Features } from "@/components/features"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Packages } from "@/components/packages"
import { Products } from "@/components/products"

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Packages />
        <Products />
        <Features />
        <Coverage />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
