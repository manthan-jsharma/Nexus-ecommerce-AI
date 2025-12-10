"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import {
  Package,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  Star,
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
  Search,
  Filter,
  Zap,
} from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

const products = [
  {
    id: 1,
    name: "Premium Wireless Headphones",
    sku: "WH-PRO-001",
    price: "$299.99",
    stock: 847,
    sales: 1234,
    revenue: "$369,877",
    trend: "up",
    trendValue: "+23%",
    rating: 4.8,
    views: "45.2K",
    image: "/diverse-people-listening-headphones.png",
    aiInsight: "Trending product - consider increasing ad spend",
  },
  {
    id: 2,
    name: "Smart Fitness Tracker",
    sku: "FT-SM-002",
    price: "$149.99",
    stock: 234,
    sales: 892,
    revenue: "$133,791",
    trend: "up",
    trendValue: "+18%",
    rating: 4.6,
    views: "32.1K",
    image: "/fitness-tracker-lifestyle.png",
    aiInsight: null,
  },
  {
    id: 3,
    name: "Organic Protein Powder",
    sku: "NUT-ORG-003",
    price: "$49.99",
    stock: 12,
    sales: 2341,
    revenue: "$117,026",
    trend: "up",
    trendValue: "+45%",
    rating: 4.9,
    views: "28.7K",
    image: "/protein-powder.jpg",
    aiInsight: "Low stock alert - reorder recommended",
    lowStock: true,
  },
  {
    id: 4,
    name: "Designer Sunglasses",
    sku: "ACC-SUN-004",
    price: "$189.99",
    stock: 456,
    sales: 567,
    revenue: "$107,724",
    trend: "down",
    trendValue: "-8%",
    rating: 4.2,
    views: "19.4K",
    image: "/stylish-sunglasses.png",
    aiInsight: "Consider price optimization",
  },
  {
    id: 5,
    name: "Eco-Friendly Water Bottle",
    sku: "ACC-BOT-005",
    price: "$34.99",
    stock: 1892,
    sales: 3421,
    revenue: "$119,716",
    trend: "up",
    trendValue: "+67%",
    rating: 4.7,
    views: "67.3K",
    image: "/reusable-water-bottle.png",
    aiInsight: "Best performer - bundle opportunity",
  },
]

const metrics = [
  { label: "Total Products", value: "847", change: "+12", icon: Package, trend: "up" },
  { label: "Total Revenue", value: "$847K", change: "+23%", icon: DollarSign, trend: "up" },
  { label: "Avg. Rating", value: "4.6", change: "+0.2", icon: Star, trend: "up" },
  { label: "Low Stock Items", value: "23", change: "+5", icon: AlertTriangle, trend: "down" },
]

export function ProductsContent() {
  const [search, setSearch] = useState("")

  const filteredProducts = products.filter(
    (p) => p.name.toLowerCase().includes(search.toLowerCase()) || p.sku.toLowerCase().includes(search.toLowerCase()),
  )

  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* AI Insight Banner */}
      <div className="glass-card rounded-xl p-5 border-accent/30 bg-accent/5">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center shrink-0">
            <Zap className="w-5 h-5 text-accent" />
          </div>
          <div className="flex-1">
            <h3 className="text-sm font-semibold text-foreground mb-1">AI Product Intelligence</h3>
            <p className="text-sm text-muted-foreground mb-3">
              5 products are predicted to sell out within 7 days. 3 products have pricing optimization opportunities
              worth an estimated $12,400/month.
            </p>
            <div className="flex gap-2">
              <Button size="sm" className="bg-accent text-accent-foreground hover:bg-accent/90">
                View Recommendations
              </Button>
              <Button size="sm" variant="outline" className="bg-transparent">
                Auto-Reorder Settings
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric) => (
          <div key={metric.label} className="glass-card rounded-xl p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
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
            <p className="text-2xl font-bold text-foreground">{metric.value}</p>
            <p className="text-sm text-muted-foreground">{metric.label}</p>
          </div>
        ))}
      </div>

      {/* Products Table */}
      <div className="glass-card rounded-xl overflow-hidden">
        <div className="p-5 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold text-foreground">Product Catalog</h3>
            <p className="text-sm text-muted-foreground">AI-powered product insights and management</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products..."
                className="pl-10 w-64 bg-secondary"
              />
            </div>
            <Button variant="outline" size="icon" className="bg-secondary">
              <Filter className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Product</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Price</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Stock</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Sales</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Revenue</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Trend</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">AI Insight</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((product) => (
                <tr key={product.id} className="border-b border-border hover:bg-secondary/30 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={product.image || "/placeholder.svg"}
                        alt={product.name}
                        className="w-12 h-12 rounded-lg object-cover bg-secondary"
                      />
                      <div>
                        <p className="font-medium text-foreground">{product.name}</p>
                        <p className="text-xs text-muted-foreground">{product.sku}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 text-foreground">{product.price}</td>
                  <td className="p-4">
                    <span className={cn("font-medium", product.lowStock ? "text-red-400" : "text-foreground")}>
                      {product.stock}
                      {product.lowStock && <AlertTriangle className="w-4 h-4 inline ml-1" />}
                    </span>
                  </td>
                  <td className="p-4 text-foreground">{product.sales.toLocaleString()}</td>
                  <td className="p-4 text-foreground">{product.revenue}</td>
                  <td className="p-4">
                    <span
                      className={cn(
                        "flex items-center gap-1 text-sm font-medium",
                        product.trend === "up" ? "text-green-400" : "text-red-400",
                      )}
                    >
                      {product.trend === "up" ? (
                        <TrendingUp className="w-4 h-4" />
                      ) : (
                        <TrendingDown className="w-4 h-4" />
                      )}
                      {product.trendValue}
                    </span>
                  </td>
                  <td className="p-4">
                    {product.aiInsight && (
                      <span className="text-xs text-accent flex items-center gap-1">
                        <Zap className="w-3 h-3" />
                        {product.aiInsight}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
