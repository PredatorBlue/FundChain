"use client"

import { useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { toast } from "sonner"
import { Loader2, ArrowLeft, Heart, ShieldCheck, Users, Banknote } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"

import { useCampaign, getHeaders, API_URL } from "@/lib/api"
import { useWallet } from "@/components/wallet-provider"

const pledgeSchema = z.object({
  amount: z.coerce.number().int().positive("Amount must be a positive number (USD)."),
})

export default function CampaignDetailPage() {
  const params = useParams()
  const router = useRouter()
  const campaignId = params.id as string
  const { data: campaign, error, isLoading, mutate } = useCampaign(campaignId)
  const { isConnected } = useWallet()
  const [isPledging, setIsPledging] = useState(false)

  const form = useForm<z.infer<typeof pledgeSchema>>({
    resolver: zodResolver(pledgeSchema),
    defaultValues: { amount: 100 },
  })

  async function onPledge(values: z.infer<typeof pledgeSchema>) {
    if (!isConnected) {
      toast.error("Please connect your wallet first.")
      return
    }

    try {
      setIsPledging(true)
      const payload = { amount: values.amount * 100 } // convert to cents

      const res = await fetch(`${API_URL}/campaigns/${campaignId}/pledge`, {
        method: "POST",
        headers: getHeaders(),
        body: JSON.stringify(payload),
      })

      if (!res.ok) {
        throw new Error("Pledge failed")
      }

      toast.success("Successfully pledged to the campaign!")
      form.reset()
      mutate() // Refresh campaign data
    } catch (err) {
      console.error(err)
      toast.error("An error occurred while pledging funds.")
    } finally {
      setIsPledging(false)
    }
  }

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    )
  }

  if (error || !campaign) {
    return (
      <div className="container mx-auto py-12 text-center text-red-500">
        Campaign not found or an error occurred.
      </div>
    )
  }

  const goalDollars = (campaign.targetAmount || 0) / 100
  const raisedDollars = (campaign.raisedAmount || 0) / 100
  const progressPct = goalDollars > 0 ? Math.min((raisedDollars / goalDollars) * 100, 100) : 0
  const isFunded = campaign.status !== "ACTIVE"

  return (
    <div className="container mx-auto py-12 px-4 max-w-6xl">
      <Button variant="ghost" onClick={() => router.push('/explore')} className="mb-6 -ml-4">
        <ArrowLeft className="mr-2 h-4 w-4" /> Back to Explore
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Details */}
        <div className="lg:col-span-2 space-y-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Badge variant={isFunded ? "secondary" : "default"} className="text-sm">
                {campaign.status}
              </Badge>
              <Badge variant="outline" className="text-sm border-blue-500 text-blue-500">
                <ShieldCheck className="mr-1 h-3 w-3" /> Blockchain Verified
              </Badge>
            </div>
            <h1 className="text-4xl font-bold mb-4">{campaign.title}</h1>
            <p className="text-xl text-muted-foreground">
              {campaign.description}
            </p>
          </div>

          <div className="border-t border-border pt-8">
            <h3 className="text-xl font-semibold mb-4">About the Creator</h3>
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-secondary flex items-center justify-center font-bold">
                {campaign.creator?.substring(0, 2).toUpperCase() || 'U'}
              </div>
              <div>
                <p className="font-medium">{campaign.creator}</p>
                <p className="text-sm text-muted-foreground">Verified Creator Identity</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: CTA & Stats */}
        <div className="space-y-6">
          <Card className="border-2 border-border shadow-lg">
            <CardHeader className="pb-4">
              <div className="text-3xl font-bold flex items-end gap-2">
                ${raisedDollars.toLocaleString()} <span className="text-lg font-normal text-muted-foreground mb-1">USD raised</span>
              </div>
              <Progress value={progressPct} className="h-3 mt-4" />
              <div className="flex justify-between text-sm text-muted-foreground mt-2">
                <span>{progressPct.toFixed(1)}% of ${goalDollars.toLocaleString()}</span>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4 py-4 border-y border-border mb-6">
                <div className="flex flex-col">
                  <span className="text-xl font-bold flex items-center gap-2"><Users className="h-4 w-4 text-accent"/> --</span>
                  <span className="text-xs text-muted-foreground uppercase tracking-wider mt-1">Backers</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-xl font-bold flex items-center gap-2"><Banknote className="h-4 w-4 text-accent"/> Active</span>
                  <span className="text-xs text-muted-foreground uppercase tracking-wider mt-1">Contract Status</span>
                </div>
              </div>

              {!isFunded ? (
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onPledge)} className="space-y-4">
                    <FormField
                      control={form.control}
                      name="amount"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Pledge Amount (USD)</FormLabel>
                          <FormControl>
                            <Input type="number" placeholder="100" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button type="submit" size="lg" className="w-full text-md h-12" disabled={isPledging}>
                      {isPledging ? (
                        <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Processing Protocol...</>
                      ) : (
                        <><Heart className="mr-2 h-5 w-5 fill-current" /> Back this project</>
                      )}
                    </Button>
                  </form>
                </Form>
              ) : (
                <Button size="lg" variant="secondary" className="w-full text-md h-12" disabled>
                  Campaign Closed
                </Button>
              )}
            </CardContent>
            <CardFooter className="flex justify-center bg-muted/30 py-3 text-xs text-muted-foreground">
              Payments secured via Hyperledger Fabric
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  )
}
