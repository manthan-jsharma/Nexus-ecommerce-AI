"use client"

import { cn } from "@/lib/utils"
import { Megaphone, Mail, Headphones, BarChart3, Sparkles, MessageSquare, Package, Zap } from "lucide-react"

const modules = [
  { name: "AI Ads", icon: Megaphone, status: "active", performance: 94, tasks: "12 campaigns running" },
  { name: "Email AI", icon: Mail, status: "active", performance: 89, tasks: "8 flows active" },
  { name: "SMS AI", icon: MessageSquare, status: "active", performance: 92, tasks: "5 sequences" },
  { name: "Support AI", icon: Headphones, status: "active", performance: 97, tasks: "24/7 live" },
  { name: "Analytics", icon: BarChart3, status: "active", performance: 91, tasks: "Real-time" },
  { name: "Personalization", icon: Sparkles, status: "learning", performance: 78, tasks: "Training..." },
  { name: "Products", icon: Package, status: "active", performance: 86, tasks: "847 tracked" },
  { name: "Automations", icon: Zap, status: "active", performance: 95, tasks: "34 workflows" },
]

export function AIModulesStatus() {
  return (
    <div className="glass-card rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">AI Modules</h3>
          <p className="text-sm text-muted-foreground">System health & performance</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/20">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-xs text-green-400 font-medium">All Systems Online</span>
        </div>
      </div>

      <div className="space-y-3">
        {modules.map((module) => (
          <div
            key={module.name}
            className="flex items-center gap-4 p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors cursor-pointer group"
          >
            <div className="w-9 h-9 rounded-lg bg-background flex items-center justify-center group-hover:bg-accent/20 transition-colors">
              <module.icon className="w-4 h-4 text-accent" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <p className="text-sm font-medium text-foreground">{module.name}</p>
                <span
                  className={cn(
                    "text-xs font-medium",
                    module.status === "active" ? "text-green-400" : "text-amber-400",
                  )}
                >
                  {module.performance}%
                </span>
              </div>
              <div className="flex items-center justify-between">
                <p className="text-xs text-muted-foreground truncate">{module.tasks}</p>
                <div className="w-16 h-1.5 bg-background rounded-full overflow-hidden">
                  <div
                    className={cn(
                      "h-full rounded-full transition-all",
                      module.status === "active" ? "bg-green-400" : "bg-amber-400",
                    )}
                    style={{ width: `${module.performance}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
