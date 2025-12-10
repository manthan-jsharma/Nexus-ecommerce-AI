"use client"

import { useState } from "react"
import { X, Zap, Check, TrendingUp, DollarSign, Target, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const optimizations = [
  {
    id: 1,
    type: "bid",
    title: "Adjust bid strategy for 'Summer Sale'",
    description: "Increase bids by 15% during peak hours (6-9 PM) to capture high-intent shoppers",
    impact: "+18% conversions",
    confidence: "94%",
    applied: false,
  },
  {
    id: 2,
    type: "audience",
    title: "Expand lookalike audience",
    description: "Include 3% lookalike instead of 1% to reach 2.4M more potential customers",
    impact: "+$12K revenue",
    confidence: "89%",
    applied: false,
  },
  {
    id: 3,
    type: "creative",
    title: "Pause underperforming creatives",
    description: "3 ad creatives have CTR below 1.5%. Pausing will improve overall ROAS",
    impact: "+0.4x ROAS",
    confidence: "96%",
    applied: false,
  },
  {
    id: 4,
    type: "budget",
    title: "Reallocate budget from TikTok",
    description: "Move $200/day from TikTok to Meta where ROAS is 1.3x higher",
    impact: "+$8K/month",
    confidence: "91%",
    applied: false,
  },
]

export function OptimizationsModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [items, setItems] = useState(optimizations)
  const [applying, setApplying] = useState<number | null>(null)

  const applyOptimization = async (id: number) => {
    setApplying(id)
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setItems(items.map((item) => (item.id === id ? { ...item, applied: true } : item)))
    setApplying(null)
  }

  const applyAll = async () => {
    for (const item of items.filter((i) => !i.applied)) {
      await applyOptimization(item.id)
    }
  }

  if (!isOpen) return null

  const appliedCount = items.filter((i) => i.applied).length

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-2xl glass-card rounded-2xl border border-border overflow-hidden">
        {/* Header */}
        <div className="p-4 border-b border-border flex items-center justify-between bg-accent/5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center">
              <Zap className="w-5 h-5 text-accent" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">AI Optimizations</h3>
              <p className="text-xs text-muted-foreground">
                {appliedCount}/{items.length} applied
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:text-foreground"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Summary */}
        <div className="p-4 border-b border-border bg-green-500/5">
          <div className="flex items-center gap-4">
            <TrendingUp className="w-6 h-6 text-green-400" />
            <div>
              <p className="text-sm font-medium text-foreground">Estimated Total Impact</p>
              <p className="text-xs text-muted-foreground">If all optimizations are applied</p>
            </div>
            <div className="ml-auto text-right">
              <p className="text-xl font-bold text-green-400">+23% ROAS</p>
              <p className="text-xs text-muted-foreground">~$20K additional revenue/month</p>
            </div>
          </div>
        </div>

        {/* Optimizations List */}
        <div className="max-h-[400px] overflow-y-auto divide-y divide-border">
          {items.map((opt) => (
            <div key={opt.id} className={cn("p-4", opt.applied && "bg-green-500/5")}>
              <div className="flex items-start gap-4">
                <div
                  className={cn(
                    "w-10 h-10 rounded-xl flex items-center justify-center shrink-0",
                    opt.applied ? "bg-green-500/20" : "bg-secondary",
                  )}
                >
                  {opt.applied ? (
                    <Check className="w-5 h-5 text-green-400" />
                  ) : opt.type === "bid" ? (
                    <DollarSign className="w-5 h-5 text-accent" />
                  ) : opt.type === "audience" ? (
                    <Target className="w-5 h-5 text-accent" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-accent" />
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-medium text-foreground">{opt.title}</p>
                    <span className="px-2 py-0.5 text-xs rounded-full bg-accent/20 text-accent">
                      {opt.confidence} confidence
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{opt.description}</p>
                  <p className="text-sm font-medium text-green-400">Expected: {opt.impact}</p>
                </div>
                <Button
                  size="sm"
                  disabled={opt.applied || applying === opt.id}
                  onClick={() => applyOptimization(opt.id)}
                  className={cn(opt.applied ? "bg-green-500/20 text-green-400" : "bg-accent text-accent-foreground")}
                >
                  {applying === opt.id ? "Applying..." : opt.applied ? "Applied" : "Apply"}
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-border flex justify-between">
          <Button variant="outline" onClick={onClose} className="bg-secondary">
            Close
          </Button>
          <Button
            onClick={applyAll}
            disabled={appliedCount === items.length}
            className="bg-accent text-accent-foreground"
          >
            Apply All Optimizations
          </Button>
        </div>
      </div>
    </div>
  )
}
