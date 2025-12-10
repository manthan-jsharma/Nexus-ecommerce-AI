"use client"

import { useState } from "react"
import { X, Megaphone, Mail, MessageSquare, Headphones, FileText, Package, Zap, Check, Upload } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const modalConfig: Record<
  string,
  { title: string; icon: typeof Megaphone; fields: { name: string; type: string; placeholder: string }[] }
> = {
  "new-ad": {
    title: "Create New Ad",
    icon: Megaphone,
    fields: [
      { name: "name", type: "text", placeholder: "Ad name" },
      { name: "headline", type: "text", placeholder: "Ad headline" },
      { name: "description", type: "textarea", placeholder: "Ad description" },
      { name: "cta", type: "text", placeholder: "Call to action (e.g., Shop Now)" },
    ],
  },
  "new-flow": {
    title: "Create Email Flow",
    icon: Mail,
    fields: [
      { name: "name", type: "text", placeholder: "Flow name" },
      { name: "trigger", type: "select", placeholder: "Select trigger" },
      { name: "subject", type: "text", placeholder: "Email subject line" },
    ],
  },
  "new-sms": {
    title: "Create SMS Campaign",
    icon: MessageSquare,
    fields: [
      { name: "name", type: "text", placeholder: "Campaign name" },
      { name: "message", type: "textarea", placeholder: "SMS message (160 chars max)" },
      { name: "segment", type: "select", placeholder: "Select audience segment" },
    ],
  },
  "new-ticket": {
    title: "Create Support Ticket",
    icon: Headphones,
    fields: [
      { name: "customer", type: "text", placeholder: "Customer email" },
      { name: "subject", type: "text", placeholder: "Ticket subject" },
      { name: "priority", type: "select", placeholder: "Select priority" },
      { name: "description", type: "textarea", placeholder: "Describe the issue" },
    ],
  },
  "new-report": {
    title: "Generate Report",
    icon: FileText,
    fields: [
      { name: "name", type: "text", placeholder: "Report name" },
      { name: "type", type: "select", placeholder: "Report type" },
      { name: "dateRange", type: "select", placeholder: "Date range" },
    ],
  },
  "add-product": {
    title: "Add New Product",
    icon: Package,
    fields: [
      { name: "name", type: "text", placeholder: "Product name" },
      { name: "sku", type: "text", placeholder: "SKU" },
      { name: "price", type: "number", placeholder: "Price ($)" },
      { name: "stock", type: "number", placeholder: "Initial stock" },
    ],
  },
  "new-workflow": {
    title: "Create Automation",
    icon: Zap,
    fields: [
      { name: "name", type: "text", placeholder: "Automation name" },
      { name: "trigger", type: "select", placeholder: "Select trigger" },
      { name: "action", type: "select", placeholder: "Select action" },
    ],
  },
  Report: {
    title: "Generate Report",
    icon: FileText,
    fields: [
      { name: "name", type: "text", placeholder: "Report name" },
      { name: "type", type: "select", placeholder: "Report type" },
      { name: "dateRange", type: "select", placeholder: "Date range" },
    ],
  },
  "Email Flow": {
    title: "Create Email Flow",
    icon: Mail,
    fields: [
      { name: "name", type: "text", placeholder: "Flow name" },
      { name: "trigger", type: "select", placeholder: "Select trigger" },
      { name: "subject", type: "text", placeholder: "Email subject line" },
    ],
  },
  "SMS Campaign": {
    title: "Create SMS Campaign",
    icon: MessageSquare,
    fields: [
      { name: "name", type: "text", placeholder: "Campaign name" },
      { name: "message", type: "textarea", placeholder: "SMS message (160 chars max)" },
      { name: "segment", type: "select", placeholder: "Select audience segment" },
    ],
  },
  Ad: {
    title: "Create New Ad",
    icon: Megaphone,
    fields: [
      { name: "name", type: "text", placeholder: "Ad name" },
      { name: "headline", type: "text", placeholder: "Ad headline" },
      { name: "description", type: "textarea", placeholder: "Ad description" },
      { name: "cta", type: "text", placeholder: "Call to action (e.g., Shop Now)" },
    ],
  },
  Product: {
    title: "Add New Product",
    icon: Package,
    fields: [
      { name: "name", type: "text", placeholder: "Product name" },
      { name: "sku", type: "text", placeholder: "SKU" },
      { name: "price", type: "number", placeholder: "Price ($)" },
      { name: "stock", type: "number", placeholder: "Initial stock" },
    ],
  },
  Automation: {
    title: "Create Automation",
    icon: Zap,
    fields: [
      { name: "name", type: "text", placeholder: "Automation name" },
      { name: "trigger", type: "select", placeholder: "Select trigger" },
      { name: "action", type: "select", placeholder: "Select action" },
    ],
  },
}

export function NewItemModal({
  isOpen,
  onClose,
  type,
  data,
}: {
  isOpen: boolean
  onClose: () => void
  type: string
  data?: Record<string, unknown>
}) {
  const [isCreating, setIsCreating] = useState(false)
  const [isComplete, setIsComplete] = useState(false)
  const [formData, setFormData] = useState<Record<string, string>>({})

  const itemType = type === "new-item" && data?.type ? (data.type as string) : type
  const config = modalConfig[itemType]

  const handleCreate = async () => {
    setIsCreating(true)
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsCreating(false)
    setIsComplete(true)
  }

  const resetAndClose = () => {
    setFormData({})
    setIsComplete(false)
    onClose()
  }

  if (!isOpen || !config) return null

  const Icon = config.icon

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={resetAndClose} />

      <div className="relative w-full max-w-lg bg-background rounded-2xl border border-border overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="p-4 border-b border-border flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center">
              <Icon className="w-5 h-5 text-accent" />
            </div>
            <h3 className="font-semibold text-foreground">{config.title}</h3>
          </div>
          <button
            onClick={resetAndClose}
            className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:text-foreground"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6">
          {isComplete ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4">
                <Check className="w-8 h-8 text-green-400" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Created Successfully!</h3>
              <p className="text-muted-foreground mb-6">Your new item has been created and is ready to use.</p>
              <Button onClick={resetAndClose} className="bg-accent text-accent-foreground">
                Done
              </Button>
            </div>
          ) : (
            <>
              <div className="space-y-4">
                {config.fields.map((field) => (
                  <div key={field.name}>
                    <label className="text-sm font-medium text-foreground mb-2 block capitalize">{field.name}</label>
                    {field.type === "textarea" ? (
                      <textarea
                        value={formData[field.name] || ""}
                        onChange={(e) => setFormData({ ...formData, [field.name]: e.target.value })}
                        placeholder={field.placeholder}
                        className="w-full h-24 px-3 py-2 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground resize-none focus:outline-none focus:border-accent"
                      />
                    ) : field.type === "select" ? (
                      <select
                        value={formData[field.name] || ""}
                        onChange={(e) => setFormData({ ...formData, [field.name]: e.target.value })}
                        className="w-full h-10 px-3 rounded-lg bg-secondary border border-border text-foreground focus:outline-none focus:border-accent"
                      >
                        <option value="">{field.placeholder}</option>
                        <option value="option1">Option 1</option>
                        <option value="option2">Option 2</option>
                        <option value="option3">Option 3</option>
                      </select>
                    ) : (
                      <Input
                        type={field.type}
                        value={formData[field.name] || ""}
                        onChange={(e) => setFormData({ ...formData, [field.name]: e.target.value })}
                        placeholder={field.placeholder}
                        className="bg-secondary focus:border-accent"
                      />
                    )}
                  </div>
                ))}

                {(itemType === "add-product" || itemType === "Product") && (
                  <div className="p-4 border-2 border-dashed border-border rounded-xl text-center hover:border-accent/50 transition-colors cursor-pointer">
                    <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">Drop product images here or click to upload</p>
                  </div>
                )}

                {/* AI Enhancement Option */}
                <div className="p-4 rounded-xl bg-accent/10 border border-accent/30">
                  <div className="flex items-center gap-3">
                    <Zap className="w-5 h-5 text-accent" />
                    <div>
                      <p className="font-medium text-foreground">AI Enhancement</p>
                      <p className="text-xs text-muted-foreground">Let AI optimize your content</p>
                    </div>
                    <div className="ml-auto w-12 h-6 rounded-full bg-accent relative cursor-pointer">
                      <div className="absolute top-1 right-1 w-4 h-4 rounded-full bg-white" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="flex justify-end gap-2 mt-6 pt-4 border-t border-border">
                <Button variant="outline" onClick={resetAndClose} className="bg-transparent">
                  Cancel
                </Button>
                <Button onClick={handleCreate} disabled={isCreating} className="bg-accent text-accent-foreground">
                  {isCreating ? "Creating..." : "Create"}
                </Button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
