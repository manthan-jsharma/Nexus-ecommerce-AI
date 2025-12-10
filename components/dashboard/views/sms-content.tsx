"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import {
  MessageSquare,
  Send,
  Users,
  DollarSign,
  Zap,
  ArrowUpRight,
  Clock,
  CheckCircle,
  MoreHorizontal,
  Plus,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { useModal } from "../modals/modal-provider"

const campaigns = [
  {
    id: 1,
    name: "Flash Sale Alert",
    status: "sent",
    recipients: "24,521",
    delivered: "98.2%",
    clicked: "12.4%",
    revenue: "$18,429",
    sentAt: "2 hours ago",
  },
  {
    id: 2,
    name: "Abandoned Cart Reminder",
    status: "active",
    recipients: "8,923",
    delivered: "97.8%",
    clicked: "18.7%",
    revenue: "$34,291",
    sentAt: "Automated",
  },
  {
    id: 3,
    name: "Order Shipped Notification",
    status: "active",
    recipients: "12,847",
    delivered: "99.1%",
    clicked: "8.2%",
    revenue: "-",
    sentAt: "Automated",
  },
  {
    id: 4,
    name: "VIP Early Access",
    status: "scheduled",
    recipients: "5,234",
    delivered: "-",
    clicked: "-",
    revenue: "-",
    sentAt: "Tomorrow 9 AM",
  },
]

const metrics = [
  { label: "Messages Sent (7d)", value: "89.2K", change: "+15%", icon: Send },
  { label: "Delivery Rate", value: "98.4%", change: "+0.3%", icon: CheckCircle },
  { label: "Click Rate", value: "14.2%", change: "+2.1%", icon: MessageSquare },
  { label: "SMS Revenue", value: "$127K", change: "+34%", icon: DollarSign },
]

const templates = [
  {
    name: "Cart Reminder",
    preview: "Hey {name}! You left something behind 🛒 Complete your order and get 10% off: {link}",
    performance: "18.7% CTR",
  },
  {
    name: "Order Confirmation",
    preview: "Thanks {name}! Your order #{order_id} is confirmed. Track it here: {link}",
    performance: "8.2% CTR",
  },
  {
    name: "Flash Sale",
    preview: "🔥 FLASH SALE! 40% off everything for the next 4 hours. Shop now: {link}",
    performance: "12.4% CTR",
  },
]

export function SmsContent() {
  const [filter, setFilter] = useState<"all" | "active" | "sent" | "scheduled">("all")
  const { openModal } = useModal()

  const filteredCampaigns = campaigns.filter((c) => {
    if (filter === "all") return true
    return c.status === filter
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
            <h3 className="text-sm font-semibold text-foreground mb-1">AI SMS Optimization</h3>
            <p className="text-sm text-muted-foreground mb-3">
              AI has optimized send times for 3 campaigns, predicted to increase engagement by 23%. New message
              templates generated based on top performers.
            </p>
            <div className="flex gap-2">
              <Button
                size="sm"
                className="bg-accent text-accent-foreground hover:bg-accent/90"
                onClick={() => openModal("apply-optimizations", { type: "SMS" })}
              >
                Apply Optimizations
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="bg-transparent"
                onClick={() => openModal("view-templates", { type: "SMS" })}
              >
                View Templates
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

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Campaigns */}
        <div className="lg:col-span-2 glass-card rounded-xl overflow-hidden">
          <div className="p-5 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold text-foreground">SMS Campaigns</h3>
              <p className="text-sm text-muted-foreground">Manage your SMS marketing</p>
            </div>
            <div className="flex items-center gap-2">
              <Button
                size="sm"
                className="bg-accent text-accent-foreground hover:bg-accent/90 mr-2"
                onClick={() => openModal("new-item", { type: "SMS Campaign" })}
              >
                <Plus className="w-4 h-4 mr-1" />
                New SMS
              </Button>
              {(["all", "active", "sent", "scheduled"] as const).map((f) => (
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
            {filteredCampaigns.map((campaign) => (
              <div key={campaign.id} className="p-5 hover:bg-secondary/30 transition-colors">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center">
                      <MessageSquare className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-semibold text-foreground">{campaign.name}</h4>
                        <span
                          className={cn(
                            "px-2 py-0.5 text-xs rounded-full",
                            campaign.status === "active"
                              ? "bg-green-500/20 text-green-400"
                              : campaign.status === "sent"
                                ? "bg-blue-500/20 text-blue-400"
                                : "bg-amber-500/20 text-amber-400",
                          )}
                        >
                          {campaign.status}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Users className="w-3 h-3" /> {campaign.recipients}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {campaign.sentAt}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-6">
                    <div className="text-center">
                      <p className="text-lg font-semibold text-foreground">{campaign.delivered}</p>
                      <p className="text-xs text-muted-foreground">Delivered</p>
                    </div>
                    <div className="text-center">
                      <p className="text-lg font-semibold text-foreground">{campaign.clicked}</p>
                      <p className="text-xs text-muted-foreground">Clicked</p>
                    </div>
                    <div className="text-center">
                      <p className="text-lg font-semibold text-green-400">{campaign.revenue}</p>
                      <p className="text-xs text-muted-foreground">Revenue</p>
                    </div>
                    <button
                      className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center text-foreground hover:bg-secondary/80"
                      onClick={() => openModal("view-report", { campaign: campaign.name })}
                    >
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Templates */}
        <div className="glass-card rounded-xl overflow-hidden">
          <div className="p-5 border-b border-border">
            <h3 className="text-lg font-semibold text-foreground">AI Templates</h3>
            <p className="text-sm text-muted-foreground">Top performing messages</p>
          </div>
          <div className="divide-y divide-border">
            {templates.map((template) => (
              <div
                key={template.name}
                className="p-4 hover:bg-secondary/30 transition-colors cursor-pointer"
                onClick={() => openModal("view-templates", { template: template.name })}
              >
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-foreground">{template.name}</h4>
                  <span className="text-xs text-green-400">{template.performance}</span>
                </div>
                <p className="text-sm text-muted-foreground line-clamp-2">{template.preview}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
