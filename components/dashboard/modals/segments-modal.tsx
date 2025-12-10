"use client"

import { X, Users, Sparkles, TrendingUp, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { useState } from "react"

const newSegments = [
  {
    id: 1,
    name: "Weekend Power Shoppers",
    description: "Customers who make 80% of purchases on Sat-Sun",
    size: "4,821",
    predictedConversion: "12.4%",
    recommendation: "Send promotions Friday evening",
    added: false,
  },
  {
    id: 2,
    name: "Mobile-First Millennials",
    description: "25-35 year olds who only shop via mobile app",
    size: "8,234",
    predictedConversion: "8.9%",
    recommendation: "Optimize mobile checkout experience",
    added: false,
  },
  {
    id: 3,
    name: "Subscription Candidates",
    description: "Repeat buyers of consumable products (3+ times)",
    size: "2,156",
    predictedConversion: "34.2%",
    recommendation: "Offer subscription with 15% discount",
    added: false,
  },
]

export function SegmentsModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [segments, setSegments] = useState(newSegments)
  const [adding, setAdding] = useState<number | null>(null)

  const addSegment = async (id: number) => {
    setAdding(id)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setSegments(segments.map((s) => (s.id === id ? { ...s, added: true } : s)))
    setAdding(null)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-2xl glass-card rounded-2xl border border-accent/30 overflow-hidden">
        {/* Header */}
        <div className="p-4 border-b border-border bg-accent/5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-accent" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">AI-Discovered Segments</h3>
              <p className="text-xs text-muted-foreground">3 new high-potential segments found</p>
            </div>
            <button
              onClick={onClose}
              className="ml-auto w-8 h-8 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:text-foreground"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Segments List */}
        <div className="divide-y divide-border">
          {segments.map((segment) => (
            <div key={segment.id} className={cn("p-5", segment.added && "bg-green-500/5")}>
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h4 className="font-semibold text-foreground">{segment.name}</h4>
                    {segment.added && (
                      <span className="px-2 py-0.5 text-xs rounded-full bg-green-500/20 text-green-400">Added</span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">{segment.description}</p>

                  <div className="flex items-center gap-6 mb-3">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm text-foreground">{segment.size} customers</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-green-400" />
                      <span className="text-sm text-green-400">{segment.predictedConversion} predicted conv.</span>
                    </div>
                  </div>

                  <div className="p-3 rounded-lg bg-secondary">
                    <p className="text-xs text-muted-foreground">
                      <span className="text-accent font-medium">AI Recommendation:</span> {segment.recommendation}
                    </p>
                  </div>
                </div>

                <Button
                  size="sm"
                  disabled={segment.added || adding === segment.id}
                  onClick={() => addSegment(segment.id)}
                  className={cn(segment.added ? "bg-green-500/20 text-green-400" : "bg-accent text-accent-foreground")}
                >
                  {adding === segment.id ? (
                    "Adding..."
                  ) : segment.added ? (
                    <>
                      <Check className="w-4 h-4 mr-1" /> Added
                    </>
                  ) : (
                    "Add Segment"
                  )}
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-border">
          <Button variant="outline" className="w-full bg-secondary" onClick={onClose}>
            Close
          </Button>
        </div>
      </div>
    </div>
  )
}
