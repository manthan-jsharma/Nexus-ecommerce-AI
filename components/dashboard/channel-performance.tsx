"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { cn } from "@/lib/utils"
import type { TimePeriod } from "./views/overview-content"

const channelDataByPeriod: Record<TimePeriod, { name: string; revenue: number; percentage: number; color: string }[]> =
  {
    "7d": [
      { name: "Email", revenue: 285000, percentage: 34, color: "bg-blue-400" },
      { name: "Paid Ads", revenue: 260000, percentage: 31, color: "bg-amber-400" },
      { name: "Organic", revenue: 168000, percentage: 20, color: "bg-green-400" },
      { name: "SMS", revenue: 84000, percentage: 10, color: "bg-rose-400" },
      { name: "Referral", revenue: 50291, percentage: 5, color: "bg-purple-400" },
    ],
    "30d": [
      { name: "Email", revenue: 1118000, percentage: 34, color: "bg-blue-400" },
      { name: "Paid Ads", revenue: 985000, percentage: 30, color: "bg-amber-400" },
      { name: "Organic", revenue: 722000, percentage: 22, color: "bg-green-400" },
      { name: "SMS", revenue: 295000, percentage: 9, color: "bg-rose-400" },
      { name: "Referral", revenue: 164521, percentage: 5, color: "bg-purple-400" },
    ],
    "90d": [
      { name: "Email", revenue: 3350000, percentage: 34, color: "bg-blue-400" },
      { name: "Paid Ads", revenue: 2855000, percentage: 29, color: "bg-amber-400" },
      { name: "Organic", revenue: 2166000, percentage: 22, color: "bg-green-400" },
      { name: "SMS", revenue: 984000, percentage: 10, color: "bg-rose-400" },
      { name: "Referral", revenue: 492123, percentage: 5, color: "bg-purple-400" },
    ],
    "1y": [
      { name: "Email", revenue: 15000000, percentage: 35, color: "bg-blue-400" },
      { name: "Paid Ads", revenue: 12854000, percentage: 30, color: "bg-amber-400" },
      { name: "Organic", revenue: 8570000, percentage: 20, color: "bg-green-400" },
      { name: "SMS", revenue: 4285000, percentage: 10, color: "bg-rose-400" },
      { name: "Referral", revenue: 2138291, percentage: 5, color: "bg-purple-400" },
    ],
  }

const totalByPeriod: Record<TimePeriod, string> = {
  "7d": "$847k",
  "30d": "$3.28M",
  "90d": "$9.85M",
  "1y": "$42.8M",
}

interface ChannelPerformanceProps {
  period?: TimePeriod
}

export function ChannelPerformance({ period = "7d" }: ChannelPerformanceProps) {
  const [hoveredChannel, setHoveredChannel] = useState<string | null>(null)
  const [animatedPercentages, setAnimatedPercentages] = useState<number[]>([])

  const channels = channelDataByPeriod[period]
  const total = totalByPeriod[period]

  useEffect(() => {
    setAnimatedPercentages(channels.map(() => 0))
    const timer = setTimeout(() => {
      setAnimatedPercentages(channels.map((c) => c.percentage))
    }, 50)
    return () => clearTimeout(timer)
  }, [period, channels])

  return (
    <div className="glass-card rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Channel Performance</h3>
          <p className="text-sm text-muted-foreground">Revenue attribution by channel</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Donut Chart Visual with animation */}
        <div className="flex items-center justify-center">
          <div className="relative w-48 h-48">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
              {
                channels.reduce(
                  (acc, channel, index) => {
                    const startAngle = acc.currentAngle
                    const angle = ((animatedPercentages[index] || 0) / 100) * 360
                    const endAngle = startAngle + angle

                    const startRad = (startAngle * Math.PI) / 180
                    const endRad = (endAngle * Math.PI) / 180

                    const x1 = 50 + 40 * Math.cos(startRad)
                    const y1 = 50 + 40 * Math.sin(startRad)
                    const x2 = 50 + 40 * Math.cos(endRad)
                    const y2 = 50 + 40 * Math.sin(endRad)

                    const largeArc = angle > 180 ? 1 : 0

                    const pathData = `M 50 50 L ${x1} ${y1} A 40 40 0 ${largeArc} 1 ${x2} ${y2} Z`

                    acc.paths.push(
                      <path
                        key={channel.name}
                        d={pathData}
                        className={cn(
                          channel.color.replace("bg-", "fill-"),
                          "transition-all duration-500",
                          hoveredChannel && hoveredChannel !== channel.name ? "opacity-30" : "opacity-100",
                        )}
                        onMouseEnter={() => setHoveredChannel(channel.name)}
                        onMouseLeave={() => setHoveredChannel(null)}
                      />,
                    )
                    acc.currentAngle = endAngle
                    return acc
                  },
                  { paths: [] as React.ReactNode[], currentAngle: 0 },
                ).paths
              }
              <circle cx="50" cy="50" r="25" className="fill-card" />
            </svg>

            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <p className="text-2xl font-bold text-foreground">{total}</p>
              <p className="text-xs text-muted-foreground">Total Revenue</p>
            </div>
          </div>
        </div>

        {/* Legend */}
        <div className="space-y-4">
          {channels.map((channel) => (
            <div
              key={channel.name}
              className={cn(
                "flex items-center gap-4 p-3 rounded-lg transition-colors cursor-pointer",
                hoveredChannel === channel.name ? "bg-secondary" : "hover:bg-secondary/50",
              )}
              onMouseEnter={() => setHoveredChannel(channel.name)}
              onMouseLeave={() => setHoveredChannel(null)}
            >
              <div className={cn("w-3 h-3 rounded-full", channel.color)} />
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">{channel.name}</p>
                <p className="text-xs text-muted-foreground">
                  $
                  {channel.revenue >= 1000000
                    ? `${(channel.revenue / 1000000).toFixed(1)}M`
                    : `${(channel.revenue / 1000).toFixed(0)}k`}{" "}
                  revenue
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-foreground">{channel.percentage}%</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
