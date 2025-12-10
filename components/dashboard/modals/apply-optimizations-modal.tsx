"use client"

import { useState } from "react"
import { X, Zap, Check, Clock, TrendingUp, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface ApplyOptimizationsModalProps {
  isOpen: boolean
  onClose: () => void
  data: Record<string, unknown>
}

const optimizations = [
  {
    id: 1,
    title: "Optimal Send Time",
    description: "Shift Flash Sale campaign to 10:30 AM (from 9:00 AM)",
    impact: "+12% predicted engagement",
    category: "timing",
  },
  {
    id: 2,
    title: "Audience Segmentation",
    description: "Split VIP customers into separate campaign for personalized messaging",
    impact: "+18% predicted CTR",
    category: "audience",
  },
  {
    id: 3,
    title: "Message Length",
    description: "Shorten Abandoned Cart message from 160 to 120 characters",
    impact: "+8% predicted delivery",
    category: "content",
  },
]

export function ApplyOptimizationsModal({ isOpen, onClose, data }: ApplyOptimizationsModalProps) {
  const [selected, setSelected] = useState<number[]>([1, 2, 3])
  const [applying, setApplying] = useState(false)
  const [applied, setApplied] = useState(false)
  const [progress, setProgress] = useState(0)

  if (!isOpen) return null

  const toggle = (id: number) => {
    setSelected((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]))
  }

  const handleApply = () => {
    setApplying(true)
    setProgress(0)

    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval)
          setApplying(false)
          setApplied(true)
          setTimeout(() => {
            onClose()
            setApplied(false)
            setSelected([1, 2, 3])
          }, 2000)
          return 100
        }
        return p + 10
      })
    }, 200)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-lg max-h-[85vh] overflow-hidden rounded-2xl bg-background border border-border shadow-2xl flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-border">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center">
                <Zap className="w-5 h-5 text-accent" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-foreground">Apply AI Optimizations</h2>
                <p className="text-sm text-muted-foreground">{(data.type as string) || "SMS"} improvements</p>
              </div>
            </div>
            <button onClick={onClose} className="p-2 rounded-lg hover:bg-secondary transition-colors">
              <X className="w-5 h-5 text-muted-foreground" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {applied ? (
            <div className="flex flex-col items-center justify-center py-12">
              <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mb-4">
                <Check className="w-8 h-8 text-green-400" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Optimizations Applied!</h3>
              <p className="text-muted-foreground text-center">
                {selected.length} optimizations have been applied to your campaigns.
              </p>
            </div>
          ) : applying ? (
            <div className="flex flex-col items-center justify-center py-12">
              <div className="w-full max-w-xs mb-4">
                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                  <div className="h-full bg-accent transition-all duration-200" style={{ width: `${progress}%` }} />
                </div>
              </div>
              <p className="text-muted-foreground">Applying optimizations... {progress}%</p>
            </div>
          ) : (
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">Select the optimizations you want to apply:</p>
              {optimizations.map((opt) => (
                <div
                  key={opt.id}
                  onClick={() => toggle(opt.id)}
                  className={cn(
                    "p-4 rounded-xl border cursor-pointer transition-all",
                    selected.includes(opt.id) ? "border-accent bg-accent/5" : "border-border hover:border-accent/50",
                  )}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={cn(
                        "w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5",
                        selected.includes(opt.id) ? "border-accent bg-accent" : "border-muted-foreground/30",
                      )}
                    >
                      {selected.includes(opt.id) && <Check className="w-3 h-3 text-accent-foreground" />}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        {opt.category === "timing" && <Clock className="w-4 h-4 text-blue-400" />}
                        {opt.category === "audience" && <TrendingUp className="w-4 h-4 text-green-400" />}
                        {opt.category === "content" && <Zap className="w-4 h-4 text-amber-400" />}
                        <h4 className="font-medium text-foreground">{opt.title}</h4>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{opt.description}</p>
                      <span className="text-xs text-green-400 font-medium">{opt.impact}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {!applied && !applying && (
          <div className="p-6 border-t border-border flex items-center justify-between">
            <Button variant="outline" className="bg-transparent" onClick={onClose}>
              Cancel
            </Button>
            <Button
              className="bg-accent text-accent-foreground hover:bg-accent/90"
              disabled={selected.length === 0}
              onClick={handleApply}
            >
              Apply {selected.length} Optimizations
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
