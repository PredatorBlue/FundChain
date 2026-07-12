"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Shield, Zap, Globe } from "lucide-react"
import Link from "next/link"

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-background">
      {/* Background Pattern */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
        <div className="absolute left-0 top-0 -z-10 h-[500px] w-[500px] rounded-full bg-accent/10 blur-[100px]" />
        <div className="absolute bottom-0 right-0 -z-10 h-[500px] w-[500px] rounded-full bg-accent/5 blur-[100px]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-32 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 lg:items-center">
          {/* Left Content */}
          <div className="flex flex-col items-start">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-4 py-1.5 text-sm font-medium">
              <span className="flex h-2 w-2 rounded-full bg-accent" />
              Powered by Hyperledger Fabric
            </div>
            
            <h1 className="text-balance text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Funding without
              <br />
              <span className="text-muted-foreground">the middleman.</span>
            </h1>
            
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Do more with your contributions. The enterprise-grade blockchain platform that brings 
              transparent and secure crowdfunding directly to you.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link href="/create">
                <Button size="lg" className="gap-2">
                  Start a Campaign
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/explore">
                <Button size="lg" variant="outline">
                  Explore Projects
                </Button>
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="mt-12 grid grid-cols-3 gap-6 border-t border-border pt-8">
              <div className="flex flex-col">
                <span className="text-2xl font-bold sm:text-3xl">$12M+</span>
                <span className="text-sm text-muted-foreground">Total Funded</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold sm:text-3xl">2,400+</span>
                <span className="text-sm text-muted-foreground">Campaigns</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold sm:text-3xl">50K+</span>
                <span className="text-sm text-muted-foreground">Contributors</span>
              </div>
            </div>
          </div>

          {/* Right Content - Visual Element */}
          <div className="relative lg:pl-8">
            <div className="relative mx-auto w-full max-w-lg">
              {/* Main Card */}
              <div className="rounded-2xl border border-border bg-card p-6 shadow-xl">
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-sm font-medium text-muted-foreground">Live Campaign</span>
                  <span className="flex items-center gap-1 text-sm font-medium text-accent">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
                    Active
                  </span>
                </div>
                
                <h3 className="text-xl font-semibold">CleanWater Initiative</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Bringing clean water access to 10,000 families across rural communities.
                </p>

                {/* Progress */}
                <div className="mt-6">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">$84,200 raised</span>
                    <span className="text-muted-foreground">of $100,000</span>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-secondary">
                    <div className="h-full w-[84%] rounded-full bg-accent" />
                  </div>
                </div>

                {/* Contributors */}
                <div className="mt-6 flex items-center justify-between">
                  <div className="flex -space-x-2">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <div
                        key={i}
                        className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-background bg-muted text-xs font-medium"
                      >
                        {String.fromCharCode(64 + i)}
                      </div>
                    ))}
                    <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-background bg-foreground text-xs font-medium text-background">
                      +247
                    </div>
                  </div>
                  <Button size="sm">Contribute</Button>
                </div>
              </div>

              {/* Floating Cards */}
              <div className="absolute -left-4 top-8 rounded-lg border border-border bg-card p-3 shadow-lg sm:-left-12">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10">
                    <Shield className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">100% Secure</p>
                    <p className="text-xs text-muted-foreground">Blockchain verified</p>
                  </div>
                </div>
              </div>

              <div className="absolute -right-4 bottom-20 rounded-lg border border-border bg-card p-3 shadow-lg sm:-right-8">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10">
                    <Zap className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Instant Transfer</p>
                    <p className="text-xs text-muted-foreground">Smart contracts</p>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-4 left-8 rounded-lg border border-border bg-card p-3 shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10">
                    <Globe className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Global Access</p>
                    <p className="text-xs text-muted-foreground">No borders</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
