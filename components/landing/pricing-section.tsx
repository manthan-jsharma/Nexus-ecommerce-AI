"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Check, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"

const plans = [
  {
    name: "Starter",
    description: "Perfect for growing brands",
    price: { monthly: 299, annual: 249 },
    features: ["AI Email Automation", "AI SMS Flows", "Basic Analytics", "Up to 10k contacts", "Email support"],
    popular: false,
  },
  {
    name: "Growth",
    description: "For scaling e-commerce brands",
    price: { monthly: 799, annual: 649 },
    features: [
      "Everything in Starter",
      "AI Ads & Creative",
      "AI Personalization",
      "AI Support Bot",
      "Advanced Analytics",
      "Up to 100k contacts",
      "Priority support",
    ],
    popular: true,
  },
  {
    name: "Enterprise",
    description: "For high-volume operations",
    price: { monthly: 2499, annual: 1999 },
    features: [
      "Everything in Growth",
      "Custom AI Models",
      "White-label Options",
      "Unlimited contacts",
      "Dedicated success manager",
      "Custom integrations",
      "SLA guarantee",
    ],
    popular: false,
  },
]

export function PricingSection() {
  const [isAnnual, setIsAnnual] = useState(true)

  return (
    <section id="pricing" className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="text-sm text-muted-foreground">Pricing</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Simple, <span className="text-accent">Transparent</span> Pricing
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-muted-foreground mb-8">
            One platform, one price. No hidden fees, no per-tool charges.
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex items-center gap-4 glass rounded-full p-1">
            <button
              onClick={() => setIsAnnual(false)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium transition-colors",
                !isAnnual ? "bg-accent text-accent-foreground" : "text-muted-foreground",
              )}
            >
              Monthly
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium transition-colors",
                isAnnual ? "bg-accent text-accent-foreground" : "text-muted-foreground",
              )}
            >
              Annual <span className="text-xs opacity-80">(Save 20%)</span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={cn("glass-card rounded-2xl p-8 relative", plan.popular && "border-accent/50 scale-105")}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-accent text-accent-foreground text-sm font-semibold rounded-full">
                  Most Popular
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-xl font-bold text-foreground mb-2">{plan.name}</h3>
                <p className="text-sm text-muted-foreground">{plan.description}</p>
              </div>

              <div className="mb-6">
                <span className="text-4xl font-bold text-foreground">
                  ${isAnnual ? plan.price.annual : plan.price.monthly}
                </span>
                <span className="text-muted-foreground">/month</span>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm text-muted-foreground">
                    <Check className="w-4 h-4 text-accent shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              <Button
                className={cn(
                  "w-full",
                  plan.popular
                    ? "bg-accent text-accent-foreground hover:bg-accent/90"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80",
                )}
              >
                Get Started
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
