"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { DashboardSidebar } from "./dashboard-sidebar"
import { DashboardHeader } from "./dashboard-header"
import { ModalProvider } from "./modals/modal-provider"
import { SearchModal } from "./modals/search-modal"
import type { DashboardView } from "@/app/dashboard/page"

interface DashboardShellProps {
  children: React.ReactNode
  activeView: DashboardView
  onViewChange: (view: DashboardView) => void
}

export function DashboardShell({ children, activeView, onViewChange }: DashboardShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [searchOpen, setSearchOpen] = useState(false)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault()
        setSearchOpen(true)
      }
      if (e.key === "Escape") {
        setSearchOpen(false)
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

  return (
    <ModalProvider>
      <div className="min-h-screen bg-background flex">
        <DashboardSidebar
          isOpen={sidebarOpen}
          onToggle={() => setSidebarOpen(!sidebarOpen)}
          activeView={activeView}
          onViewChange={onViewChange}
        />
        <div className="flex-1 flex flex-col min-h-screen">
          <DashboardHeader
            onMenuClick={() => setSidebarOpen(!sidebarOpen)}
            activeView={activeView}
            onViewChange={onViewChange}
          />
          <main className="flex-1 overflow-auto">{children}</main>
        </div>
      </div>

      {/* Global search modal with navigation */}
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} onNavigate={onViewChange} />
    </ModalProvider>
  )
}
