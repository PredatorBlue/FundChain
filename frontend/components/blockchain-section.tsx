"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  Server, 
  Network, 
  Database, 
  ShieldCheck,
  ArrowRight,
  CheckCircle
} from "lucide-react"
import Link from "next/link"

const hyperledgerFeatures = [
  "Enterprise-grade permissioned blockchain",
  "High throughput: 3000+ TPS",
  "Private data collections for sensitive info",
  "Modular and pluggable architecture",
  "Multi-party consensus mechanisms",
  "Complete audit trail and compliance"
]

export function BlockchainSection() {
  return (
    <section className="border-y border-border bg-muted/30 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 lg:items-center">
          {/* Left Content */}
          <div>
            <Badge variant="outline" className="mb-4">
              Built on Hyperledger Fabric
            </Badge>
            <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">
              Enterprise blockchain for serious crowdfunding
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Unlike public blockchains, Hyperledger Fabric provides the security, 
              privacy, and performance required for enterprise-grade crowdfunding with 
              full regulatory compliance.
            </p>

            <ul className="mt-8 space-y-3">
              {hyperledgerFeatures.map((feature) => (
                <li key={feature} className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 shrink-0 text-accent" />
                  <span className="text-sm">{feature}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="https://hyperledger-fabric.readthedocs.io/en/latest/" target="_blank">
                <Button className="gap-2">
                  Read Documentation
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="https://github.com/hyperledger/fabric" target="_blank">
                <Button variant="outline">
                  View Architecture
                </Button>
              </Link>
            </div>
          </div>

          {/* Right Content - Architecture Visualization */}
          <div className="relative">
            <div className="rounded-2xl border border-border bg-card p-6 shadow-xl">
              {/* Header */}
              <div className="mb-6 flex items-center justify-between border-b border-border pb-4">
                <h3 className="font-semibold">Network Architecture</h3>
                <span className="flex items-center gap-1 text-sm text-accent">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
                  Live
                </span>
              </div>

              {/* Architecture Diagram */}
              <div className="space-y-4">
                {/* Peer Nodes */}
                <div className="rounded-lg border border-border bg-background p-4">
                  <div className="mb-3 flex items-center gap-2 text-sm font-medium">
                    <Server className="h-4 w-4 text-accent" />
                    Peer Nodes
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {["Org1-Peer0", "Org2-Peer0", "Org3-Peer0"].map((peer) => (
                      <div
                        key={peer}
                        className="rounded bg-accent/10 px-2 py-1.5 text-center text-xs font-medium"
                      >
                        {peer}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Ordering Service */}
                <div className="rounded-lg border border-border bg-background p-4">
                  <div className="mb-3 flex items-center gap-2 text-sm font-medium">
                    <Network className="h-4 w-4 text-accent" />
                    Ordering Service
                  </div>
                  <div className="flex items-center justify-between rounded bg-secondary px-3 py-2">
                    <span className="text-xs font-medium">Raft Consensus</span>
                    <Badge variant="outline" className="text-xs">5 nodes</Badge>
                  </div>
                </div>

                {/* Chaincode */}
                <div className="rounded-lg border border-border bg-background p-4">
                  <div className="mb-3 flex items-center gap-2 text-sm font-medium">
                    <Database className="h-4 w-4 text-accent" />
                    Smart Contracts (Chaincode)
                  </div>
                  <div className="space-y-2">
                    {[
                      { name: "CampaignContract", status: "Active" },
                      { name: "FundingContract", status: "Active" },
                      { name: "MilestoneContract", status: "Active" }
                    ].map((contract) => (
                      <div
                        key={contract.name}
                        className="flex items-center justify-between rounded bg-muted/50 px-3 py-2"
                      >
                        <span className="text-xs font-medium">{contract.name}</span>
                        <span className="flex items-center gap-1 text-xs text-accent">
                          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                          {contract.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Security */}
                <div className="flex items-center gap-2 rounded-lg border border-accent/30 bg-accent/5 px-4 py-3">
                  <ShieldCheck className="h-5 w-5 text-accent" />
                  <span className="text-sm">
                    <span className="font-medium">TLS Encryption</span>
                    <span className="text-muted-foreground"> · All communications secured</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
