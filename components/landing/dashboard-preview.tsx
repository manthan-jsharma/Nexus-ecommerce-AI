"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  LayoutDashboard,
  TrendingUp,
  DollarSign,
  Users,
  ShoppingCart,
  ArrowUpRight,
  ArrowDownRight,
  Mail,
  MessageSquare,
  BarChart3,
  Settings,
} from "lucide-react"
import { cn } from "@/lib/utils"

const metrics = [
  {
    label: "Total Revenue",
    value: "$847,291",
    change: "+23.5%",
    trend: "up",
    icon: DollarSign,
  },
  {
    label: "Orders",
    value: "12,847",
    change: "+18.2%",
    trend: "up",
    icon: ShoppingCart,
  },
  {
    label: "Customers",
    value: "48,294",
    change: "+12.7%",
    trend: "up",
    icon: Users,
  },
  {
    label: "Conversion Rate",
    value: "4.28%",
    change: "+0.8%",
    trend: "up",
    icon: TrendingUp,
  },
]

const aiModules = [
  { name: "AI Ads", status: "active", performance: 94 },
  { name: "Email AI", status: "active", performance: 89 },
  { name: "Support AI", status: "active", performance: 97 },
  { name: "Analytics", status: "active", performance: 91 },
]

export function DashboardPreview() {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <section id="dashboard" className="py-24 lg:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/10 to-background" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
            <LayoutDashboard className="w-4 h-4 text-accent" />
            <span className="text-sm text-muted-foreground">Dashboard Preview</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            One Dashboard to
            <br />
            <span className="text-accent">Rule Them All</span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-muted-foreground">
            See everything that matters at a glance. Real-time metrics, AI performance, and actionable insights — all in
            one place.
          </p>
        </div>

        {/* Dashboard Preview */}
        <div
          className="relative mx-auto max-w-6xl"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Glow Effect */}
          <div
            className={cn(
              "absolute -inset-4 bg-accent/10 rounded-3xl blur-2xl transition-opacity duration-500",
              isHovered ? "opacity-100" : "opacity-50",
            )}
          />

          {/* Dashboard Container */}
          <div className="relative glass-card rounded-2xl border border-border overflow-hidden">
            {/* Top Bar */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-border bg-card/50">
              <div className="flex items-center gap-4">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <span className="text-sm text-muted-foreground">NexusAI Dashboard</span>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm" className="text-muted-foreground">
                  <Settings className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Dashboard Content */}
            <div className="p-6">
              {/* Metrics Row */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                {metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="bg-secondary/50 rounded-xl p-4 hover:bg-secondary transition-colors"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <metric.icon className="w-5 h-5 text-muted-foreground" />
                      <span
                        className={cn(
                          "text-xs font-medium flex items-center gap-1",
                          metric.trend === "up" ? "text-green-400" : "text-red-400",
                        )}
                      >
                        {metric.trend === "up" ? (
                          <ArrowUpRight className="w-3 h-3" />
                        ) : (
                          <ArrowDownRight className="w-3 h-3" />
                        )}
                        {metric.change}
                      </span>
                    </div>
                    <p className="text-2xl font-bold text-foreground">{metric.value}</p>
                    <p className="text-xs text-muted-foreground">{metric.label}</p>
                  </div>
                ))}
              </div>

              {/* Charts Area */}
              <div className="grid lg:grid-cols-3 gap-6">
                {/* Revenue Chart */}
                <div className="lg:col-span-2 bg-secondary/50 rounded-xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-foreground">Revenue Overview</h3>
                    <select className="bg-background border border-border rounded-lg px-3 py-1 text-sm text-muted-foreground">
                      <option>Last 30 days</option>
                      <option>Last 90 days</option>
                    </select>
                  </div>
                  {/* Mock Chart */}
                  <div className="h-48 flex items-end gap-2">
                    {[40, 65, 45, 80, 55, 90, 75, 95, 60, 85, 70, 100].map((height, i) => (
                      <div
                        key={i}
                        className="flex-1 bg-gradient-to-t from-accent/50 to-accent rounded-t transition-all hover:from-accent/70 hover:to-accent"
                        style={{ height: `${height}%` }}
                      />
                    ))}
                  </div>
                </div>

                {/* AI Modules Status */}
                <div className="bg-secondary/50 rounded-xl p-6">
                  <h3 className="font-semibold text-foreground mb-4">AI Modules</h3>
                  <div className="space-y-4">
                    {aiModules.map((module) => (
                      <div key={module.name} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-foreground">{module.name}</span>
                          <span className="text-xs text-green-400 flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                            Active
                          </span>
                        </div>
                        <div className="h-2 bg-background rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-accent to-accent/70 rounded-full transition-all"
                            style={{ width: `${module.performance}%` }}
                          />
                        </div>
                        <p className="text-xs text-muted-foreground text-right">{module.performance}% performance</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
                {[
                  { icon: Mail, label: "New Campaign", count: "3 drafts" },
                  { icon: MessageSquare, label: "SMS Flows", count: "12 active" },
                  { icon: BarChart3, label: "Reports", count: "Updated now" },
                  { icon: Users, label: "Segments", count: "24 segments" },
                ].map((action) => (
                  <button
                    key={action.label}
                    className="flex items-center gap-3 bg-secondary/50 hover:bg-secondary rounded-xl p-4 transition-colors text-left"
                  >
                    <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center">
                      <action.icon className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">{action.label}</p>
                      <p className="text-xs text-muted-foreground">{action.count}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Link href="/dashboard">
            <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold">
              Explore Full Dashboard
              <ArrowUpRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
