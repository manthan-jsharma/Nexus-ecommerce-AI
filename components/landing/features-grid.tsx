"use client"

import { useState } from "react"
import {
  Megaphone,
  Sparkles,
  Mail,
  MessageSquare,
  Headphones,
  BarChart3,
  Package,
  Zap,
  ArrowUpRight,
} from "lucide-react"
import { cn } from "@/lib/utils"

const features = [
  {
    id: "ads",
    icon: Megaphone,
    title: "AI Ads & Creative",
    description: "Auto-generate high-converting ad creatives and copy. A/B test at scale with AI-powered optimization.",
    stats: { value: "3.2x", label: "avg ROAS improvement" },
    gradient: "from-blue-500/20 to-blue-600/5",
  },
  {
    id: "personalization",
    icon: Sparkles,
    title: "AI Personalization",
    description:
      "Dynamic on-site experiences. Smart popups, product recommendations, and offers tailored to each visitor.",
    stats: { value: "47%", label: "conversion lift" },
    gradient: "from-amber-500/20 to-amber-600/5",
  },
  {
    id: "email",
    icon: Mail,
    title: "AI Email Flows",
    description: "Automated email sequences that write themselves. Perfect timing, perfect message, every time.",
    stats: { value: "156%", label: "open rate increase" },
    gradient: "from-green-500/20 to-green-600/5",
  },
  {
    id: "sms",
    icon: MessageSquare,
    title: "AI SMS Automation",
    description: "High-converting SMS campaigns with smart send times and personalized messaging.",
    stats: { value: "98%", label: "delivery rate" },
    gradient: "from-rose-500/20 to-rose-600/5",
  },
  {
    id: "support",
    icon: Headphones,
    title: "AI Support",
    description: "24/7 customer support that actually resolves issues. Learns from every interaction.",
    stats: { value: "89%", label: "auto-resolution" },
    gradient: "from-cyan-500/20 to-cyan-600/5",
  },
  {
    id: "analytics",
    icon: BarChart3,
    title: "AI Analytics",
    description: "Attribution that makes sense. See exactly what's driving revenue across all channels.",
    stats: { value: "360°", label: "unified view" },
    gradient: "from-purple-500/20 to-purple-600/5",
  },
  {
    id: "insights",
    icon: Package,
    title: "AI Product Insights",
    description: "Discover winning products before your competitors. Trend prediction powered by AI.",
    stats: { value: "14 days", label: "ahead of trends" },
    gradient: "from-orange-500/20 to-orange-600/5",
  },
  {
    id: "automation",
    icon: Zap,
    title: "Smart Automation",
    description: "Connect everything. Triggers, workflows, and actions that run your store on autopilot.",
    stats: { value: "80%", label: "tasks automated" },
    gradient: "from-yellow-500/20 to-yellow-600/5",
  },
]

export function FeaturesGrid() {
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  return (
    <section id="features" className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
            <Zap className="w-4 h-4 text-accent" />
            <span className="text-sm text-muted-foreground">Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Everything You Need,
            <br />
            <span className="text-accent">In One Place</span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-muted-foreground">
            Replace 6+ tools with one AI-powered platform that learns and optimizes across your entire funnel.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => (
            <div
              key={feature.id}
              className={cn(
                "group relative glass-card rounded-2xl p-6 cursor-pointer transition-all duration-500",
                hoveredId === feature.id ? "scale-105 z-10" : "hover:scale-102",
              )}
              onMouseEnter={() => setHoveredId(feature.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Gradient Background */}
              <div
                className={cn(
                  "absolute inset-0 rounded-2xl bg-gradient-to-br opacity-0 transition-opacity duration-500",
                  feature.gradient,
                  hoveredId === feature.id && "opacity-100",
                )}
              />

              <div className="relative z-10">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                    <feature.icon className="w-6 h-6 text-accent" />
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>

                <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-3">{feature.description}</p>

                <div className="pt-4 border-t border-border">
                  <p className="text-2xl font-bold text-accent">{feature.stats.value}</p>
                  <p className="text-xs text-muted-foreground">{feature.stats.label}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
