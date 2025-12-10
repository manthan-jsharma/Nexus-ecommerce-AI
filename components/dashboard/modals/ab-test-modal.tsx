"use client"

import { useState } from "react"
import { X, Beaker, Check, ArrowRight, Users, Clock, BarChart3 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface ABTestModalProps {
  isOpen: boolean
  onClose: () => void
  data: Record<string, unknown>
}

export function ABTestModal({ isOpen, onClose, data }: ABTestModalProps) {
  const [step, setStep] = useState(1)
  const [variantA, setVariantA] = useState("Your cart is waiting for you!")
  const [variantB, setVariantB] = useState("🛒 Don't forget! Complete your order now")
  const [audience, setAudience] = useState(20)
  const [duration, setDuration] = useState("24h")
  const [creating, setCreating] = useState(false)
  const [created, setCreated] = useState(false)

  if (!isOpen) return null

  const handleCreate = () => {
    setCreating(true)
    setTimeout(() => {
      setCreating(false)
      setCreated(true)
      setTimeout(() => {
        onClose()
        setCreated(false)
        setStep(1)
      }, 2000)
    }, 1500)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-xl max-h-[85vh] overflow-hidden rounded-2xl bg-background border border-border shadow-2xl flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-border">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center">
                <Beaker className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-foreground">Create A/B Test</h2>
                <p className="text-sm text-muted-foreground">{data.type as string} testing</p>
              </div>
            </div>
            <button onClick={onClose} className="p-2 rounded-lg hover:bg-secondary transition-colors">
              <X className="w-5 h-5 text-muted-foreground" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {created ? (
            <div className="flex flex-col items-center justify-center py-12">
              <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mb-4">
                <Check className="w-8 h-8 text-green-400" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">A/B Test Created!</h3>
              <p className="text-muted-foreground text-center">
                Your test is now running. Results will be available in {duration}.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Step indicator */}
              <div className="flex items-center gap-2">
                {[1, 2, 3].map((s) => (
                  <div
                    key={s}
                    className={cn(
                      "flex-1 h-1 rounded-full transition-colors",
                      s <= step ? "bg-accent" : "bg-secondary",
                    )}
                  />
                ))}
              </div>

              {step === 1 && (
                <div className="space-y-4">
                  <h3 className="font-semibold text-foreground">Step 1: Define Variants</h3>
                  <div>
                    <label className="text-sm text-muted-foreground mb-2 block">Variant A (Control)</label>
                    <input
                      type="text"
                      value={variantA}
                      onChange={(e) => setVariantA(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-secondary border border-border text-foreground focus:outline-none focus:border-accent"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-muted-foreground mb-2 block">Variant B (Test)</label>
                    <input
                      type="text"
                      value={variantB}
                      onChange={(e) => setVariantB(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-secondary border border-border text-foreground focus:outline-none focus:border-accent"
                    />
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-4">
                  <h3 className="font-semibold text-foreground">Step 2: Test Audience</h3>
                  <div>
                    <label className="text-sm text-muted-foreground mb-2 block flex items-center gap-2">
                      <Users className="w-4 h-4" />
                      Test audience size: {audience}%
                    </label>
                    <input
                      type="range"
                      min={10}
                      max={50}
                      value={audience}
                      onChange={(e) => setAudience(Number(e.target.value))}
                      className="w-full accent-accent"
                    />
                    <p className="text-xs text-muted-foreground mt-2">
                      ~{Math.floor((audience / 100) * 12400).toLocaleString()} subscribers will receive test variants
                    </p>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-4">
                  <h3 className="font-semibold text-foreground">Step 3: Test Duration</h3>
                  <div className="grid grid-cols-3 gap-3">
                    {["12h", "24h", "48h"].map((d) => (
                      <button
                        key={d}
                        onClick={() => setDuration(d)}
                        className={cn(
                          "p-4 rounded-xl border transition-colors flex flex-col items-center gap-2",
                          duration === d ? "border-accent bg-accent/10" : "border-border hover:border-accent/50",
                        )}
                      >
                        <Clock className="w-5 h-5 text-accent" />
                        <span className="font-medium text-foreground">{d}</span>
                      </button>
                    ))}
                  </div>

                  {/* Summary */}
                  <div className="glass-card rounded-xl p-4 mt-6">
                    <h4 className="font-medium text-foreground mb-3 flex items-center gap-2">
                      <BarChart3 className="w-4 h-4 text-accent" />
                      Test Summary
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Variant A:</span>
                        <span className="text-foreground truncate max-w-[200px]">{variantA}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Variant B:</span>
                        <span className="text-foreground truncate max-w-[200px]">{variantB}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Audience:</span>
                        <span className="text-foreground">
                          {audience}% (~{Math.floor((audience / 100) * 12400).toLocaleString()})
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Duration:</span>
                        <span className="text-foreground">{duration}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        {!created && (
          <div className="p-6 border-t border-border flex items-center justify-between">
            <Button
              variant="outline"
              className="bg-transparent"
              onClick={() => (step > 1 ? setStep(step - 1) : onClose())}
            >
              {step > 1 ? "Back" : "Cancel"}
            </Button>
            {step < 3 ? (
              <Button className="bg-accent text-accent-foreground hover:bg-accent/90" onClick={() => setStep(step + 1)}>
                Continue
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Button
                className="bg-accent text-accent-foreground hover:bg-accent/90"
                onClick={handleCreate}
                disabled={creating}
              >
                {creating ? "Creating..." : "Start A/B Test"}
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
