"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import {
  Play,
  Pause,
  MoreHorizontal,
  DollarSign,
  MousePointer,
  Eye,
  Target,
  Zap,
  ArrowUpRight,
  ArrowDownRight,
  Check,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { useModal } from "../modals/modal-provider"

const initialCampaigns = [
  {
    id: 1,
    name: "Summer Sale - Retargeting",
    status: "active",
    platform: "Meta",
    budget: "$1,200/day",
    spent: "$847",
    impressions: "124.5K",
    clicks: "3,247",
    ctr: "2.61%",
    conversions: 89,
    roas: "4.2x",
    trend: "up",
    aiOptimized: true,
  },
  {
    id: 2,
    name: "New Customer Acquisition",
    status: "active",
    platform: "Google",
    budget: "$800/day",
    spent: "$623",
    impressions: "89.2K",
    clicks: "2,108",
    ctr: "2.36%",
    conversions: 56,
    roas: "3.8x",
    trend: "up",
    aiOptimized: true,
  },
  {
    id: 3,
    name: "Brand Awareness - TikTok",
    status: "active",
    platform: "TikTok",
    budget: "$500/day",
    spent: "$412",
    impressions: "245.8K",
    clicks: "8,923",
    ctr: "3.63%",
    conversions: 34,
    roas: "2.9x",
    trend: "down",
    aiOptimized: false,
  },
  {
    id: 4,
    name: "Holiday Prep - Lookalikes",
    status: "paused",
    platform: "Meta",
    budget: "$1,500/day",
    spent: "$0",
    impressions: "0",
    clicks: "0",
    ctr: "0%",
    conversions: 0,
    roas: "-",
    trend: "neutral",
    aiOptimized: true,
  },
]

const metrics = [
  { label: "Total Ad Spend", value: "$12,847", change: "+18%", icon: DollarSign, trend: "up" },
  { label: "Total Impressions", value: "2.4M", change: "+24%", icon: Eye, trend: "up" },
  { label: "Avg. CTR", value: "2.87%", change: "+0.4%", icon: MousePointer, trend: "up" },
  { label: "Total ROAS", value: "3.8x", change: "-0.2x", icon: Target, trend: "down" },
]

export function AdsContent() {
  const [filter, setFilter] = useState<"all" | "active" | "paused">("all")
  const [campaigns, setCampaigns] = useState(initialCampaigns)
  const [optimizationsApplied, setOptimizationsApplied] = useState(false)
  const [isApplying, setIsApplying] = useState(false)
  const { openModal } = useModal()

  const filteredCampaigns = campaigns.filter((c) => {
    if (filter === "all") return true
    return c.status === filter
  })

  const toggleCampaignStatus = (id: number) => {
    setCampaigns(
      campaigns.map((c) => (c.id === id ? { ...c, status: c.status === "active" ? "paused" : "active" } : c)),
    )
  }

  const applyOptimizations = async () => {
    setIsApplying(true)
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setCampaigns(
      campaigns.map((c) => ({
        ...c,
        roas: c.roas !== "-" ? `${(Number.parseFloat(c.roas) * 1.23).toFixed(1)}x` : c.roas,
        aiOptimized: true,
      })),
    )
    setOptimizationsApplied(true)
    setIsApplying(false)
  }

  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* AI Recommendation Banner */}
      <div className="glass-card rounded-xl p-5 border-accent/30 bg-accent/5">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center shrink-0">
            <Zap className="w-5 h-5 text-accent" />
          </div>
          <div className="flex-1">
            <h3 className="text-sm font-semibold text-foreground mb-1">AI Optimization Available</h3>
            <p className="text-sm text-muted-foreground mb-3">
              {optimizationsApplied
                ? "Optimizations applied! ROAS improved by 23% across all campaigns."
                : "Our AI detected 3 campaigns that could improve ROAS by 23% with automated bid adjustments."}
            </p>
            <div className="flex gap-2">
              <Button
                size="sm"
                onClick={applyOptimizations}
                disabled={optimizationsApplied || isApplying}
                className={cn(
                  optimizationsApplied ? "bg-green-500/20 text-green-400" : "bg-accent text-accent-foreground",
                )}
              >
                {isApplying ? (
                  "Applying..."
                ) : optimizationsApplied ? (
                  <>
                    <Check className="w-4 h-4 mr-1" /> Applied
                  </>
                ) : (
                  "Apply Optimizations"
                )}
              </Button>
              <Button size="sm" variant="outline" className="bg-transparent" onClick={() => openModal("optimizations")}>
                Review Changes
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
              <span
                className={cn(
                  "flex items-center gap-1 text-sm font-medium",
                  metric.trend === "up" ? "text-green-400" : "text-red-400",
                )}
              >
                {metric.trend === "up" ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                {metric.change}
              </span>
            </div>
            <p className="text-2xl font-bold text-foreground">{metric.value}</p>
            <p className="text-sm text-muted-foreground">{metric.label}</p>
          </div>
        ))}
      </div>

      {/* Campaigns Table */}
      <div className="glass-card rounded-xl overflow-hidden">
        <div className="p-5 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold text-foreground">Active Campaigns</h3>
            <p className="text-sm text-muted-foreground">Manage and optimize your ad campaigns</p>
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

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Campaign</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Platform</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Spend</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Impressions</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">CTR</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">ROAS</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredCampaigns.map((campaign) => (
                <tr key={campaign.id} className="border-b border-border hover:bg-secondary/50 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={cn(
                          "w-2 h-2 rounded-full",
                          campaign.status === "active" ? "bg-green-400" : "bg-gray-400",
                        )}
                      />
                      <div>
                        <p className="text-sm font-medium text-foreground">{campaign.name}</p>
                        {campaign.aiOptimized && (
                          <span className="text-xs text-accent flex items-center gap-1">
                            <Zap className="w-3 h-3" /> AI Optimized
                          </span>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="px-2 py-1 text-xs rounded bg-secondary text-foreground">{campaign.platform}</span>
                  </td>
                  <td className="p-4 text-sm text-foreground">{campaign.spent}</td>
                  <td className="p-4 text-sm text-foreground">{campaign.impressions}</td>
                  <td className="p-4 text-sm text-foreground">{campaign.ctr}</td>
                  <td className="p-4">
                    <span
                      className={cn(
                        "text-sm font-medium",
                        campaign.trend === "up"
                          ? "text-green-400"
                          : campaign.trend === "down"
                            ? "text-red-400"
                            : "text-muted-foreground",
                      )}
                    >
                      {campaign.roas}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => toggleCampaignStatus(campaign.id)}
                        className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center text-foreground hover:bg-secondary/80"
                      >
                        {campaign.status === "active" ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                      </button>
                      <button className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center text-foreground hover:bg-secondary/80">
                        <MoreHorizontal className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
