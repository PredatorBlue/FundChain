import { HowItWorks } from "@/components/how-it-works"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, ShieldCheck, Gem } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function HowItWorksPage() {
  return (
    <div className="flex flex-col mb-20">
      {/* Introduction block */}
      <section className="bg-muted/30 py-20">
        <div className="container mx-auto max-w-5xl px-4">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl mb-6">
              The Point of this Platform
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-12">
              Traditional crowdfunding is broken. High fees, zero accountability, and regular scams have destroyed backer trust. We're fixing this by bringing enterprise blockchain architecture to the public square.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mt-12">
            <Card className="border-2 border-accent/20">
              <CardContent className="pt-6">
                <ShieldCheck className="h-12 w-12 text-accent mb-4" />
                <h3 className="text-2xl font-semibold mb-3">For Backers</h3>
                <p className="text-muted-foreground mb-4">
                  When you pledge to a campaign on FundChain, your money isn't handed blindly to the creator. It's held securely in a Hyperledger smart contract.
                </p>
                <p className="text-muted-foreground">
                  Funds are only released when milestones are reached and verified. If a project fails to deliver, your unspent funds can be secured or returned.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-accent/20">
              <CardContent className="pt-6">
                <Gem className="h-12 w-12 text-accent mb-4" />
                <h3 className="text-2xl font-semibold mb-3">For Creators</h3>
                <p className="text-muted-foreground mb-4">
                  Build unparalleled trust with your community. By launching on our platform, you instantly prove to backers that you are serious and accountable.
                </p>
                <p className="text-muted-foreground">
                  Stop answering questions about legitimacy, and start answering questions about your product. Focus on building while our escrow smart contracts handle the trust.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Bring in the visual steps from our component */}
      <HowItWorks />
      
      <div className="container mx-auto flex flex-col items-center mt-12">
        <h2 className="text-3xl font-bold mb-6 text-center">Ready to experience the future?</h2>
        <div className="flex gap-4">
            <Link href="/create">
                <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                    Deploy a Project <ArrowRight className="ml-2 h-4 w-4"/>
                </Button>
            </Link>
            <Link href="/explore">
                <Button size="lg" variant="outline">
                    Explore Network
                </Button>
            </Link>
        </div>
      </div>
    </div>
  )
}
