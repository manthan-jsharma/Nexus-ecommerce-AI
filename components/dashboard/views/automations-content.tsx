"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import {
  Zap,
  Play,
  Pause,
  MoreHorizontal,
  ArrowRight,
  ShoppingCart,
  Users,
  Clock,
  CheckCircle,
  AlertCircle,
  TrendingUp,
  ArrowUpRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"

const workflows = [
  {
    id: 1,
    name: "Welcome Series",
    description: "New subscriber onboarding flow",
    trigger: "User signs up",
    actions: ["Send welcome email", "Wait 2 days", "Send tips email", "Add to segment"],
    status: "active",
    runs: "12,847",
    conversion: "34.2%",
    revenue: "$89,421",
  },
  {
    id: 2,
    name: "Abandoned Cart Recovery",
    description: "Multi-channel cart recovery",
    trigger: "Cart abandoned",
    actions: ["Wait 1 hour", "Send email", "Wait 1 day", "Send SMS", "Apply discount"],
    status: "active",
    runs: "8,923",
    conversion: "18.7%",
    revenue: "$234,891",
  },
  {
    id: 3,
    name: "Post-Purchase Upsell",
    description: "Cross-sell related products",
    trigger: "Order completed",
    actions: ["Wait 3 days", "Analyze purchase", "Send personalized recommendations"],
    status: "active",
    runs: "6,234",
    conversion: "12.4%",
    revenue: "$67,234",
  },
  {
    id: 4,
    name: "Win-Back Campaign",
    description: "Re-engage inactive customers",
    trigger: "No activity 60 days",
    actions: ["Send win-back email", "Wait 3 days", "Send SMS offer", "Update segment"],
    status: "paused",
    runs: "3,892",
    conversion: "8.9%",
    revenue: "$23,456",
  },
  {
    id: 5,
    name: "VIP Upgrade",
    description: "Promote high-value customers",
    trigger: "Lifetime value > $500",
    actions: ["Add VIP tag", "Send exclusive offer", "Enable priority support"],
    status: "active",
    runs: "1,234",
    conversion: "67.8%",
    revenue: "$156,789",
  },
]

const metrics = [
  { label: "Active Workflows", value: "34", change: "+4", icon: Zap },
  { label: "Total Runs (7d)", value: "89.2K", change: "+23%", icon: Play },
  { label: "Avg. Conversion", value: "24.3%", change: "+3.1%", icon: TrendingUp },
  { label: "Automation Revenue", value: "$571K", change: "+28%", icon: CheckCircle },
]

const triggerTypes = [
  { name: "User Sign Up", count: 8, icon: Users },
  { name: "Cart Abandoned", count: 5, icon: ShoppingCart },
  { name: "Order Completed", count: 12, icon: CheckCircle },
  { name: "Time-based", count: 6, icon: Clock },
  { name: "Behavior Trigger", count: 3, icon: AlertCircle },
]

export function AutomationsContent() {
  const [filter, setFilter] = useState<"all" | "active" | "paused">("all")

  const filteredWorkflows = workflows.filter((w) => {
    if (filter === "all") return true
    return w.status === filter
  })

  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* AI Banner */}
      <div className="glass-card rounded-xl p-5 border-accent/30 bg-accent/5">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center shrink-0">
            <Zap className="w-5 h-5 text-accent" />
          </div>
          <div className="flex-1">
            <h3 className="text-sm font-semibold text-foreground mb-1">AI Workflow Optimization</h3>
            <p className="text-sm text-muted-foreground mb-3">
              AI has identified 2 workflows that can be improved with better timing and personalization. Estimated
              revenue increase: $34,000/month.
            </p>
            <div className="flex gap-2">
              <Button size="sm" className="bg-accent text-accent-foreground hover:bg-accent/90">
                Review Suggestions
              </Button>
              <Button size="sm" variant="outline" className="bg-transparent">
                Create Workflow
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

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Workflows */}
        <div className="lg:col-span-3 glass-card rounded-xl overflow-hidden">
          <div className="p-5 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold text-foreground">Automation Workflows</h3>
              <p className="text-sm text-muted-foreground">AI-powered marketing automation</p>
            </div>
            <div className="flex items-center gap-2">
              {(["all", "active", "paused"] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={cn(
                    "px-3 py-1.5 text-sm rounded-lg capitalize transition-colors",
                    filter === f
                      ? "bg-accent text-accent-foreground"
                      : "bg-secondary text-muted-foreground hover:text-foreground",
                  )}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="divide-y divide-border">
            {filteredWorkflows.map((workflow) => (
              <div key={workflow.id} className="p-5 hover:bg-secondary/30 transition-colors">
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-semibold text-foreground">{workflow.name}</h4>
                      <span
                        className={cn(
                          "px-2 py-0.5 text-xs rounded-full",
                          workflow.status === "active"
                            ? "bg-green-500/20 text-green-400"
                            : "bg-gray-500/20 text-gray-400",
                        )}
                      >
                        {workflow.status}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">{workflow.description}</p>

                    {/* Workflow Visual */}
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="px-2 py-1 text-xs rounded bg-blue-500/20 text-blue-400">{workflow.trigger}</span>
                      {workflow.actions.slice(0, 3).map((action, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <ArrowRight className="w-3 h-3 text-muted-foreground" />
                          <span className="px-2 py-1 text-xs rounded bg-secondary text-foreground">{action}</span>
                        </div>
                      ))}
                      {workflow.actions.length > 3 && (
                        <span className="text-xs text-muted-foreground">+{workflow.actions.length - 3} more</span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-6">
                    <div className="text-center">
                      <p className="text-lg font-semibold text-foreground">{workflow.runs}</p>
                      <p className="text-xs text-muted-foreground">Runs</p>
                    </div>
                    <div className="text-center">
                      <p className="text-lg font-semibold text-foreground">{workflow.conversion}</p>
                      <p className="text-xs text-muted-foreground">Conversion</p>
                    </div>
                    <div className="text-center">
                      <p className="text-lg font-semibold text-green-400">{workflow.revenue}</p>
                      <p className="text-xs text-muted-foreground">Revenue</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center text-foreground hover:bg-secondary/80">
                        {workflow.status === "active" ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                      </button>
                      <button className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center text-foreground hover:bg-secondary/80">
                        <MoreHorizontal className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Trigger Types */}
        <div className="glass-card rounded-xl overflow-hidden h-fit">
          <div className="p-5 border-b border-border">
            <h3 className="text-lg font-semibold text-foreground">Trigger Types</h3>
            <p className="text-sm text-muted-foreground">Workflow triggers</p>
          </div>
          <div className="p-4 space-y-3">
            {triggerTypes.map((trigger) => (
              <div
                key={trigger.name}
                className="flex items-center justify-between p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <trigger.icon className="w-4 h-4 text-accent" />
                  <span className="text-sm text-foreground">{trigger.name}</span>
                </div>
                <span className="text-sm text-muted-foreground">{trigger.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
