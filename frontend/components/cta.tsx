"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Blocks } from "lucide-react"
import Link from "next/link"

export function CTA() {
  return (
    <section className="bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-foreground px-6 py-16 sm:px-12 sm:py-20 lg:px-20">
          {/* Background Pattern */}
          <div className="absolute inset-0 -z-0">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:32px_32px]" />
            <div className="absolute -right-20 -top-20 h-[400px] w-[400px] rounded-full bg-accent/20 blur-[100px]" />
            <div className="absolute -bottom-20 -left-20 h-[400px] w-[400px] rounded-full bg-accent/10 blur-[100px]" />
          </div>

          <div className="relative z-10 mx-auto max-w-2xl text-center">
            <div className="mb-6 flex justify-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent">
                <Blocks className="h-7 w-7 text-accent-foreground" />
              </div>
            </div>

            <h2 className="text-balance text-3xl font-bold tracking-tight text-background sm:text-4xl lg:text-5xl">
              Ready to revolutionize your fundraising?
            </h2>
            
            <p className="mt-4 text-lg text-background/70">
              Join thousands of innovators using blockchain technology to fund their projects 
              with complete transparency and security.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
              <Link href="/create">
                <Button 
                  size="lg" 
                  variant="secondary"
                  className="gap-2 w-full sm:w-auto bg-background text-foreground hover:bg-background/90"
                >
                  Launch Your Campaign
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/how-it-works">
                <Button 
                  size="lg" 
                  variant="outline"
                  className="w-full sm:w-auto border-background/30 bg-transparent text-background hover:bg-background/10 hover:text-background"
                >
                  Contact Sales
                </Button>
              </Link>
            </div>

            <p className="mt-6 text-sm text-background/60">
              No setup fees · 0.5% platform fee · Cancel anytime
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
