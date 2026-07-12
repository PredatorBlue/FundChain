"use client"

import { 
  Shield, 
  Eye, 
  Zap, 
  Users, 
  FileCheck, 
  Lock,
  ArrowRight
} from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const features = [
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "Built on Hyperledger Fabric, the same technology trusted by Fortune 500 companies for mission-critical applications."
  },
  {
    icon: Eye,
    title: "Full Transparency",
    description: "Every transaction is recorded on the blockchain. Contributors can verify exactly how funds are being used in real-time."
  },
  {
    icon: Zap,
    title: "Smart Contracts",
    description: "Automated fund release based on milestone completion. No manual intervention, no delays, no disputes."
  },
  {
    icon: Users,
    title: "Permissioned Network",
    description: "Verified participants only. All campaign creators go through KYC verification for maximum trust and accountability."
  },
  {
    icon: FileCheck,
    title: "Immutable Records",
    description: "Once recorded, campaign data cannot be altered. Complete audit trail for regulatory compliance and trust."
  },
  {
    icon: Lock,
    title: "Escrow Protection",
    description: "Funds are held in smart contract escrow until campaign milestones are verified and approved by backers."
  }
]

export function Features() {
  return (
    <section id="features" className="bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-accent">
            Why FundChain
          </span>
          <h2 className="mt-4 text-balance text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            The complete platform to fund the future
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Your team's toolkit to stop worrying about fraud and start innovating. 
            Securely fund, track, and manage campaigns with enterprise-grade blockchain.
          </p>
        </div>

        {/* Features Grid */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group relative rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:border-accent/50 hover:shadow-lg"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10 transition-colors group-hover:bg-accent/20">
                <feature.icon className="h-6 w-6 text-accent" />
              </div>
              <h3 className="mt-4 text-lg font-semibold">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 flex flex-col items-center gap-4 text-center">
          <p className="text-muted-foreground">
            Ready to launch your transparent crowdfunding campaign?
          </p>
          <Link href="/create">
            <Button size="lg" className="gap-2">
              Get Started for Free
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
