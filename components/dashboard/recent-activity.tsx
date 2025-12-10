"use client"

import { Mail, ShoppingCart, MessageSquare, Headphones, Sparkles, TrendingUp } from "lucide-react"

const activities = [
  {
    icon: Mail,
    color: "text-blue-400",
    bg: "bg-blue-400/10",
    title: "Welcome Flow triggered",
    description: "284 new subscribers entered the welcome email sequence",
    time: "2 min ago",
    value: "+284 contacts",
  },
  {
    icon: ShoppingCart,
    color: "text-green-400",
    bg: "bg-green-400/10",
    title: "Cart Recovery Success",
    description: "AI recovered 12 abandoned carts worth $2,847",
    time: "15 min ago",
    value: "+$2,847",
  },
  {
    icon: Headphones,
    color: "text-rose-400",
    bg: "bg-rose-400/10",
    title: "Support Ticket Resolved",
    description: "AI automatically resolved 47 support tickets",
    time: "32 min ago",
    value: "47 tickets",
  },
  {
    icon: Sparkles,
    color: "text-amber-400",
    bg: "bg-amber-400/10",
    title: "Personalization Update",
    description: "Product recommendations updated for 12k visitors",
    time: "1 hr ago",
    value: "12k visitors",
  },
  {
    icon: TrendingUp,
    color: "text-cyan-400",
    bg: "bg-cyan-400/10",
    title: "Campaign Performance",
    description: "Summer Sale campaign exceeding targets by 34%",
    time: "2 hrs ago",
    value: "+34% ROI",
  },
  {
    icon: MessageSquare,
    color: "text-purple-400",
    bg: "bg-purple-400/10",
    title: "SMS Campaign Sent",
    description: "Flash sale SMS delivered to 8,429 subscribers",
    time: "3 hrs ago",
    value: "98.2% delivered",
  },
]

export function RecentActivity() {
  return (
    <div className="glass-card rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Recent Activity</h3>
          <p className="text-sm text-muted-foreground">AI-powered actions across your store</p>
        </div>
        <button className="text-sm text-accent hover:underline">View All</button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {activities.map((activity, index) => (
          <div key={index} className="flex gap-4 p-4 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors">
            <div className={`w-10 h-10 rounded-lg ${activity.bg} flex items-center justify-center shrink-0`}>
              <activity.icon className={`w-5 h-5 ${activity.color}`} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground mb-1">{activity.title}</p>
              <p className="text-xs text-muted-foreground mb-2 line-clamp-2">{activity.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">{activity.time}</span>
                <span className={`text-xs font-medium ${activity.color}`}>{activity.value}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
