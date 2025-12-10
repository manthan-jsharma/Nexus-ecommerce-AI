"use client";

import type React from "react";
import { useState, useEffect, useMemo } from "react";
import { cn } from "@/lib/utils";
import {
  TrendingUp,
  DollarSign,
  Users,
  ShoppingCart,
  Eye,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  PieChart,
  Plus,
  FileText,
} from "lucide-react";
import { useModal } from "../modals/modal-provider";
import { Button } from "@/components/ui/button";

// --- Data Constants ---
const kpiData = [
  {
    label: "Total Revenue",
    value: "$847,291",
    change: "+23.5%",
    trend: "up",
    icon: DollarSign,
  },
  {
    label: "Visitors",
    value: "284,521",
    change: "+18.2%",
    trend: "up",
    icon: Users,
  },
  {
    label: "Conversion Rate",
    value: "4.28%",
    change: "+0.8%",
    trend: "up",
    icon: TrendingUp,
  },
  {
    label: "Avg. Order Value",
    value: "$89.40",
    change: "-2.1%",
    trend: "down",
    icon: ShoppingCart,
  },
  {
    label: "Page Views",
    value: "1.2M",
    change: "+31%",
    trend: "up",
    icon: Eye,
  },
  {
    label: "Avg. Session",
    value: "4m 32s",
    change: "+12%",
    trend: "up",
    icon: Clock,
  },
];

const trafficSources = [
  {
    source: "Organic Search",
    visitors: "98,421",
    percentage: 34.6,
    color: "#D4AF37",
  },
  {
    source: "Paid Ads",
    visitors: "67,234",
    percentage: 23.6,
    color: "#3B82F6",
  },
  {
    source: "Social Media",
    visitors: "54,892",
    percentage: 19.3,
    color: "#10B981",
  },
  { source: "Email", visitors: "38,291", percentage: 13.5, color: "#F59E0B" },
  { source: "Direct", visitors: "25,683", percentage: 9.0, color: "#8B5CF6" },
];

const revenueByChannel = [
  { channel: "Website", revenue: "$524,891", orders: 5892, aov: "$89.10" },
  { channel: "Mobile App", revenue: "$189,234", orders: 2134, aov: "$88.70" },
  { channel: "Marketplace", revenue: "$98,421", orders: 1247, aov: "$78.90" },
  {
    channel: "Social Commerce",
    revenue: "$34,745",
    orders: 412,
    aov: "$84.30",
  },
];

// --- Helper Functions ---
const generateHourlyData = (timeframe: string) => {
  const seed =
    timeframe === "24h"
      ? 1
      : timeframe === "7d"
      ? 2
      : timeframe === "30d"
      ? 3
      : 4;
  return Array.from({ length: 24 }, (_, i) => ({
    hour: i,
    visitors: Math.floor((Math.sin(i * seed) + 2) * 2000 + seed * 500 + i * 50),
    conversions: Math.floor((Math.sin(i * seed) + 2) * 80 + seed * 20),
  }));
};

export function AnalyticsContent() {
  const [timeframe, setTimeframe] = useState("7d");
  const [isMounted, setIsMounted] = useState(false);

  const { openModal } = useModal();

  // Generate data based on timeframe
  const hourlyData = useMemo(() => generateHourlyData(timeframe), [timeframe]);
  const maxVisitors = Math.max(...hourlyData.map((d) => d.visitors)) || 1;

  // Trigger animation after mount
  useEffect(() => {
    setIsMounted(false);
    const timer = setTimeout(() => setIsMounted(true), 100);
    return () => clearTimeout(timer);
  }, [timeframe]);

  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Analytics Overview
          </h1>
          <p className="text-muted-foreground">
            Real-time insights powered by AI
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            className="bg-accent text-accent-foreground hover:bg-accent/90 mr-2"
            onClick={() => openModal("new-item", { type: "Report" })}
          >
            <Plus className="w-4 h-4 mr-1" />
            New Report
          </Button>
          {["24h", "7d", "30d", "90d"].map((t) => (
            <button
              key={t}
              onClick={() => setTimeframe(t)}
              className={cn(
                "px-3 py-1.5 text-sm rounded-lg transition-colors",
                timeframe === t
                  ? "bg-accent text-accent-foreground"
                  : "bg-secondary text-muted-foreground hover:text-foreground"
              )}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {kpiData.map((kpi) => (
          <div key={kpi.label} className="glass-card rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <kpi.icon className="w-5 h-5 text-accent" />
              <span
                className={cn(
                  "flex items-center gap-1 text-xs font-medium",
                  kpi.trend === "up" ? "text-green-400" : "text-red-400"
                )}
              >
                {kpi.trend === "up" ? (
                  <ArrowUpRight className="w-3 h-3" />
                ) : (
                  <ArrowDownRight className="w-3 h-3" />
                )}
                {kpi.change}
              </span>
            </div>
            <p className="text-xl font-bold text-foreground">{kpi.value}</p>
            <p className="text-xs text-muted-foreground">{kpi.label}</p>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Traffic Sources */}
        <div className="glass-card rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-foreground">
                Traffic Sources
              </h3>
              <p className="text-sm text-muted-foreground">
                Where your visitors come from
              </p>
            </div>
            <PieChart className="w-5 h-5 text-muted-foreground" />
          </div>

          <div className="flex items-center gap-8">
            {/* Donut Chart */}
            <div className="relative w-32 h-32 shrink-0">
              <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                {
                  trafficSources.reduce(
                    (acc, source) => {
                      const offset = acc.offset;
                      const circumference = 2 * Math.PI * 35;
                      // Use simpler animation logic based on isMounted
                      const targetDash =
                        (source.percentage / 100) * circumference;
                      const dash = isMounted ? targetDash : 0;

                      acc.elements.push(
                        <circle
                          key={source.source}
                          cx="50"
                          cy="50"
                          r="35"
                          fill="none"
                          stroke={source.color}
                          strokeWidth="12"
                          strokeDasharray={`${dash} ${circumference - dash}`}
                          strokeDashoffset={-offset}
                          className="transition-all duration-1000 ease-out"
                        />
                      );
                      acc.offset += (source.percentage / 100) * circumference;
                      return acc;
                    },
                    { elements: [] as React.ReactNode[], offset: 0 }
                  ).elements
                }
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <p className="text-lg font-bold text-foreground">284K</p>
                  <p className="text-xs text-muted-foreground">Visitors</p>
                </div>
              </div>
            </div>

            {/* Legend */}
            <div className="flex-1 space-y-3">
              {trafficSources.map((source) => (
                <div
                  key={source.source}
                  className="flex items-center justify-between"
                >
                  <div className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-full transition-transform duration-500"
                      style={{
                        backgroundColor: source.color,
                        transform: isMounted ? "scale(1)" : "scale(0)",
                      }}
                    />
                    <span className="text-sm text-foreground">
                      {source.source}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-medium text-foreground">
                      {isMounted ? source.percentage : 0}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Real-time Activity */}
        <div className="glass-card rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-foreground">
                Real-time Activity
              </h3>
              <p className="text-sm text-muted-foreground">
                Visitors in last 24 hours
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-sm text-green-400 font-medium">
                847 online now
              </span>
            </div>
          </div>

          <div className="h-40 flex items-end gap-1">
            {hourlyData.map((data, i) => {
              const heightPercentage = (data.visitors / maxVisitors) * 100;
              return (
                <div
                  key={i}
                  className="flex-1 flex flex-col items-center gap-1 group relative h-full justify-end"
                >
                  {/* FIX: Changed color to bg-primary to ensure visibility. 
                      Added min-h-[4px] so very small values are still visible hints */}
                  <div
                    className="w-full rounded-t bg-primary/80 hover:bg-primary transition-all duration-500 ease-out cursor-pointer min-h-[4px]"
                    style={{
                      height: isMounted ? `${heightPercentage}%` : "0%",
                      transitionDelay: `${i * 10}ms`,
                    }}
                  />
                  {/* Tooltip */}
                  <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 px-2 py-1 bg-popover border border-border rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10 shadow-md">
                    <p className="font-medium text-popover-foreground">
                      {data.visitors.toLocaleString()} visitors
                    </p>
                    <p className="text-muted-foreground">{i}:00</p>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="flex justify-between mt-2">
            <span className="text-xs text-muted-foreground">12 AM</span>
            <span className="text-xs text-muted-foreground">6 AM</span>
            <span className="text-xs text-muted-foreground">12 PM</span>
            <span className="text-xs text-muted-foreground">6 PM</span>
            <span className="text-xs text-muted-foreground">Now</span>
          </div>
        </div>
      </div>

      {/* Revenue by Channel */}
      <div className="glass-card rounded-xl overflow-hidden">
        <div className="p-5 border-b border-border flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-foreground">
              Revenue by Channel
            </h3>
            <p className="text-sm text-muted-foreground">
              Performance breakdown across sales channels
            </p>
          </div>
          <Button
            size="sm"
            variant="outline"
            className="bg-transparent"
            onClick={() => openModal("view-report", { type: "Channel Report" })}
          >
            <FileText className="w-4 h-4 mr-1" />
            Export Report
          </Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">
                  Channel
                </th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">
                  Revenue
                </th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">
                  Orders
                </th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">
                  AOV
                </th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">
                  Share
                </th>
              </tr>
            </thead>
            <tbody>
              {revenueByChannel.map((channel) => {
                const share =
                  (Number.parseFloat(channel.revenue.replace(/[$,]/g, "")) /
                    847291) *
                  100;
                return (
                  <tr
                    key={channel.channel}
                    className="border-b border-border hover:bg-secondary/30 transition-colors cursor-pointer"
                    onClick={() =>
                      openModal("view-report", { channel: channel.channel })
                    }
                  >
                    <td className="p-4">
                      <span className="font-medium text-foreground">
                        {channel.channel}
                      </span>
                    </td>
                    <td className="p-4 text-foreground">{channel.revenue}</td>
                    <td className="p-4 text-foreground">
                      {channel.orders.toLocaleString()}
                    </td>
                    <td className="p-4 text-foreground">{channel.aov}</td>
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-24 h-2 bg-secondary rounded-full overflow-hidden">
                          <div
                            className="h-full bg-primary rounded-full transition-all duration-1000 ease-out"
                            style={{ width: `${share}%` }}
                          />
                        </div>
                        <span className="text-sm text-muted-foreground">
                          {share.toFixed(1)}%
                        </span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
