"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Clock, Users, ArrowRight, Heart, Loader2 } from "lucide-react"
import useSWR from "swr"
import { fetcher } from "@/lib/api"
import Link from "next/link"

export function Campaigns() {
  const { data, error, isLoading } = useSWR('/campaigns', fetcher);

  const campaigns = data?.results || [];

  return (
    <section id="campaigns" className="bg-secondary/30 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-sm font-semibold uppercase tracking-wider text-accent">
              Featured Campaigns
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              Projects making a difference
            </h2>
            <p className="mt-2 max-w-xl text-muted-foreground">
              Discover verified campaigns with full blockchain transparency. 
              Every contribution is tracked and every milestone is verified.
            </p>
          </div>
          <Link href="/explore">
            <Button variant="outline" className="shrink-0 gap-2">
              View All Campaigns
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>

        {/* Loading and Error States */}
        {isLoading && (
          <div className="mt-12 flex justify-center text-muted-foreground">
            <Loader2 className="h-8 w-8 animate-spin text-accent" />
          </div>
        )}

        {error && (
          <div className="mt-12 text-center text-red-500">
            Failed to load campaigns from the blockchain network. Ensure backend is running.
          </div>
        )}

        {/* Campaign Cards */}
        {!isLoading && !error && (
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {campaigns.map((campaign: any) => {
              // Convert from cents to dollars for display
              const goalDollars = (campaign.targetAmount || 0) / 100;
              const raisedDollars = (campaign.raisedAmount || 0) / 100;
              const progressPct = goalDollars > 0 ? (raisedDollars / goalDollars) * 100 : 0;
              const isFunded = campaign.status === 'FUNDED' || campaign.status === 'CLAIMED';

              return (
                <div
                  key={campaign.id}
                  className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:border-accent/50 hover:shadow-lg"
                >
                  {/* Header */}
                  <div className="flex items-center justify-between border-b border-border bg-muted/30 px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10">
                        <Heart className="h-4 w-4 text-accent" />
                      </div>
                      <Badge variant="secondary" className="text-xs">
                        {campaign.status}
                      </Badge>
                    </div>
                    {isFunded && (
                      <Badge className="bg-accent text-accent-foreground text-xs">
                        Funded
                      </Badge>
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex flex-1 flex-col p-4">
                    <h3 className="font-semibold leading-tight transition-colors group-hover:text-accent">
                      {campaign.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                      {campaign.description}
                    </p>

                    {/* Progress */}
                    <div className="mt-4">
                      <div className="flex justify-between text-sm">
                        <span className="font-semibold">
                          ${raisedDollars.toLocaleString()}
                        </span>
                        <span className="text-muted-foreground">
                          of ${goalDollars.toLocaleString()}
                        </span>
                      </div>
                      <Progress 
                        value={progressPct} 
                        className="mt-2 h-2"
                      />
                    </div>

                    {/* Stats */}
                    <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Users className="h-3.5 w-3.5" />
                        <span>-- backers</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        <span>-- days left</span>
                      </div>
                    </div>

                    {/* CTA */}
                    <Link href={`/campaign/${campaign.id}`} className="mt-4 block w-full">
                      <Button 
                        className="w-full" 
                        variant={isFunded ? "secondary" : "outline"}
                      >
                        {isFunded ? 'View Completed' : 'Pledge Funds'}
                      </Button>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  )
}
