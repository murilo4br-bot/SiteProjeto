import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Problems } from "@/components/problems"
import { Solution } from "@/components/solution"
import { HowItWorks } from "@/components/how-it-works"
import { Benefits } from "@/components/benefits"
import { Audience } from "@/components/audience"
import { Results } from "@/components/results"
import { CTA } from "@/components/cta"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Problems />
      <Solution />
      <HowItWorks />
      <Benefits />
      <Audience />
      <Results />
      <CTA />
      <Footer />
    </main>
  )
}
