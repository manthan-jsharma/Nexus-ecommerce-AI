"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import type { TimePeriod } from "./views/overview-content";

const chartDataByPeriod: Record<
  TimePeriod,
  { label: string; revenue: number; orders: number }[]
> = {
  "7d": [
    { label: "Mon", revenue: 95000, orders: 1850 },
    { label: "Tue", revenue: 102000, orders: 1980 },
    { label: "Wed", revenue: 98000, orders: 1920 },
    { label: "Thu", revenue: 115000, orders: 2240 },
    { label: "Fri", revenue: 142000, orders: 2780 },
    { label: "Sat", revenue: 168000, orders: 3280 },
    { label: "Sun", revenue: 127291, orders: 2487 },
  ],
  "30d": [
    { label: "Week 1", revenue: 680000, orders: 13280 },
    { label: "Week 2", revenue: 720000, orders: 14060 },
    { label: "Week 3", revenue: 890000, orders: 17380 },
    { label: "Week 4", revenue: 994521, orders: 19420 },
  ],
  "90d": [
    { label: "Month 1", revenue: 2800000, orders: 54680 },
    { label: "Month 2", revenue: 3200000, orders: 62480 },
    { label: "Month 3", revenue: 3847123, orders: 75140 },
  ],
  "1y": [
    { label: "Jan", revenue: 2500000, orders: 48830 },
    { label: "Feb", revenue: 2800000, orders: 54680 },
    { label: "Mar", revenue: 3100000, orders: 60540 },
    { label: "Apr", revenue: 3400000, orders: 66400 },
    { label: "May", revenue: 3200000, orders: 62480 },
    { label: "Jun", revenue: 3600000, orders: 70290 },
    { label: "Jul", revenue: 3900000, orders: 76150 },
    { label: "Aug", revenue: 3700000, orders: 72250 },
    { label: "Sep", revenue: 4100000, orders: 80050 },
    { label: "Oct", revenue: 4400000, orders: 85910 },
    { label: "Nov", revenue: 4800000, orders: 93720 },
    { label: "Dec", revenue: 5347291, orders: 104410 },
  ],
};

const summaryByPeriod: Record<
  TimePeriod,
  { total: string; aov: string; growth: string }
> = {
  "7d": { total: "$847,291", aov: "$65.90", growth: "+23.5%" },
  "30d": { total: "$3.28M", aov: "$68.20", growth: "+31.2%" },
  "90d": { total: "$9.85M", aov: "$69.10", growth: "+28.7%" },
  "1y": { total: "$42.85M", aov: "$73.40", growth: "+45.3%" },
};

interface RevenueChartProps {
  period?: TimePeriod;
}

export function RevenueChart({ period = "7d" }: RevenueChartProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [activeMetric, setActiveMetric] = useState<"revenue" | "orders">(
    "revenue"
  );

  // FIX: Track mounted state instead of calculating heights in JS
  const [isMounted, setIsMounted] = useState(false);

  const chartData = chartDataByPeriod[period];
  const summary = summaryByPeriod[period];
  const maxRevenue = Math.max(...chartData.map((d) => d.revenue));
  const maxOrders = Math.max(...chartData.map((d) => d.orders));

  useEffect(() => {
    setIsMounted(false);
    const timer = setTimeout(() => setIsMounted(true), 100);
    return () => clearTimeout(timer);
  }, [period, activeMetric]);

  return (
    <div className="glass-card rounded-xl p-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">
            Revenue Overview
          </h3>
          <p className="text-sm text-muted-foreground">
            {period === "7d"
              ? "Daily"
              : period === "30d"
              ? "Weekly"
              : period === "90d"
              ? "Monthly"
              : "Monthly"}{" "}
            revenue and order trends
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveMetric("revenue")}
            className={cn(
              "px-3 py-1.5 text-sm rounded-lg transition-colors",
              activeMetric === "revenue"
                ? "bg-accent text-accent-foreground"
                : "bg-secondary text-muted-foreground hover:text-foreground"
            )}
          >
            Revenue
          </button>
          <button
            onClick={() => setActiveMetric("orders")}
            className={cn(
              "px-3 py-1.5 text-sm rounded-lg transition-colors",
              activeMetric === "orders"
                ? "bg-accent text-accent-foreground"
                : "bg-secondary text-muted-foreground hover:text-foreground"
            )}
          >
            Orders
          </button>
        </div>
      </div>

      {/* Chart */}
      <div className="h-64 flex items-end gap-2 relative">
        {/* Bars with animation */}
        <div className="flex-1 flex items-end gap-2 h-full">
          {chartData.map((data, index) => {
            const value =
              activeMetric === "revenue" ? data.revenue : data.orders;
            const max = activeMetric === "revenue" ? maxRevenue : maxOrders;
            const heightPercentage = (value / max) * 100;

            return (
              <div
                key={data.label}
                className="flex-1 flex flex-col items-center gap-2 group cursor-pointer h-full justify-end"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Tooltip */}
                {hoveredIndex === index && (
                  <div className="absolute bottom-full mb-2 px-3 py-2 bg-popover border border-border rounded-lg shadow-lg z-10">
                    <p className="text-sm font-semibold text-foreground">
                      {activeMetric === "revenue"
                        ? `$${data.revenue.toLocaleString()}`
                        : data.orders.toLocaleString()}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {activeMetric === "revenue"
                        ? `${data.orders.toLocaleString()} orders`
                        : `Revenue: $${(data.revenue / 1000).toFixed(0)}k`}
                    </p>
                  </div>
                )}

                {/* Bar with animation */}
                {/* FIX: Changed color to bg-primary/80 and added min-h-[4px] */}
                <div
                  className={cn(
                    "w-full rounded-t transition-all duration-500 ease-out min-h-[4px]",
                    hoveredIndex === index ? "bg-primary" : "bg-primary/80"
                  )}
                  style={{
                    height: isMounted ? `${heightPercentage}%` : "0%",
                    transitionDelay: `${index * 50}ms`,
                  }}
                />

                {/* Label */}
                <span className="text-xs text-muted-foreground">
                  {data.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-border">
        <div>
          <p className="text-sm text-muted-foreground">Total Revenue</p>
          <p className="text-xl font-bold text-foreground">{summary.total}</p>
        </div>
        <div>
          <p className="text-sm text-muted-foreground">Avg. Order Value</p>
          <p className="text-xl font-bold text-foreground">{summary.aov}</p>
        </div>
        <div>
          <p className="text-sm text-muted-foreground">Growth Rate</p>
          <p className="text-xl font-bold text-green-400">{summary.growth}</p>
        </div>
      </div>
    </div>
  );
}
