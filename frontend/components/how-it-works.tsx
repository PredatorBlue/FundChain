"use client"

import { 
  Wallet, 
  FileEdit, 
  CheckCircle, 
  Coins,
  ArrowRight 
} from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const steps = [
  {
    number: "01",
    icon: Wallet,
    title: "Connect Your Wallet",
    description: "Link your digital wallet to FundChain. We support all major wallet providers for seamless integration.",
    details: ["MetaMask", "WalletConnect", "Coinbase Wallet"]
  },
  {
    number: "02",
    icon: FileEdit,
    title: "Create or Discover",
    description: "Launch your own campaign with smart contract milestones, or browse verified projects to support.",
    details: ["KYC verification", "Milestone planning", "Smart contract deployment"]
  },
  {
    number: "03",
    icon: CheckCircle,
    title: "Contribute Securely",
    description: "Funds are held in smart contract escrow. Release is automatic upon milestone verification.",
    details: ["Escrow protection", "Multi-sig approval", "Transparent tracking"]
  },
  {
    number: "04",
    icon: Coins,
    title: "Track & Withdraw",
    description: "Monitor progress in real-time. Campaign creators can withdraw funds as milestones are completed.",
    details: ["Real-time updates", "Automated releases", "Full audit trail"]
  }
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-accent">
            How It Works
          </span>
          <h2 className="mt-4 text-balance text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Faster iteration.<br />More innovation.
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            The platform for rapid progress. Let your ideas focus on growing impact 
            instead of managing infrastructure with our automated blockchain workflow.
          </p>
        </div>

        {/* Steps */}
        <div className="mt-16 grid gap-8 lg:grid-cols-4">
          {steps.map((step, index) => (
            <div key={step.number} className="relative">
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="absolute left-1/2 top-12 hidden h-0.5 w-full bg-border lg:block" />
              )}
              
              <div className="relative flex flex-col items-center text-center">
                {/* Step Number */}
                <div className="relative z-10 flex h-24 w-24 flex-col items-center justify-center rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:border-accent hover:shadow-lg">
                  <span className="text-xs font-bold text-accent">{step.number}</span>
                  <step.icon className="mt-1 h-8 w-8 text-foreground" />
                </div>

                {/* Content */}
                <h3 className="mt-6 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {step.description}
                </p>

                {/* Details */}
                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  {step.details.map((detail) => (
                    <span
                      key={detail}
                      className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground"
                    >
                      {detail}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 flex justify-center">
          <Link href="/explore">
            <Button size="lg" className="gap-2">
              Start Your Journey
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
