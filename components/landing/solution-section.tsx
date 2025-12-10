"use client"

import { Megaphone, Sparkles, Mail, Headphones, BarChart3, Package, Database, CheckCircle2 } from "lucide-react"

const features = [
  { icon: Megaphone, label: "AI Ads & Creative", color: "text-blue-400" },
  { icon: Sparkles, label: "AI Personalization", color: "text-amber-400" },
  { icon: Mail, label: "AI Email + SMS", color: "text-green-400" },
  { icon: Headphones, label: "AI Support", color: "text-rose-400" },
  { icon: BarChart3, label: "AI Analytics", color: "text-cyan-400" },
  { icon: Package, label: "AI Product Insights", color: "text-purple-400" },
]

const benefits = [
  "One unified data layer",
  "One login",
  "One dashboard",
  "Everything connected",
  "Everything automated",
  "Everything learning in real time",
]

export function SolutionSection() {
  return (
    <section id="solution" className="py-24 lg:py-32 relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="text-sm text-muted-foreground">The Solution</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            The First AI Operating System
            <br />
            <span className="text-accent">for E-Commerce</span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-muted-foreground">
            Imagine one platform that automates and connects the entire e-commerce funnel. A founder installs it once —
            and 80% of the growth engine runs by itself.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto mb-24 h-[420px]">
          {/* Center Hub */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-40 h-40 rounded-full bg-gradient-to-br from-accent/20 to-accent/5 border border-accent/30 flex items-center justify-center animate-pulse-glow">
            <div className="w-28 h-28 rounded-full bg-background border border-accent/50 flex items-center justify-center">
              <div className="text-center">
                <Database className="w-8 h-8 text-accent mx-auto mb-1" />
                <span className="text-xs font-semibold text-foreground">Unified Brain</span>
              </div>
            </div>
          </div>

          {/* Orbiting Features - Increased radius to 180px */}
          {features.map((feature, index) => {
            const angle = (index * 360) / features.length
            const radius = 180
            const x = Math.cos((angle - 90) * (Math.PI / 180)) * radius
            const y = Math.sin((angle - 90) * (Math.PI / 180)) * radius

            return (
              <div
                key={feature.label}
                className="absolute left-1/2 top-1/2 glass-card rounded-xl p-3 hover:scale-110 transition-transform cursor-pointer group"
                style={{
                  transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                }}
              >
                <feature.icon className={`w-6 h-6 ${feature.color} mb-1`} />
                <p className="text-xs font-medium text-foreground whitespace-nowrap">{feature.label}</p>
              </div>
            )
          })}

          {/* Connection Lines (Visual) */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ overflow: "visible" }}>
            {features.map((_, index) => {
              const angle = (index * 360) / features.length
              const radius = 140
              const centerX = 50
              const centerY = 50
              const x = centerX + Math.cos((angle - 90) * (Math.PI / 180)) * (radius / 4)
              const y = centerY + Math.sin((angle - 90) * (Math.PI / 180)) * (radius / 4)
              return (
                <line
                  key={index}
                  x1="50%"
                  y1="50%"
                  x2={`${x}%`}
                  y2={`${y}%`}
                  stroke="currentColor"
                  strokeWidth="1"
                  className="text-accent/20"
                />
              )
            })}
          </svg>
        </div>

        {/* Benefits Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-3xl mx-auto">
          {benefits.map((benefit) => (
            <div key={benefit} className="flex items-center gap-3 glass-card rounded-xl px-4 py-3">
              <CheckCircle2 className="w-5 h-5 text-accent shrink-0" />
              <span className="text-sm text-foreground">{benefit}</span>
            </div>
          ))}
        </div>

        {/* Quote */}
        <div className="mt-16 text-center">
          <blockquote className="text-2xl sm:text-3xl font-medium text-foreground max-w-3xl mx-auto leading-relaxed">
            "This platform does not exist yet.
            <br />
            <span className="text-accent">But the market is begging for it.</span>"
          </blockquote>
        </div>
      </div>
    </section>
  )
}
