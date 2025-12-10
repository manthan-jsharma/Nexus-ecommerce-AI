"use client"

import { useState, createContext, useContext } from "react"
import { MetricsGrid } from "../metrics-grid"
import { RevenueChart } from "../revenue-chart"
import { AIModulesStatus } from "../ai-modules-status"
import { RecentActivity } from "../recent-activity"
import { TopProducts } from "../top-products"
import { ChannelPerformance } from "../channel-performance"
import { AIInsights } from "../ai-insights"
import { cn } from "@/lib/utils"

export type TimePeriod = "7d" | "30d" | "90d" | "1y"

interface TimeContextType {
  period: TimePeriod
  setPeriod: (p: TimePeriod) => void
}

export const TimeContext = createContext<TimeContextType>({ period: "7d", setPeriod: () => {} })
export const useTimePeriod = () => useContext(TimeContext)

// Mock data for different time periods
export const mockDataByPeriod: Record<
  TimePeriod,
  {
    revenue: string
    revenueChange: string
    orders: string
    ordersChange: string
    customers: string
    customersChange: string
    conversion: string
    conversionChange: string
    performanceText: string
  }
> = {
  "7d": {
    revenue: "$847,291",
    revenueChange: "+23.5%",
    orders: "12,847",
    ordersChange: "+18.2%",
    customers: "3,294",
    customersChange: "+12.7%",
    conversion: "4.28%",
    conversionChange: "-0.3%",
    performanceText: "23% better",
  },
  "30d": {
    revenue: "$3,284,521",
    revenueChange: "+31.2%",
    orders: "48,291",
    ordersChange: "+25.8%",
    customers: "12,847",
    customersChange: "+19.4%",
    conversion: "4.52%",
    conversionChange: "+0.4%",
    performanceText: "31% better",
  },
  "90d": {
    revenue: "$9,847,123",
    revenueChange: "+28.7%",
    orders: "142,847",
    ordersChange: "+22.1%",
    customers: "38,291",
    customersChange: "+24.8%",
    conversion: "4.41%",
    conversionChange: "+0.2%",
    performanceText: "28% better",
  },
  "1y": {
    revenue: "$42,847,291",
    revenueChange: "+45.3%",
    orders: "584,291",
    ordersChange: "+38.7%",
    customers: "148,234",
    customersChange: "+52.1%",
    conversion: "4.67%",
    conversionChange: "+0.8%",
    performanceText: "45% better",
  },
}

export function OverviewContent() {
  const [period, setPeriod] = useState<TimePeriod>("7d")
  const data = mockDataByPeriod[period]

  const periodLabels: Record<TimePeriod, string> = {
    "7d": "Last 7 days",
    "30d": "Last 30 days",
    "90d": "Last 90 days",
    "1y": "This year",
  }

  return (
    <TimeContext.Provider value={{ period, setPeriod }}>
      <div className="p-4 lg:p-6 space-y-6">
        {/* Welcome Banner */}
        <div className="glass-card rounded-2xl p-6 lg:p-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h1 className="text-2xl lg:text-3xl font-bold text-foreground mb-2">Welcome back, Steve</h1>
              <p className="text-muted-foreground">
                Your store is performing <span className="text-green-400 font-medium">{data.performanceText}</span> than
                last period. Here&apos;s your AI-powered overview.
              </p>
            </div>
            <div className="flex items-center gap-2">
              {(["7d", "30d", "90d", "1y"] as TimePeriod[]).map((p) => (
                <button
                  key={p}
                  onClick={() => setPeriod(p)}
                  className={cn(
                    "px-4 py-2 text-sm rounded-lg transition-all",
                    period === p
                      ? "bg-accent text-accent-foreground"
                      : "bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/80",
                  )}
                >
                  {periodLabels[p]}
                </button>
              ))}
            </div>
          </div>
        </div>

        <AIInsights />
        <MetricsGrid period={period} />

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <RevenueChart period={period} />
            <ChannelPerformance period={period} />
          </div>
          <div className="space-y-6">
            <AIModulesStatus />
            <TopProducts period={period} />
          </div>
        </div>

        <RecentActivity />
      </div>
    </TimeContext.Provider>
  )
}
