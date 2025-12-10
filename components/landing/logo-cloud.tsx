"use client"

import { useEffect, useRef } from "react"

const brands = [
  "Shopify",
  "Stripe",
  "Klaviyo",
  "Meta",
  "Google",
  "TikTok",
  "Amazon",
  "Salesforce",
  "HubSpot",
  "Zendesk",
]

export function LogoCloud() {
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const scrollContainer = scrollRef.current
    if (!scrollContainer) return

    let animationId: number
    let scrollPosition = 0

    const scroll = () => {
      scrollPosition += 0.5
      if (scrollPosition >= scrollContainer.scrollWidth / 2) {
        scrollPosition = 0
      }
      scrollContainer.scrollLeft = scrollPosition
      animationId = requestAnimationFrame(scroll)
    }

    animationId = requestAnimationFrame(scroll)
    return () => cancelAnimationFrame(animationId)
  }, [])

  return (
    <section className="py-16 border-y border-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm text-muted-foreground mb-8 uppercase tracking-widest">
          Integrates with your favorite tools
        </p>
        <div ref={scrollRef} className="flex gap-12 overflow-hidden whitespace-nowrap">
          {[...brands, ...brands].map((brand, i) => (
            <div
              key={`${brand}-${i}`}
              className="flex items-center gap-2 text-muted-foreground/50 hover:text-muted-foreground transition-colors"
            >
              <div className="w-8 h-8 rounded bg-secondary flex items-center justify-center text-xs font-bold">
                {brand.charAt(0)}
              </div>
              <span className="text-lg font-medium">{brand}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
