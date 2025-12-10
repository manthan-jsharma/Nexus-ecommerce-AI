"use client"

import { useState } from "react"
import { X, Settings, Bell, Shield, Palette, CreditCard, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

const tabs = [
  { id: "general", label: "General", icon: Settings },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: Shield },
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "billing", label: "Billing", icon: CreditCard },
]

export function SettingsModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [activeTab, setActiveTab] = useState("general")
  const [saved, setSaved] = useState(false)

  const handleSave = async () => {
    await new Promise((resolve) => setTimeout(resolve, 500))
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-3xl h-[600px] glass-card rounded-2xl border border-border overflow-hidden flex">
        {/* Sidebar */}
        <div className="w-56 border-r border-border p-4 bg-secondary/30">
          <h3 className="font-semibold text-foreground mb-4">Settings</h3>
          <nav className="space-y-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors",
                  activeTab === tab.id
                    ? "bg-accent text-accent-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary",
                )}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col">
          <div className="p-4 border-b border-border flex items-center justify-between">
            <h3 className="font-semibold text-foreground capitalize">{activeTab} Settings</h3>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:text-foreground"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex-1 p-6 overflow-y-auto">
            {activeTab === "general" && (
              <div className="space-y-6">
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Store Name</label>
                  <Input defaultValue="Acme Store" className="bg-secondary" />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Store URL</label>
                  <Input defaultValue="https://acme-store.com" className="bg-secondary" />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Timezone</label>
                  <select className="w-full h-10 px-3 rounded-lg bg-secondary border border-border text-foreground">
                    <option>America/New_York (EST)</option>
                    <option>America/Los_Angeles (PST)</option>
                    <option>Europe/London (GMT)</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Currency</label>
                  <select className="w-full h-10 px-3 rounded-lg bg-secondary border border-border text-foreground">
                    <option>USD ($)</option>
                    <option>EUR (€)</option>
                    <option>GBP (£)</option>
                  </select>
                </div>
              </div>
            )}

            {activeTab === "notifications" && (
              <div className="space-y-4">
                {[
                  { label: "Email alerts for new orders", enabled: true },
                  { label: "AI optimization recommendations", enabled: true },
                  { label: "Low stock warnings", enabled: true },
                  { label: "Weekly performance reports", enabled: false },
                  { label: "Campaign completion alerts", enabled: true },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-secondary">
                    <span className="text-foreground">{item.label}</span>
                    <button
                      className={cn(
                        "w-12 h-6 rounded-full transition-colors relative",
                        item.enabled ? "bg-accent" : "bg-muted",
                      )}
                    >
                      <div
                        className={cn(
                          "absolute top-1 w-4 h-4 rounded-full bg-white transition-transform",
                          item.enabled ? "translate-x-7" : "translate-x-1",
                        )}
                      />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "security" && (
              <div className="space-y-6">
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Current Password</label>
                  <Input type="password" placeholder="••••••••" className="bg-secondary" />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">New Password</label>
                  <Input type="password" placeholder="••••••••" className="bg-secondary" />
                </div>
                <div className="p-4 rounded-xl bg-secondary">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-foreground">Two-Factor Authentication</p>
                      <p className="text-sm text-muted-foreground">Add an extra layer of security</p>
                    </div>
                    <Button variant="outline" size="sm">
                      Enable
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "appearance" && (
              <div className="space-y-6">
                <div>
                  <label className="text-sm font-medium text-foreground mb-3 block">Theme</label>
                  <div className="grid grid-cols-3 gap-3">
                    {["Dark", "Light", "System"].map((theme) => (
                      <button
                        key={theme}
                        className={cn(
                          "p-4 rounded-xl border text-center transition-all",
                          theme === "Dark" ? "border-accent bg-accent/10" : "border-border bg-secondary",
                        )}
                      >
                        <p className="font-medium text-foreground">{theme}</p>
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-3 block">Accent Color</label>
                  <div className="flex gap-3">
                    {["#D4AF37", "#3B82F6", "#10B981", "#F59E0B", "#8B5CF6"].map((color) => (
                      <button
                        key={color}
                        className={cn(
                          "w-10 h-10 rounded-full border-2 transition-all",
                          color === "#D4AF37" ? "border-white scale-110" : "border-transparent",
                        )}
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === "billing" && (
              <div className="space-y-6">
                <div className="p-5 rounded-xl bg-accent/10 border border-accent/30">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Current Plan</p>
                      <p className="text-xl font-bold text-foreground">Growth</p>
                    </div>
                    <span className="px-3 py-1 text-xs rounded-full bg-accent text-accent-foreground">Active</span>
                  </div>
                  <p className="text-2xl font-bold text-foreground">
                    $299<span className="text-sm font-normal text-muted-foreground">/month</span>
                  </p>
                </div>
                <Button variant="outline" className="w-full bg-secondary">
                  Upgrade to Enterprise
                </Button>
                <div className="p-4 rounded-xl bg-secondary">
                  <p className="text-sm font-medium text-foreground mb-2">Payment Method</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-6 rounded bg-blue-600 flex items-center justify-center text-white text-xs font-bold">
                      VISA
                    </div>
                    <span className="text-muted-foreground">•••• •••• •••• 4242</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="p-4 border-t border-border flex justify-end gap-2">
            <Button variant="outline" onClick={onClose} className="bg-secondary">
              Cancel
            </Button>
            <Button onClick={handleSave} className="bg-accent text-accent-foreground">
              {saved ? (
                <>
                  <Check className="w-4 h-4 mr-1" /> Saved
                </>
              ) : (
                "Save Changes"
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
