"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { DashboardShell } from "@/components/dashboard/dashboard-shell"
import { OverviewContent } from "@/components/dashboard/views/overview-content"
import { AdsContent } from "@/components/dashboard/views/ads-content"
import { PersonalizationContent } from "@/components/dashboard/views/personalization-content"
import { EmailContent } from "@/components/dashboard/views/email-content"
import { SmsContent } from "@/components/dashboard/views/sms-content"
import { SupportContent } from "@/components/dashboard/views/support-content"
import { AnalyticsContent } from "@/components/dashboard/views/analytics-content"
import { ProductsContent } from "@/components/dashboard/views/products-content"
import { AutomationsContent } from "@/components/dashboard/views/automations-content"
import { CallAgentContent } from "@/components/dashboard/views/call-agent-content"

export type DashboardView =
  | "overview"
  | "ads"
  | "personalization"
  | "email"
  | "sms"
  | "support"
  | "call-agent"
  | "analytics"
  | "products"
  | "automations"

export default function DashboardPage() {
  const router = useRouter()
  const [activeView, setActiveView] = useState<DashboardView>("overview")
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null)

  useEffect(() => {
    const auth = localStorage.getItem("nexusai_authenticated")
    if (auth !== "true") {
      router.push("/login")
    } else {
      setIsAuthenticated(true)
    }
  }, [router])

  const renderContent = () => {
    switch (activeView) {
      case "overview":
        return <OverviewContent />
      case "ads":
        return <AdsContent />
      case "personalization":
        return <PersonalizationContent />
      case "email":
        return <EmailContent />
      case "sms":
        return <SmsContent />
      case "support":
        return <SupportContent />
      case "call-agent":
        return <CallAgentContent />
      case "analytics":
        return <AnalyticsContent />
      case "products":
        return <ProductsContent />
      case "automations":
        return <AutomationsContent />
      default:
        return <OverviewContent />
    }
  }

  // Show loading while checking auth
  if (isAuthenticated === null) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-accent/30 border-t-accent rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <DashboardShell activeView={activeView} onViewChange={setActiveView}>
      {renderContent()}
    </DashboardShell>
  )
}
