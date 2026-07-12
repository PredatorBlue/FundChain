"use client"

import { useEffect, useState } from "react"

const stats = [
  {
    value: "$12.4M",
    label: "Total Funded",
    description: "Transparently tracked on-chain"
  },
  {
    value: "2,487",
    label: "Successful Campaigns", 
    description: "Projects fully funded"
  },
  {
    value: "98.7%",
    label: "Success Rate",
    description: "Higher than traditional platforms"
  },
  {
    value: "0.5%",
    label: "Platform Fee",
    description: "Lowest in the industry"
  }
]

export function Stats() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 }
    )

    const element = document.getElementById('stats-section')
    if (element) {
      observer.observe(element)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="stats" className="border-y border-border bg-foreground py-16 sm:py-20">
      <div id="stats-section" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`text-center transition-all duration-700 ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-4 opacity-0"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="text-3xl font-bold text-background sm:text-4xl lg:text-5xl">
                {stat.value}
              </div>
              <div className="mt-2 text-sm font-medium uppercase tracking-wide text-background/80">
                {stat.label}
              </div>
              <div className="mt-1 text-sm text-background/60">
                {stat.description}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
