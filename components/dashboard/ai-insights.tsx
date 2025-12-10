"use client"

import { useState } from "react"
import { Sparkles, TrendingUp, AlertTriangle, Lightbulb, X, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

const insights = [
  {
    type: "opportunity",
    icon: TrendingUp,
    color: "text-green-400",
    bg: "bg-green-400/10",
    border: "border-green-400/30",
    title: "Revenue Opportunity Detected",
    description:
      "Customers who purchased 'Premium Wireless Earbuds' have a 67% higher chance of buying 'Smart Fitness Tracker'. Consider bundling.",
    action: "Create Bundle",
    impact: "+$12,400 potential",
  },
  {
    type: "alert",
    icon: AlertTriangle,
    color: "text-amber-400",
    bg: "bg-amber-400/10",
    border: "border-amber-400/30",
    title: "Cart Abandonment Spike",
    description:
      "Cart abandonment increased 12% in the last 24 hours. Most drop-offs occur at shipping calculation. Consider free shipping threshold.",
    action: "Adjust Threshold",
    impact: "Recover 89 carts",
  },
  {
    type: "insight",
    icon: Lightbulb,
    color: "text-blue-400",
    bg: "bg-blue-400/10",
    border: "border-blue-400/30",
    title: "Email Performance Insight",
    description:
      "Subject lines with emojis are performing 34% better this month. AI recommends testing more emoji variants in upcoming campaigns.",
    action: "Apply to Drafts",
    impact: "+34% open rate",
  },
]

export function AIInsights() {
  const [dismissedInsights, setDismissedInsights] = useState<number[]>([])

  const visibleInsights = insights.filter((_, index) => !dismissedInsights.includes(index))

  if (visibleInsights.length === 0) return null

  return (
    <div className="glass-card rounded-xl p-6 border-accent/30">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center">
          <Sparkles className="w-5 h-5 text-accent" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-foreground">AI Insights</h3>
          <p className="text-sm text-muted-foreground">Real-time recommendations for your store</p>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        {insights.map((insight, index) => {
          if (dismissedInsights.includes(index)) return null
          return (
            <div
              key={index}
              className={cn(
                "relative p-4 rounded-xl border transition-all hover:scale-102 cursor-pointer group",
                insight.bg,
                insight.border,
              )}
            >
              <button
                onClick={() => setDismissedInsights([...dismissedInsights, index])}
                className="absolute top-3 right-3 w-6 h-6 rounded-full bg-background/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X className="w-3 h-3 text-muted-foreground" />
              </button>

              <div className="flex items-start gap-3 mb-3">
                <insight.icon className={cn("w-5 h-5 shrink-0 mt-0.5", insight.color)} />
                <div>
                  <p className="text-sm font-semibold text-foreground">{insight.title}</p>
                </div>
              </div>

              <p className="text-xs text-muted-foreground mb-4 line-clamp-3">{insight.description}</p>

              <div className="flex items-center justify-between">
                <span className={cn("text-xs font-medium", insight.color)}>{insight.impact}</span>
                <button className={cn("flex items-center gap-1 text-xs font-medium transition-colors", insight.color)}>
                  {insight.action}
                  <ChevronRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
