"use client"

import { X, Bell, CheckCircle, AlertTriangle, TrendingUp, Package, Zap, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { useState } from "react"

const initialNotifications = [
  {
    id: 1,
    type: "success",
    icon: CheckCircle,
    title: "Campaign Optimization Complete",
    desc: "Summer Sale campaign ROAS improved by 23%",
    time: "5 min ago",
    read: false,
  },
  {
    id: 2,
    type: "warning",
    icon: AlertTriangle,
    title: "Low Stock Alert",
    desc: "Organic Protein Powder has only 12 units left",
    time: "1 hour ago",
    read: false,
  },
  {
    id: 3,
    type: "info",
    icon: TrendingUp,
    title: "Revenue Milestone",
    desc: "You've hit $800K in monthly revenue!",
    time: "2 hours ago",
    read: false,
  },
  {
    id: 4,
    type: "ai",
    icon: Zap,
    title: "AI Recommendation",
    desc: "3 email subject lines ready for review",
    time: "3 hours ago",
    read: true,
  },
  {
    id: 5,
    type: "info",
    icon: Package,
    title: "New Order Batch",
    desc: "247 new orders processed today",
    time: "5 hours ago",
    read: true,
  },
]

export function NotificationsModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [notifications, setNotifications] = useState(initialNotifications)

  const markAllRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })))
  }

  const deleteNotification = (id: number) => {
    setNotifications(notifications.filter((n) => n.id !== id))
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-end p-4 pt-20">
      <div className="absolute inset-0" onClick={onClose} />

      <div className="relative w-full max-w-md glass-card rounded-2xl border border-border overflow-hidden animate-in slide-in-from-right">
        {/* Header */}
        <div className="p-4 border-b border-border flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center">
              <Bell className="w-5 h-5 text-accent" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Notifications</h3>
              <p className="text-xs text-muted-foreground">{notifications.filter((n) => !n.read).length} unread</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={markAllRead} className="text-xs text-accent hover:text-accent/80">
              Mark all read
            </button>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:text-foreground"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Notifications List */}
        <div className="max-h-[500px] overflow-y-auto divide-y divide-border">
          {notifications.map((notif) => (
            <div
              key={notif.id}
              className={cn("p-4 hover:bg-secondary/50 transition-colors relative group", !notif.read && "bg-accent/5")}
            >
              {!notif.read && (
                <div className="absolute left-2 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-accent" />
              )}
              <div className="flex gap-3 pl-3">
                <div
                  className={cn(
                    "w-10 h-10 rounded-xl flex items-center justify-center shrink-0",
                    notif.type === "success" && "bg-green-500/20",
                    notif.type === "warning" && "bg-amber-500/20",
                    notif.type === "info" && "bg-blue-500/20",
                    notif.type === "ai" && "bg-accent/20",
                  )}
                >
                  <notif.icon
                    className={cn(
                      "w-5 h-5",
                      notif.type === "success" && "text-green-400",
                      notif.type === "warning" && "text-amber-400",
                      notif.type === "info" && "text-blue-400",
                      notif.type === "ai" && "text-accent",
                    )}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-foreground text-sm">{notif.title}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{notif.desc}</p>
                  <p className="text-xs text-muted-foreground mt-1">{notif.time}</p>
                </div>
                <button
                  onClick={() => deleteNotification(notif.id)}
                  className="opacity-0 group-hover:opacity-100 w-8 h-8 rounded-lg hover:bg-red-500/20 flex items-center justify-center transition-all"
                >
                  <Trash2 className="w-4 h-4 text-red-400" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-border">
          <Button variant="outline" className="w-full bg-secondary" onClick={onClose}>
            View All Notifications
          </Button>
        </div>
      </div>
    </div>
  )
}
