"use client"

import { useState } from "react"
import { X, Megaphone, Target, DollarSign, Calendar, Sparkles, Check, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

const platforms = [
  { id: "meta", name: "Meta (Facebook/Instagram)", icon: "📘" },
  { id: "google", name: "Google Ads", icon: "🔍" },
  { id: "tiktok", name: "TikTok", icon: "🎵" },
  { id: "pinterest", name: "Pinterest", icon: "📌" },
]

const objectives = [
  { id: "awareness", name: "Brand Awareness", desc: "Reach new audiences" },
  { id: "traffic", name: "Website Traffic", desc: "Drive visitors to your site" },
  { id: "conversions", name: "Conversions", desc: "Maximize sales & signups" },
  { id: "retargeting", name: "Retargeting", desc: "Re-engage past visitors" },
]

export function NewCampaignModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    name: "",
    platform: "",
    objective: "",
    budget: "500",
    startDate: "",
    aiOptimize: true,
  })
  const [isCreating, setIsCreating] = useState(false)
  const [isComplete, setIsComplete] = useState(false)

  const handleCreate = async () => {
    setIsCreating(true)
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsCreating(false)
    setIsComplete(true)
  }

  const resetAndClose = () => {
    setStep(1)
    setFormData({ name: "", platform: "", objective: "", budget: "500", startDate: "", aiOptimize: true })
    setIsComplete(false)
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={resetAndClose} />

      <div className="relative w-full max-w-xl glass-card rounded-2xl border border-border overflow-hidden">
        {/* Header */}
        <div className="p-4 border-b border-border flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center">
              <Megaphone className="w-5 h-5 text-accent" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Create New Campaign</h3>
              <p className="text-xs text-muted-foreground">Step {step} of 3</p>
            </div>
          </div>
          <button
            onClick={resetAndClose}
            className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:text-foreground"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="h-1 bg-secondary">
          <div className="h-full bg-accent transition-all duration-300" style={{ width: `${(step / 3) * 100}%` }} />
        </div>

        <div className="p-6">
          {isComplete ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4">
                <Check className="w-8 h-8 text-green-400" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Campaign Created!</h3>
              <p className="text-muted-foreground mb-6">
                Your campaign "{formData.name}" is now live and AI-optimized.
              </p>
              <Button onClick={resetAndClose} className="bg-accent text-accent-foreground">
                View Campaign
              </Button>
            </div>
          ) : (
            <>
              {step === 1 && (
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">Campaign Name</label>
                    <Input
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g., Summer Sale 2024"
                      className="bg-secondary"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">Select Platform</label>
                    <div className="grid grid-cols-2 gap-3">
                      {platforms.map((p) => (
                        <button
                          key={p.id}
                          onClick={() => setFormData({ ...formData, platform: p.id })}
                          className={cn(
                            "p-4 rounded-xl border text-left transition-all",
                            formData.platform === p.id
                              ? "border-accent bg-accent/10"
                              : "border-border bg-secondary hover:border-accent/50",
                          )}
                        >
                          <span className="text-2xl mb-2 block">{p.icon}</span>
                          <span className="text-sm font-medium text-foreground">{p.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">Campaign Objective</label>
                    <div className="space-y-3">
                      {objectives.map((obj) => (
                        <button
                          key={obj.id}
                          onClick={() => setFormData({ ...formData, objective: obj.id })}
                          className={cn(
                            "w-full p-4 rounded-xl border text-left transition-all flex items-center gap-4",
                            formData.objective === obj.id
                              ? "border-accent bg-accent/10"
                              : "border-border bg-secondary hover:border-accent/50",
                          )}
                        >
                          <Target className="w-5 h-5 text-accent" />
                          <div>
                            <p className="font-medium text-foreground">{obj.name}</p>
                            <p className="text-xs text-muted-foreground">{obj.desc}</p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">Daily Budget</label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <Input
                        type="number"
                        value={formData.budget}
                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                        className="pl-10 bg-secondary"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">Start Date</label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <Input
                        type="date"
                        value={formData.startDate}
                        onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                        className="pl-10 bg-secondary"
                      />
                    </div>
                  </div>
                  <div className="p-4 rounded-xl bg-accent/10 border border-accent/30">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Sparkles className="w-5 h-5 text-accent" />
                        <div>
                          <p className="font-medium text-foreground">AI Optimization</p>
                          <p className="text-xs text-muted-foreground">Let AI optimize bids & targeting</p>
                        </div>
                      </div>
                      <button
                        onClick={() => setFormData({ ...formData, aiOptimize: !formData.aiOptimize })}
                        className={cn(
                          "w-12 h-6 rounded-full transition-colors relative",
                          formData.aiOptimize ? "bg-accent" : "bg-secondary",
                        )}
                      >
                        <div
                          className={cn(
                            "absolute top-1 w-4 h-4 rounded-full bg-white transition-transform",
                            formData.aiOptimize ? "translate-x-7" : "translate-x-1",
                          )}
                        />
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Footer */}
              <div className="flex justify-between mt-6 pt-4 border-t border-border">
                <Button
                  variant="outline"
                  onClick={() => (step > 1 ? setStep(step - 1) : resetAndClose())}
                  className="bg-secondary"
                >
                  {step > 1 ? "Back" : "Cancel"}
                </Button>

                {step < 3 ? (
                  <Button
                    onClick={() => setStep(step + 1)}
                    disabled={step === 1 && (!formData.name || !formData.platform)}
                    className="bg-accent text-accent-foreground"
                  >
                    Continue
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                ) : (
                  <Button onClick={handleCreate} disabled={isCreating} className="bg-accent text-accent-foreground">
                    {isCreating ? "Creating..." : "Create Campaign"}
                  </Button>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
