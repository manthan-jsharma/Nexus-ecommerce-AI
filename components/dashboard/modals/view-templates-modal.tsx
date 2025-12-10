"use client"

import { useState } from "react"
import { X, FileText, Copy, Check, Sparkles, Edit2, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface ViewTemplatesModalProps {
  isOpen: boolean
  onClose: () => void
  data: Record<string, unknown>
}

const templates = [
  {
    id: 1,
    name: "Cart Reminder",
    preview: "Hey {name}! You left something behind 🛒 Complete your order and get 10% off: {link}",
    performance: "18.7% CTR",
    sends: "24.5K",
    revenue: "$34,291",
  },
  {
    id: 2,
    name: "Order Confirmation",
    preview: "Thanks {name}! Your order #{order_id} is confirmed. Track it here: {link}",
    performance: "8.2% CTR",
    sends: "18.2K",
    revenue: "-",
  },
  {
    id: 3,
    name: "Flash Sale",
    preview: "🔥 FLASH SALE! 40% off everything for the next 4 hours. Shop now: {link}",
    performance: "12.4% CTR",
    sends: "45.8K",
    revenue: "$67,482",
  },
  {
    id: 4,
    name: "Back in Stock",
    preview: "{name}, good news! {product_name} is back in stock. Grab yours before it's gone: {link}",
    performance: "22.1% CTR",
    sends: "8.9K",
    revenue: "$12,847",
  },
  {
    id: 5,
    name: "Birthday Offer",
    preview: "🎂 Happy Birthday {name}! Here's 25% off as our gift to you. Use code BDAY25: {link}",
    performance: "31.4% CTR",
    sends: "2.1K",
    revenue: "$8,291",
  },
]

export function ViewTemplatesModal({ isOpen, onClose, data }: ViewTemplatesModalProps) {
  const [copied, setCopied] = useState<number | null>(null)
  const [selectedTemplate, setSelectedTemplate] = useState<number | null>(null)

  if (!isOpen) return null

  const handleCopy = (id: number, text: string) => {
    navigator.clipboard.writeText(text)
    setCopied(id)
    setTimeout(() => setCopied(null), 2000)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-2xl max-h-[85vh] overflow-hidden rounded-2xl bg-background border border-border shadow-2xl flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-border">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center">
                <FileText className="w-5 h-5 text-accent" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-foreground">AI Message Templates</h2>
                <p className="text-sm text-muted-foreground">
                  {(data.type as string) || "SMS"} templates optimized by AI
                </p>
              </div>
            </div>
            <button onClick={onClose} className="p-2 rounded-lg hover:bg-secondary transition-colors">
              <X className="w-5 h-5 text-muted-foreground" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-accent" />
              <span className="text-sm text-muted-foreground">{templates.length} AI-optimized templates</span>
            </div>
            <Button size="sm" className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Plus className="w-4 h-4 mr-1" />
              Create New
            </Button>
          </div>

          <div className="space-y-4">
            {templates.map((template) => (
              <div
                key={template.id}
                className={cn(
                  "p-4 rounded-xl border transition-all cursor-pointer",
                  selectedTemplate === template.id
                    ? "border-accent bg-accent/5"
                    : "border-border hover:border-accent/50",
                )}
                onClick={() => setSelectedTemplate(template.id === selectedTemplate ? null : template.id)}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h4 className="font-medium text-foreground">{template.name}</h4>
                      <span className="text-xs text-green-400 font-medium">{template.performance}</span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">{template.preview}</p>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span>{template.sends} sends</span>
                      {template.revenue !== "-" && <span className="text-green-400">{template.revenue} revenue</span>}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      className="p-2 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleCopy(template.id, template.preview)
                      }}
                    >
                      {copied === template.id ? (
                        <Check className="w-4 h-4 text-green-400" />
                      ) : (
                        <Copy className="w-4 h-4 text-muted-foreground" />
                      )}
                    </button>
                    <button
                      className="p-2 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Edit2 className="w-4 h-4 text-muted-foreground" />
                    </button>
                  </div>
                </div>

                {selectedTemplate === template.id && (
                  <div className="mt-4 pt-4 border-t border-border">
                    <h5 className="text-sm font-medium text-foreground mb-2">Edit Template</h5>
                    <textarea
                      defaultValue={template.preview}
                      className="w-full px-3 py-2 rounded-lg bg-secondary border border-border text-foreground text-sm resize-none focus:outline-none focus:border-accent"
                      rows={3}
                    />
                    <div className="flex justify-end gap-2 mt-3">
                      <Button size="sm" variant="outline" className="bg-transparent">
                        Cancel
                      </Button>
                      <Button size="sm" className="bg-accent text-accent-foreground hover:bg-accent/90">
                        Save Changes
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-border flex items-center justify-end">
          <Button variant="outline" className="bg-transparent" onClick={onClose}>
            Close
          </Button>
        </div>
      </div>
    </div>
  )
}
