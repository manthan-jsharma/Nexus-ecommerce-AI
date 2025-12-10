"use client"

import { ArrowUpRight, ArrowDownRight } from "lucide-react"
import { cn } from "@/lib/utils"
import type { TimePeriod } from "./views/overview-content"

const productsByPeriod: Record<
  TimePeriod,
  { name: string; sku: string; revenue: string; units: number; change: string; trend: "up" | "down" }[]
> = {
  "7d": [
    { name: "Premium Wireless Earbuds", sku: "PWE-001", revenue: "$45,230", units: 892, change: "+23%", trend: "up" },
    { name: "Smart Fitness Tracker", sku: "SFT-042", revenue: "$38,120", units: 634, change: "+18%", trend: "up" },
    { name: "Organic Skincare Set", sku: "OSS-078", revenue: "$31,890", units: 478, change: "+12%", trend: "up" },
    { name: "Portable Power Bank", sku: "PPB-156", revenue: "$24,650", units: 1234, change: "-5%", trend: "down" },
    { name: "Bamboo Water Bottle", sku: "BWB-089", revenue: "$18,940", units: 947, change: "+8%", trend: "up" },
  ],
  "30d": [
    { name: "Premium Wireless Earbuds", sku: "PWE-001", revenue: "$189,420", units: 3568, change: "+31%", trend: "up" },
    { name: "Smart Fitness Tracker", sku: "SFT-042", revenue: "$156,890", units: 2614, change: "+24%", trend: "up" },
    { name: "Organic Skincare Set", sku: "OSS-078", revenue: "$142,340", units: 2134, change: "+19%", trend: "up" },
    { name: "Bamboo Water Bottle", sku: "BWB-089", revenue: "$98,760", units: 4938, change: "+15%", trend: "up" },
    { name: "Portable Power Bank", sku: "PPB-156", revenue: "$87,230", units: 4362, change: "+3%", trend: "up" },
  ],
  "90d": [
    {
      name: "Premium Wireless Earbuds",
      sku: "PWE-001",
      revenue: "$567,890",
      units: 10678,
      change: "+28%",
      trend: "up",
    },
    { name: "Smart Fitness Tracker", sku: "SFT-042", revenue: "$489,230", units: 8154, change: "+22%", trend: "up" },
    { name: "Organic Skincare Set", sku: "OSS-078", revenue: "$412,670", units: 6190, change: "+17%", trend: "up" },
    { name: "Bamboo Water Bottle", sku: "BWB-089", revenue: "$298,450", units: 14923, change: "+21%", trend: "up" },
    { name: "Designer Sunglasses", sku: "DSG-234", revenue: "$267,890", units: 1410, change: "+9%", trend: "up" },
  ],
  "1y": [
    {
      name: "Premium Wireless Earbuds",
      sku: "PWE-001",
      revenue: "$2.4M",
      units: 45230,
      change: "+45%",
      trend: "up",
    },
    { name: "Smart Fitness Tracker", sku: "SFT-042", revenue: "$1.9M", units: 31680, change: "+38%", trend: "up" },
    { name: "Organic Skincare Set", sku: "OSS-078", revenue: "$1.6M", units: 24120, change: "+32%", trend: "up" },
    { name: "Bamboo Water Bottle", sku: "BWB-089", revenue: "$1.2M", units: 59870, change: "+52%", trend: "up" },
    { name: "Designer Sunglasses", sku: "DSG-234", revenue: "$980K", units: 5160, change: "+18%", trend: "up" },
  ],
}

interface TopProductsProps {
  period?: TimePeriod
}

export function TopProducts({ period = "7d" }: TopProductsProps) {
  const products = productsByPeriod[period]

  return (
    <div className="glass-card rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Top Products</h3>
          <p className="text-sm text-muted-foreground">Best performers this period</p>
        </div>
        <button className="text-sm text-accent hover:underline">View All</button>
      </div>

      <div className="space-y-3">
        {products.map((product, index) => (
          <div
            key={product.sku}
            className="flex items-center gap-4 p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors cursor-pointer"
          >
            <div className="w-10 h-10 rounded-lg bg-background flex items-center justify-center text-muted-foreground font-bold text-sm">
              {index + 1}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">{product.name}</p>
              <p className="text-xs text-muted-foreground">
                {product.units.toLocaleString()} units · {product.sku}
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm font-semibold text-foreground">{product.revenue}</p>
              <span
                className={cn(
                  "text-xs font-medium flex items-center justify-end gap-1",
                  product.trend === "up" ? "text-green-400" : "text-red-400",
                )}
              >
                {product.trend === "up" ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                {product.change}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
