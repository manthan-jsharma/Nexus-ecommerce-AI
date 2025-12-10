"use client"

import { useState, useEffect } from "react"
import { Search, X, FileText, Megaphone, Mail, Package, BarChart3, Users, Zap, ArrowRight } from "lucide-react"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

const searchableItems = [
  { type: "page", icon: BarChart3, name: "Analytics Dashboard", category: "Pages", path: "analytics" },
  { type: "page", icon: Megaphone, name: "AI Ads Manager", category: "Pages", path: "ads" },
  { type: "page", icon: Mail, name: "Email Flows", category: "Pages", path: "email" },
  { type: "page", icon: Package, name: "Product Intelligence", category: "Pages", path: "products" },
  { type: "campaign", icon: Megaphone, name: "Summer Sale - Retargeting", category: "Campaigns", path: "ads" },
  { type: "campaign", icon: Megaphone, name: "New Customer Acquisition", category: "Campaigns", path: "ads" },
  { type: "flow", icon: Mail, name: "Welcome Series", category: "Email Flows", path: "email" },
  { type: "flow", icon: Mail, name: "Abandoned Cart Recovery", category: "Email Flows", path: "email" },
  { type: "product", icon: Package, name: "Premium Wireless Headphones", category: "Products", path: "products" },
  { type: "product", icon: Package, name: "Smart Fitness Tracker", category: "Products", path: "products" },
  { type: "segment", icon: Users, name: "High-Value Shoppers", category: "Segments", path: "personalization" },
  { type: "segment", icon: Users, name: "Cart Abandoners", category: "Segments", path: "personalization" },
  { type: "automation", icon: Zap, name: "Welcome Email Trigger", category: "Automations", path: "automations" },
  { type: "report", icon: FileText, name: "Revenue Report - Q4", category: "Reports", path: "analytics" },
]

interface SearchModalProps {
  isOpen: boolean
  onClose: () => void
  onNavigate?: (view: string) => void
}

export function SearchModal({ isOpen, onClose, onNavigate }: SearchModalProps) {
  const [query, setQuery] = useState("")
  const [selectedIndex, setSelectedIndex] = useState(0)

  const filteredItems = query
    ? searchableItems.filter(
        (item) =>
          item.name.toLowerCase().includes(query.toLowerCase()) ||
          item.category.toLowerCase().includes(query.toLowerCase()),
      )
    : searchableItems.slice(0, 6)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return

      if (e.key === "ArrowDown") {
        e.preventDefault()
        setSelectedIndex((i) => Math.min(i + 1, filteredItems.length - 1))
      } else if (e.key === "ArrowUp") {
        e.preventDefault()
        setSelectedIndex((i) => Math.max(i - 1, 0))
      } else if (e.key === "Enter" && filteredItems[selectedIndex]) {
        handleSelect(filteredItems[selectedIndex])
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isOpen, filteredItems, selectedIndex])

  useEffect(() => {
    setSelectedIndex(0)
  }, [query])

  const handleSelect = (item: (typeof searchableItems)[0]) => {
    if (onNavigate) {
      onNavigate(item.path)
    }
    onClose()
    setQuery("")
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[20vh] p-4">
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-xl glass-card rounded-2xl border border-border overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Search Input */}
        <div className="p-4 border-b border-border">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search campaigns, products, pages..."
              className="pl-12 pr-12 h-12 bg-secondary border-0 text-lg"
              autoFocus
            />
            <button
              onClick={onClose}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Results */}
        <div className="max-h-[400px] overflow-y-auto">
          {filteredItems.length === 0 ? (
            <div className="p-8 text-center">
              <p className="text-muted-foreground">No results found for "{query}"</p>
            </div>
          ) : (
            <div className="p-2">
              {filteredItems.map((item, index) => (
                <button
                  key={`${item.type}-${item.name}`}
                  onClick={() => handleSelect(item)}
                  className={cn(
                    "w-full flex items-center gap-4 p-3 rounded-xl text-left transition-colors",
                    selectedIndex === index ? "bg-accent/20" : "hover:bg-secondary",
                  )}
                >
                  <div
                    className={cn(
                      "w-10 h-10 rounded-lg flex items-center justify-center",
                      selectedIndex === index ? "bg-accent/30" : "bg-secondary",
                    )}
                  >
                    <item.icon className="w-5 h-5 text-accent" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-foreground truncate">{item.name}</p>
                    <p className="text-xs text-muted-foreground">{item.category}</p>
                  </div>
                  {selectedIndex === index && <ArrowRight className="w-4 h-4 text-accent" />}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-3 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded bg-secondary text-foreground">↑↓</kbd> Navigate
            </span>
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded bg-secondary text-foreground">↵</kbd> Select
            </span>
          </div>
          <span className="flex items-center gap-1">
            <kbd className="px-1.5 py-0.5 rounded bg-secondary text-foreground">Esc</kbd> Close
          </span>
        </div>
      </div>
    </div>
  )
}
