"use client"

import { Button } from "@/components/ui/button"
import { Menu, Search, Bell, Plus, Sparkles, Command } from "lucide-react"
import type { DashboardView } from "@/app/dashboard/page"
import { useModal } from "./modals/modal-provider"

const viewTitles: Record<DashboardView, { title: string; action: string; modalType: string }> = {
  overview: { title: "Dashboard Overview", action: "New Campaign", modalType: "new-campaign" },
  ads: { title: "AI Ads Manager", action: "Create Ad", modalType: "new-ad" },
  personalization: { title: "Personalization Engine", action: "New Segment", modalType: "segments" },
  email: { title: "Email Flows", action: "New Flow", modalType: "new-flow" },
  sms: { title: "SMS Campaigns", action: "New SMS", modalType: "new-sms" },
  support: { title: "AI Support Center", action: "New Ticket", modalType: "new-ticket" },
  "call-agent": { title: "AI Call Agent", action: "New Script", modalType: "new-workflow" },
  analytics: { title: "Analytics Hub", action: "New Report", modalType: "new-report" },
  products: { title: "Product Intelligence", action: "Add Product", modalType: "add-product" },
  automations: { title: "Automation Builder", action: "New Workflow", modalType: "new-workflow" },
}

interface DashboardHeaderProps {
  onMenuClick: () => void
  activeView: DashboardView
  onViewChange: (view: DashboardView) => void
}

export function DashboardHeader({ onMenuClick, activeView, onViewChange }: DashboardHeaderProps) {
  const { title, action, modalType } = viewTitles[activeView]
  const { openModal } = useModal()

  const handleSearchClick = () => {
    // Dispatch custom event to open search in shell
    window.dispatchEvent(new KeyboardEvent("keydown", { key: "k", metaKey: true }))
  }

  return (
    <header className="h-16 border-b border-border bg-card/50 backdrop-blur-xl flex items-center justify-between px-4 lg:px-6 sticky top-0 z-40">
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="lg:hidden w-10 h-10 rounded-lg bg-secondary flex items-center justify-center text-foreground"
        >
          <Menu className="w-5 h-5" />
        </button>

        <h1 className="text-lg font-semibold text-foreground hidden sm:block">{title}</h1>

        <button onClick={handleSearchClick} className="relative hidden md:flex items-center">
          <Search className="absolute left-3 w-4 h-4 text-muted-foreground" />
          <div className="pl-10 pr-12 py-2.5 w-64 lg:w-80 bg-secondary border border-border rounded-lg text-left text-sm text-muted-foreground hover:border-accent/50 transition-colors">
            Search anything...
          </div>
          <div className="absolute right-3 flex items-center gap-1">
            <kbd className="px-1.5 py-0.5 text-xs rounded bg-background border border-border">
              <Command className="w-3 h-3 inline" />
            </kbd>
            <kbd className="px-1.5 py-0.5 text-xs rounded bg-background border border-border">K</kbd>
          </div>
        </button>
      </div>

      <div className="flex items-center gap-3">
        <Button
          variant="outline"
          onClick={() => openModal("ask-ai")}
          className="hidden sm:flex items-center gap-2 bg-accent/10 border-accent/30 text-accent hover:bg-accent/20"
        >
          <Sparkles className="w-4 h-4" />
          Ask AI
        </Button>

        <Button
          onClick={() => openModal(modalType as never)}
          className="bg-accent text-accent-foreground hover:bg-accent/90"
        >
          <Plus className="w-4 h-4 mr-2" />
          <span className="hidden sm:inline">{action}</span>
        </Button>

        <button
          onClick={() => openModal("notifications")}
          className="relative w-10 h-10 rounded-lg bg-secondary flex items-center justify-center text-foreground hover:bg-secondary/80 transition-colors"
        >
          <Bell className="w-5 h-5" />
          <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-red-500 text-white text-xs flex items-center justify-center">
            3
          </span>
        </button>
      </div>
    </header>
  )
}
