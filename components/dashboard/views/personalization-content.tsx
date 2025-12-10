"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { Sparkles, Users, Target, Zap, ArrowUpRight, ShoppingCart, TrendingUp, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useModal } from "../modals/modal-provider"

const initialSegments = [
  {
    id: 1,
    name: "High-Value Shoppers",
    description: "Customers with AOV > $150",
    size: "12,847",
    conversion: "8.4%",
    revenue: "$1.9M",
    status: "active",
    personalization: "VIP pricing + Free shipping",
  },
  {
    id: 2,
    name: "Cart Abandoners",
    description: "Left items in cart within 7 days",
    size: "8,923",
    conversion: "12.1%",
    revenue: "$234K",
    status: "active",
    personalization: "10% discount popup",
  },
  {
    id: 3,
    name: "First-Time Visitors",
    description: "New visitors, no purchase history",
    size: "45,291",
    conversion: "2.3%",
    revenue: "$89K",
    status: "active",
    personalization: "Welcome offer + Social proof",
  },
  {
    id: 4,
    name: "Returning Customers",
    description: "2+ purchases in last 90 days",
    size: "6,234",
    conversion: "15.8%",
    revenue: "$892K",
    status: "active",
    personalization: "Loyalty rewards + Recommendations",
  },
  {
    id: 5,
    name: "At-Risk Churners",
    description: "No activity in 60+ days",
    size: "3,892",
    conversion: "4.2%",
    revenue: "$45K",
    status: "learning",
    personalization: "Win-back offer testing",
  },
]

const experiments = [
  {
    name: "Homepage Hero A/B",
    variants: 2,
    traffic: "50/50",
    winner: "Variant B",
    lift: "+18%",
    confidence: "98%",
    status: "completed",
  },
  {
    name: "Product Page Layout",
    variants: 3,
    traffic: "33/33/34",
    winner: "Running",
    lift: "+12% (projected)",
    confidence: "87%",
    status: "running",
  },
  {
    name: "Checkout Flow",
    variants: 2,
    traffic: "50/50",
    winner: "Running",
    lift: "+8% (projected)",
    confidence: "72%",
    status: "running",
  },
]

const metrics = [
  { label: "Active Segments", value: "24", change: "+3", icon: Users, trend: "up" },
  { label: "Personalization Lift", value: "+34%", change: "+5%", icon: TrendingUp, trend: "up" },
  { label: "A/B Tests Running", value: "8", change: "+2", icon: Target, trend: "up" },
  { label: "Revenue Impact", value: "$127K", change: "+23%", icon: ShoppingCart, trend: "up" },
]

export function PersonalizationContent() {
  const [segments, setSegments] = useState(initialSegments)
  const [viewedNewSegments, setViewedNewSegments] = useState(false)
  const { openModal } = useModal()

  const handleViewSegments = () => {
    openModal("segments")
    setViewedNewSegments(true)
  }

  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* AI Learning Banner */}
      <div className="glass-card rounded-xl p-5 border-accent/30 bg-accent/5">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center shrink-0">
            <Sparkles className="w-5 h-5 text-accent" />
          </div>
          <div className="flex-1">
            <h3 className="text-sm font-semibold text-foreground mb-1">AI Personalization Engine</h3>
            <p className="text-sm text-muted-foreground mb-3">
              {viewedNewSegments
                ? "Great! You've reviewed the new segments. Auto-personalization continues to deliver +34% conversion lift."
                : "AI has identified 3 new micro-segments with high conversion potential. Auto-personalization is delivering +34% average conversion lift across all segments."}
            </p>
            <div className="flex gap-2">
              <Button
                size="sm"
                onClick={handleViewSegments}
                className={cn(
                  viewedNewSegments ? "bg-green-500/20 text-green-400" : "bg-accent text-accent-foreground",
                )}
              >
                {viewedNewSegments ? (
                  <>
                    <Check className="w-4 h-4 mr-1" /> Reviewed
                  </>
                ) : (
                  "View New Segments"
                )}
              </Button>
              <Button size="sm" variant="outline" className="bg-transparent" onClick={() => openModal("settings")}>
                Personalization Settings
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric) => (
          <div key={metric.label} className="glass-card rounded-xl p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
                <metric.icon className="w-5 h-5 text-accent" />
              </div>
              <span className="flex items-center gap-1 text-sm font-medium text-green-400">
                <ArrowUpRight className="w-4 h-4" />
                {metric.change}
              </span>
            </div>
            <p className="text-2xl font-bold text-foreground">{metric.value}</p>
            <p className="text-sm text-muted-foreground">{metric.label}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Segments */}
        <div className="glass-card rounded-xl overflow-hidden">
          <div className="p-5 border-b border-border">
            <h3 className="text-lg font-semibold text-foreground">Customer Segments</h3>
            <p className="text-sm text-muted-foreground">AI-powered audience targeting</p>
          </div>
          <div className="divide-y divide-border">
            {segments.map((segment) => (
              <div key={segment.id} className="p-4 hover:bg-secondary/30 transition-colors">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-medium text-foreground">{segment.name}</h4>
                      <span
                        className={cn(
                          "px-2 py-0.5 text-xs rounded-full",
                          segment.status === "active"
                            ? "bg-green-500/20 text-green-400"
                            : "bg-amber-500/20 text-amber-400",
                        )}
                      >
                        {segment.status}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{segment.description}</p>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Users className="w-3 h-3" /> {segment.size}
                      </span>
                      <span className="flex items-center gap-1">
                        <Target className="w-3 h-3" /> {segment.conversion} conv.
                      </span>
                      <span className="text-green-400">{segment.revenue}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-accent flex items-center gap-1">
                      <Zap className="w-3 h-3" />
                      {segment.personalization}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* A/B Tests */}
        <div className="glass-card rounded-xl overflow-hidden">
          <div className="p-5 border-b border-border">
            <h3 className="text-lg font-semibold text-foreground">A/B Experiments</h3>
            <p className="text-sm text-muted-foreground">Active tests and results</p>
          </div>
          <div className="divide-y divide-border">
            {experiments.map((exp) => (
              <div key={exp.name} className="p-4 hover:bg-secondary/30 transition-colors">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-medium text-foreground">{exp.name}</h4>
                      <span
                        className={cn(
                          "px-2 py-0.5 text-xs rounded-full",
                          exp.status === "completed"
                            ? "bg-green-500/20 text-green-400"
                            : "bg-blue-500/20 text-blue-400",
                        )}
                      >
                        {exp.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span>{exp.variants} variants</span>
                      <span>{exp.traffic} split</span>
                      <span>{exp.confidence} confidence</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-semibold text-green-400">{exp.lift}</p>
                    <p className="text-xs text-muted-foreground">{exp.winner}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
