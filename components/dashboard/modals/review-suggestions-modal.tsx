"use client"

import { useState } from "react"
import { X, Sparkles, Check, ArrowRight, ThumbsUp, ThumbsDown, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface ReviewSuggestionsModalProps {
  isOpen: boolean
  onClose: () => void
  data: Record<string, unknown>
}

const suggestions = [
  {
    id: 1,
    original: "Your cart is waiting for you!",
    suggested: "🛒 Oops! You left $127 in your cart - complete checkout now!",
    improvement: "+18% predicted open rate",
    selected: false,
  },
  {
    id: 2,
    original: "New arrivals just dropped",
    suggested: "Just in: The styles everyone's talking about 👀",
    improvement: "+22% predicted open rate",
    selected: false,
  },
  {
    id: 3,
    original: "Special offer for you",
    suggested: "Sarah, your exclusive 25% off expires tonight ⏰",
    improvement: "+15% predicted open rate",
    selected: false,
  },
  {
    id: 4,
    original: "We miss you!",
    suggested: "It's been 30 days... here's 20% off to welcome you back 💛",
    improvement: "+19% predicted open rate",
    selected: false,
  },
]

export function ReviewSuggestionsModal({ isOpen, onClose, data }: ReviewSuggestionsModalProps) {
  const [items, setItems] = useState(suggestions)
  const [applying, setApplying] = useState(false)
  const [applied, setApplied] = useState(false)

  if (!isOpen) return null

  const toggleSelect = (id: number) => {
    setItems(items.map((item) => (item.id === id ? { ...item, selected: !item.selected } : item)))
  }

  const selectAll = () => {
    setItems(items.map((item) => ({ ...item, selected: true })))
  }

  const handleApply = () => {
    setApplying(true)
    setTimeout(() => {
      setApplying(false)
      setApplied(true)
      setTimeout(() => {
        onClose()
        setApplied(false)
        setItems(suggestions)
      }, 1500)
    }, 2000)
  }

  const selectedCount = items.filter((i) => i.selected).length

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-2xl max-h-[85vh] overflow-hidden rounded-2xl bg-background border border-border shadow-2xl flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-border">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-accent" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-foreground">AI Subject Line Suggestions</h2>
                <p className="text-sm text-muted-foreground">{data.type as string} optimization</p>
              </div>
            </div>
            <button onClick={onClose} className="p-2 rounded-lg hover:bg-secondary transition-colors">
              <X className="w-5 h-5 text-muted-foreground" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {applied ? (
            <div className="flex flex-col items-center justify-center py-12">
              <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mb-4">
                <Check className="w-8 h-8 text-green-400" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Suggestions Applied!</h3>
              <p className="text-muted-foreground text-center">
                {selectedCount} subject lines have been updated successfully.
              </p>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">
                  Select the suggestions you want to apply ({selectedCount} selected)
                </p>
                <Button size="sm" variant="outline" className="bg-transparent" onClick={selectAll}>
                  Select All
                </Button>
              </div>

              {items.map((item) => (
                <div
                  key={item.id}
                  onClick={() => toggleSelect(item.id)}
                  className={cn(
                    "p-4 rounded-xl border cursor-pointer transition-all",
                    item.selected
                      ? "border-accent bg-accent/5"
                      : "border-border bg-secondary/30 hover:border-accent/50",
                  )}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 space-y-3">
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Current:</p>
                        <p className="text-sm text-foreground line-through opacity-60">{item.original}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <ArrowRight className="w-4 h-4 text-accent" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">AI Suggestion:</p>
                        <p className="text-sm text-foreground font-medium">{item.suggested}</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-xs text-green-400 font-medium">{item.improvement}</span>
                        <div className="flex items-center gap-2">
                          <button className="p-1 rounded hover:bg-secondary">
                            <ThumbsUp className="w-3 h-3 text-muted-foreground" />
                          </button>
                          <button className="p-1 rounded hover:bg-secondary">
                            <ThumbsDown className="w-3 h-3 text-muted-foreground" />
                          </button>
                          <button className="p-1 rounded hover:bg-secondary">
                            <RefreshCw className="w-3 h-3 text-muted-foreground" />
                          </button>
                        </div>
                      </div>
                    </div>
                    <div
                      className={cn(
                        "w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0",
                        item.selected ? "border-accent bg-accent" : "border-muted-foreground/30",
                      )}
                    >
                      {item.selected && <Check className="w-4 h-4 text-accent-foreground" />}
                    </div>
                  </div>
                </div>
              ))}
            </>
          )}
        </div>

        {/* Footer */}
        {!applied && (
          <div className="p-6 border-t border-border flex items-center justify-between">
            <Button variant="outline" className="bg-transparent" onClick={onClose}>
              Cancel
            </Button>
            <Button
              className="bg-accent text-accent-foreground hover:bg-accent/90"
              disabled={selectedCount === 0 || applying}
              onClick={handleApply}
            >
              {applying ? (
                <>
                  <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                  Applying...
                </>
              ) : (
                <>
                  Apply {selectedCount} Suggestions
                  <ArrowRight className="w-4 h-4 ml-2" />
                </>
              )}
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
