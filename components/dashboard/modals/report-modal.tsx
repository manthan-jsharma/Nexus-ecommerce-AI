"use client"

import { X, FileText, Download, Share2, TrendingUp, DollarSign, Users, ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ReportModal({
  isOpen,
  onClose,
  data,
}: { isOpen: boolean; onClose: () => void; data: Record<string, unknown> }) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-3xl glass-card rounded-2xl border border-border overflow-hidden">
        {/* Header */}
        <div className="p-4 border-b border-border flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center">
              <FileText className="w-5 h-5 text-accent" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Performance Report</h3>
              <p className="text-xs text-muted-foreground">Generated just now</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="bg-secondary">
              <Share2 className="w-4 h-4 mr-1" /> Share
            </Button>
            <Button variant="outline" size="sm" className="bg-secondary">
              <Download className="w-4 h-4 mr-1" /> Export
            </Button>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:text-foreground"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-6 max-h-[600px] overflow-y-auto">
          {/* Summary Cards */}
          <div className="grid grid-cols-4 gap-4 mb-6">
            {[
              { label: "Total Revenue", value: "$847,291", change: "+23.5%", icon: DollarSign },
              { label: "Orders", value: "12,847", change: "+18.2%", icon: ShoppingCart },
              { label: "Customers", value: "8,234", change: "+12.7%", icon: Users },
              { label: "Conversion", value: "4.28%", change: "+0.8%", icon: TrendingUp },
            ].map((stat) => (
              <div key={stat.label} className="p-4 rounded-xl bg-secondary">
                <stat.icon className="w-5 h-5 text-accent mb-2" />
                <p className="text-xl font-bold text-foreground">{stat.value}</p>
                <div className="flex items-center justify-between">
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                  <p className="text-xs text-green-400">{stat.change}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Chart Placeholder */}
          <div className="p-6 rounded-xl bg-secondary mb-6">
            <h4 className="font-semibold text-foreground mb-4">Revenue Over Time</h4>
            <div className="h-48 flex items-end gap-2">
              {Array.from({ length: 30 }, (_, i) => (
                <div
                  key={i}
                  className="flex-1 bg-accent/50 rounded-t hover:bg-accent transition-colors"
                  style={{ height: `${Math.random() * 100}%` }}
                />
              ))}
            </div>
            <div className="flex justify-between mt-2 text-xs text-muted-foreground">
              <span>Nov 11</span>
              <span>Nov 21</span>
              <span>Dec 1</span>
              <span>Dec 11</span>
            </div>
          </div>

          {/* Top Performers */}
          <div className="p-6 rounded-xl bg-secondary">
            <h4 className="font-semibold text-foreground mb-4">Top Performing Products</h4>
            <div className="space-y-3">
              {[
                { name: "Premium Wireless Headphones", revenue: "$369,877", units: 1234 },
                { name: "Smart Fitness Tracker", revenue: "$133,791", units: 892 },
                { name: "Eco-Friendly Water Bottle", revenue: "$119,716", units: 3421 },
                { name: "Organic Protein Powder", revenue: "$117,026", units: 2341 },
              ].map((product, i) => (
                <div key={product.name} className="flex items-center justify-between p-3 rounded-lg bg-background">
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-accent/20 text-accent text-xs flex items-center justify-center font-bold">
                      {i + 1}
                    </span>
                    <span className="text-foreground">{product.name}</span>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-foreground">{product.revenue}</p>
                    <p className="text-xs text-muted-foreground">{product.units} units</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-border">
          <Button className="w-full bg-accent text-accent-foreground" onClick={onClose}>
            Close Report
          </Button>
        </div>
      </div>
    </div>
  )
}
