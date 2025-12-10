"use client"

import { MetricsGrid } from "./metrics-grid"
import { RevenueChart } from "./revenue-chart"
import { AIModulesStatus } from "./ai-modules-status"
import { RecentActivity } from "./recent-activity"
import { TopProducts } from "./top-products"
import { ChannelPerformance } from "./channel-performance"
import { AIInsights } from "./ai-insights"

export function DashboardContent() {
  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* Welcome Banner */}
      <div className="glass-card rounded-2xl p-6 lg:p-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-foreground mb-2">Welcome back, Steve</h1>
            <p className="text-muted-foreground">
              Your store is performing <span className="text-green-400 font-medium">23% better</span> than last week.
              Here's your AI-powered overview.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <select className="bg-secondary border border-border rounded-lg px-4 py-2 text-sm text-foreground">
              <option>Last 7 days</option>
              <option>Last 30 days</option>
              <option>Last 90 days</option>
              <option>This year</option>
            </select>
          </div>
        </div>
      </div>

      {/* AI Insights Banner */}
      <AIInsights />

      {/* Metrics Grid */}
      <MetricsGrid />

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <RevenueChart />
          <ChannelPerformance />
        </div>
        <div className="space-y-6">
          <AIModulesStatus />
          <TopProducts />
        </div>
      </div>

      {/* Recent Activity */}
      <RecentActivity />
    </div>
  )
}
