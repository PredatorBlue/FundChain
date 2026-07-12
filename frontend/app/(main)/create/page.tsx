"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { toast } from "sonner"
import { Loader2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { getHeaders, API_URL } from "@/lib/api"
import { useWallet } from "@/components/wallet-provider"

const formSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters.").max(100),
  description: z.string().min(10, "Description must be at least 10 characters.").max(1000),
  targetAmount: z.coerce.number().int().positive("Target amount must be positive."),
})

export default function CreateCampaignPage() {
  const router = useRouter()
  const { isConnected } = useWallet()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      description: "",
      targetAmount: 0,
    },
  })

  async function onSubmit(values: z.infer<typeof formSchema>) {
    if (!isConnected) {
      toast.error("Please connect your wallet first.")
      return
    }

    try {
      setIsSubmitting(true)
      // Multiply by 100 to convert to cents
      const payload = {
        title: values.title,
        description: values.description,
        targetAmount: values.targetAmount * 100,
      }

      const res = await fetch(`${API_URL}/campaigns`, {
        method: "POST",
        headers: getHeaders(),
        body: JSON.stringify(payload),
      })

      if (!res.ok) {
        throw new Error("Failed to create campaign on the blockchain")
      }

      const data = await res.json()
      toast.success("Campaign launched successfully!")
      router.push(`/campaign/${data.id}`)
    } catch (error) {
      console.error(error)
      toast.error("An error occurred during submission.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="container mx-auto py-12 px-4 max-w-3xl">
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl">Start a Campaign</CardTitle>
          <CardDescription>
            Submit your blockchain-verified project proposal. All funds will be safely managed in smart contracts.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Campaign Title</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Clean Water Initiative" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Description</FormLabel>
                    <FormControl>
                      <Textarea 
                        placeholder="Explain your goals, timeline, and how funds will be used." 
                        className="min-h-[150px]"
                        {...field} 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="targetAmount"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Funding Goal (USD)</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="50000" {...field} />
                    </FormControl>
                    <FormDescription>
                      The total amount in USD you need to raise.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Deploying Smart Contract...
                  </>
                ) : (
                  "Launch Campaign"
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  )
}
