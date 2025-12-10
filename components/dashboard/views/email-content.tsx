"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import {
  Mail,
  Send,
  Clock,
  Eye,
  MousePointer,
  DollarSign,
  Zap,
  ArrowUpRight,
  MoreHorizontal,
  Play,
  Pause,
  Users,
  Plus,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { useModal } from "../modals/modal-provider"

const flows = [
  {
    id: 1,
    name: "Welcome Series",
    status: "active",
    emails: 5,
    subscribers: "12.4K",
    openRate: "68.2%",
    clickRate: "24.7%",
    revenue: "$34,291",
    lastSent: "2 hours ago",
  },
  {
    id: 2,
    name: "Abandoned Cart Recovery",
    status: "active",
    emails: 3,
    subscribers: "8.9K",
    openRate: "52.4%",
    clickRate: "18.3%",
    revenue: "$67,482",
    lastSent: "15 mins ago",
  },
  {
    id: 3,
    name: "Post-Purchase Upsell",
    status: "active",
    emails: 4,
    subscribers: "6.2K",
    openRate: "45.8%",
    clickRate: "12.1%",
    revenue: "$23,847",
    lastSent: "1 hour ago",
  },
  {
    id: 4,
    name: "Win-Back Campaign",
    status: "paused",
    emails: 6,
    subscribers: "15.8K",
    openRate: "32.1%",
    clickRate: "8.4%",
    revenue: "$12,394",
    lastSent: "3 days ago",
  },
  {
    id: 5,
    name: "VIP Loyalty Program",
    status: "active",
    emails: 8,
    subscribers: "2.1K",
    openRate: "72.9%",
    clickRate: "31.2%",
    revenue: "$89,123",
    lastSent: "30 mins ago",
  },
]

const metrics = [
  { label: "Emails Sent (7d)", value: "284.5K", change: "+12%", icon: Send, trend: "up" },
  { label: "Avg. Open Rate", value: "54.3%", change: "+3.2%", icon: Eye, trend: "up" },
  { label: "Avg. Click Rate", value: "18.9%", change: "+1.8%", icon: MousePointer, trend: "up" },
  { label: "Email Revenue", value: "$227K", change: "+28%", icon: DollarSign, trend: "up" },
]

export function EmailContent() {
  const [filter, setFilter] = useState<"all" | "active" | "paused">("all")
  const { openModal } = useModal()

  const filteredFlows = flows.filter((f) => {
    if (filter === "all") return true
    return f.status === filter
  })

  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* AI Insights Banner */}
      <div className="glass-card rounded-xl p-5 border-accent/30 bg-accent/5">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center shrink-0">
            <Zap className="w-5 h-5 text-accent" />
          </div>
          <div className="flex-1">
            <h3 className="text-sm font-semibold text-foreground mb-1">AI Subject Line Optimization</h3>
            <p className="text-sm text-muted-foreground mb-3">
              AI has generated 12 new subject line variants predicted to increase open rates by 15-22%.
            </p>
            <div className="flex gap-2">
              <Button
                size="sm"
                className="bg-accent text-accent-foreground hover:bg-accent/90"
                onClick={() => openModal("review-suggestions", { type: "Email Subject Lines" })}
              >
                Review Suggestions
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="bg-transparent"
                onClick={() => openModal("ab-test", { type: "Subject Line" })}
              >
                A/B Test Now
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

      {/* Email Flows */}
      <div className="glass-card rounded-xl overflow-hidden">
        <div className="p-5 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold text-foreground">Email Flows</h3>
            <p className="text-sm text-muted-foreground">Automated email sequences powered by AI</p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              className="bg-accent text-accent-foreground hover:bg-accent/90 mr-2"
              onClick={() => openModal("new-item", { type: "Email Flow" })}
            >
              <Plus className="w-4 h-4 mr-1" />
              New Flow
            </Button>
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
          {filteredFlows.map((flow) => (
            <div key={flow.id} className="p-5 hover:bg-secondary/30 transition-colors">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center">
                    <Mail className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-semibold text-foreground">{flow.name}</h4>
                      <span
                        className={cn(
                          "px-2 py-0.5 text-xs rounded-full",
                          flow.status === "active" ? "bg-green-500/20 text-green-400" : "bg-gray-500/20 text-gray-400",
                        )}
                      >
                        {flow.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Mail className="w-3 h-3" /> {flow.emails} emails
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="w-3 h-3" /> {flow.subscribers}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {flow.lastSent}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <div className="text-center">
                    <p className="text-lg font-semibold text-foreground">{flow.openRate}</p>
                    <p className="text-xs text-muted-foreground">Open Rate</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-semibold text-foreground">{flow.clickRate}</p>
                    <p className="text-xs text-muted-foreground">Click Rate</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-semibold text-green-400">{flow.revenue}</p>
                    <p className="text-xs text-muted-foreground">Revenue</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center text-foreground hover:bg-secondary/80">
                      {flow.status === "active" ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    </button>
                    <button
                      className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center text-foreground hover:bg-secondary/80"
                      onClick={() => openModal("view-report", { flow: flow.name })}
                    >
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
