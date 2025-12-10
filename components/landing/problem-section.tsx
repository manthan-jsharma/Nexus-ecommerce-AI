"use client"

import { useState } from "react"
import { Layers, LogIn, LayoutDashboard, Database, AlertTriangle, ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

const problems = [
  {
    icon: Layers,
    title: "Multiple Tools",
    description: "Juggling 6-10 different SaaS tools for your e-commerce stack",
    stat: "6.8",
    statLabel: "avg tools per brand",
  },
  {
    icon: LogIn,
    title: "Multiple Logins",
    description: "Constantly switching between platforms and remembering passwords",
    stat: "45min",
    statLabel: "wasted daily",
  },
  {
    icon: LayoutDashboard,
    title: "Multiple Dashboards",
    description: "No single source of truth for your business metrics",
    stat: "12+",
    statLabel: "dashboards to check",
  },
  {
    icon: Database,
    title: "Multiple Data Systems",
    description: "Siloed data that doesn't talk to each other",
    stat: "73%",
    statLabel: "data goes unused",
  },
]

const competitors = [
  { name: "Gorgias", category: "AI Support" },
  { name: "Wisepops", category: "On-site Popups" },
  { name: "Constructor", category: "Product Search" },
  { name: "Triple Whale", category: "Analytics" },
  { name: "Minea", category: "Product Insights" },
  { name: "Omnisend", category: "Email + SMS" },
]

export function ProblemSection() {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <section id="problem" className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
            <AlertTriangle className="w-4 h-4 text-accent" />
            <span className="text-sm text-muted-foreground">The Problem</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            The E-Commerce Stack is <span className="text-accent">Broken</span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-muted-foreground">
            Every operator today is forced to juggle multiple tools, creating complexity instead of clarity. Scaling
            gets harder, not easier.
          </p>
        </div>

        {/* Current Tools Grid */}
        <div className="mb-20">
          <p className="text-center text-sm text-muted-foreground mb-8 uppercase tracking-widest">
            Today's fragmented landscape
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {competitors.map((tool) => (
              <div
                key={tool.name}
                className="glass-card rounded-xl p-4 text-center group hover:border-accent/50 transition-all"
              >
                <div className="w-10 h-10 rounded-lg bg-secondary mx-auto mb-3 flex items-center justify-center text-sm font-bold text-foreground">
                  {tool.name.charAt(0)}
                </div>
                <p className="font-medium text-foreground text-sm">{tool.name}</p>
                <p className="text-xs text-muted-foreground mt-1">{tool.category}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-muted-foreground mt-6">
            They're all great at what they do — but each only solves{" "}
            <span className="text-accent font-semibold">one slice</span> of the puzzle.
          </p>
        </div>

        {/* Problem Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {problems.map((problem, index) => (
            <div
              key={problem.title}
              className={cn(
                "glass-card rounded-2xl p-6 cursor-pointer transition-all duration-300",
                activeIndex === index ? "border-accent/50 scale-105" : "hover:border-border/50",
              )}
              onMouseEnter={() => setActiveIndex(index)}
            >
              <problem.icon className="w-8 h-8 text-accent mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">{problem.title}</h3>
              <p className="text-sm text-muted-foreground mb-4">{problem.description}</p>
              <div className="pt-4 border-t border-border">
                <p className="text-2xl font-bold text-accent">{problem.stat}</p>
                <p className="text-xs text-muted-foreground">{problem.statLabel}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Arrow to Solution */}
        <div className="flex justify-center mt-16">
          <a
            href="#solution"
            className="flex items-center gap-2 text-muted-foreground hover:text-accent transition-colors group"
          >
            <span className="text-sm">See the solution</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  )
}
