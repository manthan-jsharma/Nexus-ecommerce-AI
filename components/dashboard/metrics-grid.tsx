"use client"

import { DollarSign, ShoppingCart, Users, TrendingUp, ArrowUpRight, ArrowDownRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { type TimePeriod, mockDataByPeriod } from "./views/overview-content"

const getMetrics = (period: TimePeriod) => {
  const data = mockDataByPeriod[period]
  return [
    {
      label: "Total Revenue",
      value: data.revenue,
      change: data.revenueChange,
      trend: data.revenueChange.startsWith("+") ? "up" : "down",
      icon: DollarSign,
      description: "vs last period",
      sparkline:
        period === "7d"
          ? [40, 55, 45, 60, 50, 70, 65, 80, 75, 90]
          : period === "30d"
            ? [30, 35, 45, 50, 55, 60, 58, 65, 70, 75, 80, 85]
            : period === "90d"
              ? [20, 30, 35, 40, 50, 55, 60, 65, 70, 75, 80, 85, 88, 90]
              : [15, 25, 30, 40, 45, 55, 60, 70, 75, 80, 85, 92, 95, 100],
    },
    {
      label: "Orders",
      value: data.orders,
      change: data.ordersChange,
      trend: "up",
      icon: ShoppingCart,
      description: "vs last period",
      sparkline:
        period === "7d"
          ? [30, 45, 40, 55, 50, 60, 55, 70, 65, 75]
          : period === "30d"
            ? [25, 35, 40, 45, 55, 58, 62, 68, 72, 78, 82, 88]
            : [20, 28, 35, 42, 48, 55, 60, 68, 72, 78, 82, 88, 92, 95],
    },
    {
      label: "New Customers",
      value: data.customers,
      change: data.customersChange,
      trend: "up",
      icon: Users,
      description: "vs last period",
      sparkline:
        period === "7d"
          ? [20, 35, 30, 45, 40, 50, 45, 55, 50, 60]
          : period === "30d"
            ? [18, 25, 32, 38, 45, 50, 55, 60, 65, 70, 75, 80]
            : [15, 22, 28, 35, 42, 48, 55, 60, 68, 72, 78, 82, 88, 92],
    },
    {
      label: "Conversion Rate",
      value: data.conversion,
      change: data.conversionChange,
      trend: data.conversionChange.startsWith("+") ? "up" : "down",
      icon: TrendingUp,
      description: "vs last period",
      sparkline:
        period === "7d"
          ? [50, 55, 52, 48, 50, 45, 48, 46, 44, 42]
          : period === "30d"
            ? [42, 44, 46, 48, 50, 52, 54, 55, 56, 58, 59, 60]
            : [40, 42, 45, 48, 50, 52, 55, 58, 60, 62, 64, 66, 68, 70],
    },
  ]
}

interface MetricsGridProps {
  period?: TimePeriod
}

export function MetricsGrid({ period = "7d" }: MetricsGridProps) {
  const metrics = getMetrics(period)

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {metrics.map((metric) => (
        <div
          key={metric.label}
          className="glass-card rounded-xl p-5 hover:border-accent/30 transition-colors group cursor-pointer"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center group-hover:bg-accent/20 transition-colors">
              <metric.icon className="w-5 h-5 text-accent" />
            </div>
            <span
              className={cn(
                "flex items-center gap-1 text-sm font-medium",
                metric.trend === "up" ? "text-green-400" : "text-red-400",
              )}
            >
              {metric.trend === "up" ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
              {metric.change}
            </span>
          </div>

          <p className="text-2xl lg:text-3xl font-bold text-foreground mb-1">{metric.value}</p>
          <p className="text-sm text-muted-foreground mb-4">{metric.label}</p>

          {/* Mini Sparkline */}
          <div className="h-8 flex items-end gap-0.5">
            {metric.sparkline.map((value, i) => (
              <div
                key={i}
                className={cn(
                  "flex-1 rounded-t transition-all",
                  metric.trend === "up" ? "bg-green-400/50" : "bg-red-400/50",
                  i === metric.sparkline.length - 1 && (metric.trend === "up" ? "bg-green-400" : "bg-red-400"),
                )}
                style={{ height: `${value}%` }}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
