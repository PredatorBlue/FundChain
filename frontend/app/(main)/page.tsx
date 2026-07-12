import { Hero } from "@/components/hero"
import { Stats } from "@/components/stats"
import { Features } from "@/components/features"
import { HowItWorks } from "@/components/how-it-works"
import { BlockchainSection } from "@/components/blockchain-section"
import { CTA } from "@/components/cta"

export default function HomePage() {
  return (
    <div className="flex flex-col">
      <Hero />
      <Stats />
      <Features />
      <HowItWorks />
      <BlockchainSection />
      <CTA />
    </div>
  )
}
