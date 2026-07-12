"use client"

import { useWallet } from "@/components/wallet-provider"
import { useAllCampaigns, getHeaders, API_URL } from "@/lib/api"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Loader2, ArrowRight } from "lucide-react"
import { toast } from "sonner"
import { useState } from "react"
import Link from "next/link"

export default function DashboardPage() {
  const { isConnected, userAddress } = useWallet()
  const { data: allData, isLoading, mutate } = useAllCampaigns()
  const [isClaiming, setIsClaiming] = useState<string | null>(null)

  if (!isConnected) {
    return (
      <div className="container mx-auto py-20 text-center">
        <h1 className="text-3xl font-bold mb-4">Dashboard Locked</h1>
        <p className="text-muted-foreground mb-8">Please connect your wallet to view your campaigns and manage funds.</p>
      </div>
    )
  }

  if (isLoading) {
    return (
      <div className="flex justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    )
  }

  const campaigns = allData?.results || []
  // In a real app we'd filter on the backend via query param. For now, filter client-side.
  const myCampaigns = campaigns.filter((c: any) => c.creator === userAddress)

  async function handleClaimFunds(campaignId: string) {
    try {
      setIsClaiming(campaignId)
      const res = await fetch(`${API_URL}/campaigns/${campaignId}/claim`, {
        method: 'POST',
        headers: getHeaders()
      })
      
      if (!res.ok) throw new Error("Failed to claim funds.")

      toast.success("Funds successfully withdrawn to your wallet!")
      mutate()
    } catch (err) {
      console.error(err)
      toast.error("Error attempting to claim funds.")
    } finally {
      setIsClaiming(null)
    }
  }

  return (
    <div className="container mx-auto py-12 px-4 max-w-5xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Creator Dashboard</h1>
        <p className="text-muted-foreground">Manage your deployed smart contracts and withdraw acquired funds.</p>
        <div className="mt-4 flex items-center gap-2 border p-3 rounded-lg bg-secondary/20 w-fit">
          <span className="h-2 w-2 rounded-full bg-green-500" />
          <span className="font-mono text-sm border-r pr-4">Connected: {userAddress}</span>
          <span className="text-sm font-medium pl-2">Hyperledger Fabric Network</span>
        </div>
      </div>

      <h2 className="text-2xl font-semibold mb-6">Your Projects</h2>

      {myCampaigns.length === 0 ? (
        <Card className="bg-muted/30 border-dashed border-2">
          <CardContent className="flex flex-col items-center justify-center py-12 text-center">
            <h3 className="text-xl font-medium mb-2">No active contracts found</h3>
            <p className="text-muted-foreground mb-6">You haven't launched any campaigns on the network yet.</p>
            <Link href="/create">
              <Button>Launch Your First Campaign</Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {myCampaigns.map((c: any) => {
            const goalDollars = (c.targetAmount || 0) / 100
            const raisedDollars = (c.raisedAmount || 0) / 100
            const percentage = goalDollars > 0 ? (raisedDollars / goalDollars) * 100 : 0
            const isFunded = c.status === "FUNDED"
            const isClaimed = c.status === "CLAIMED"

            return (
              <Card key={c.id}>
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <CardTitle className="text-xl line-clamp-1">{c.title}</CardTitle>
                    <Badge variant={isClaimed ? "secondary" : isFunded ? "default" : "outline"}>
                      {c.status}
                    </Badge>
                  </div>
                  <CardDescription className="line-clamp-2">{c.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-sm font-medium mb-1">
                    ${raisedDollars.toLocaleString()} / ${goalDollars.toLocaleString()}
                  </div>
                  <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                    <div className="h-full bg-accent" style={{ width: `${Math.min(percentage, 100)}%` }} />
                  </div>
                </CardContent>
                <CardFooter className="flex gap-3 pt-4 border-t border-border">
                  <Link href={`/campaign/${c.id}`} className="flex-1">
                    <Button variant="outline" className="w-full">View Details</Button>
                  </Link>

                  {isFunded && (
                    <Button 
                      className="flex-1 bg-green-600 hover:bg-green-700 text-white" 
                      onClick={() => handleClaimFunds(c.id)}
                      disabled={isClaiming === c.id}
                    >
                      {isClaiming === c.id ? <Loader2 className="h-4 w-4 animate-spin"/> : "Withdraw Funds"}
                    </Button>
                  )}
                </CardFooter>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}
