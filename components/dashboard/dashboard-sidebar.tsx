"use client";

import Link from "next/link";
import {
  LayoutDashboard,
  Megaphone,
  Sparkles,
  Mail,
  MessageSquare,
  Headphones,
  BarChart3,
  Package,
  Settings,
  HelpCircle,
  ChevronLeft,
  Zap,
  Phone,
  Palette,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { DashboardView } from "@/app/dashboard/page";
import { useModal } from "./modals/modal-provider";

const navItems: {
  icon: typeof LayoutDashboard;
  label: string;
  view: DashboardView;
  badge?: string;
}[] = [
  { icon: LayoutDashboard, label: "Overview", view: "overview" },
  { icon: Megaphone, label: "AI Ads", view: "ads", badge: "3" },
  { icon: Sparkles, label: "Personalization", view: "personalization" },
  { icon: Mail, label: "Email Flows", view: "email", badge: "12" },
  { icon: MessageSquare, label: "SMS", view: "sms" },
  { icon: Headphones, label: "AI Support", view: "support", badge: "Live" },
  { icon: Phone, label: "AI Call Agent", view: "call-agent", badge: "New" },
  { icon: BarChart3, label: "Analytics", view: "analytics" },
  { icon: Package, label: "Products", view: "products" },
  { icon: Zap, label: "Automations", view: "automations" },
];

interface DashboardSidebarProps {
  isOpen: boolean;
  onToggle: () => void;
  activeView: DashboardView;
  onViewChange: (view: DashboardView) => void;
}

export function DashboardSidebar({
  isOpen,
  onToggle,
  activeView,
  onViewChange,
}: DashboardSidebarProps) {
  const { openModal } = useModal();

  return (
    <aside
      className={cn(
        "h-screen bg-sidebar/80 backdrop-blur-xl border-r border-sidebar-border flex flex-col transition-all duration-300 sticky top-0",
        isOpen ? "w-64" : "w-20"
      )}
    >
      {/* Header */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-sidebar-border">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center shrink-0">
            <Sparkles className="w-4 h-4 text-accent-foreground" />
          </div>
          {isOpen && (
            <span className="text-lg font-bold text-sidebar-foreground">
              Nexus<span className="text-accent">AI</span>
            </span>
          )}
        </Link>
        <button
          onClick={onToggle}
          className="w-8 h-8 rounded-lg bg-sidebar-accent flex items-center justify-center text-sidebar-foreground hover:bg-sidebar-accent/80 transition-colors"
        >
          <ChevronLeft
            className={cn(
              "w-4 h-4 transition-transform",
              !isOpen && "rotate-180"
            )}
          />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => (
          <button
            key={item.label}
            onClick={() => onViewChange(item.view)}
            className={cn(
              "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all group relative",
              activeView === item.view
                ? "text-sidebar-primary-foreground"
                : "text-sidebar-foreground hover:bg-sidebar-accent"
            )}
          >
            {activeView === item.view && (
              <div className="absolute inset-0 rounded-lg overflow-hidden">
                {/* Base gradient */}
                <div className="absolute inset-0 bg-gradient-to-r from-accent/40 via-accent/20 to-accent/5" />
                {/* Glass layer */}
                <div className="absolute inset-0 backdrop-blur-md bg-white/5" />
                {/* Border glow */}
                <div className="absolute inset-0 rounded-lg border border-accent/50 shadow-[0_0_15px_rgba(212,175,55,0.3)]" />
                {/* Inner highlight */}
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent" />
              </div>
            )}
            <item.icon
              className={cn(
                "w-5 h-5 shrink-0 relative z-10",
                activeView === item.view && "text-accent"
              )}
            />
            {isOpen && (
              <>
                <span className="flex-1 text-sm font-medium text-left relative z-10">
                  {item.label}
                </span>
                {item.badge && (
                  <span
                    className={cn(
                      "px-2 py-0.5 text-xs rounded-full relative z-10",
                      item.badge === "Live"
                        ? "bg-green-500/20 text-green-400"
                        : item.badge === "New"
                        ? "bg-accent/20 text-accent"
                        : "bg-sidebar-accent text-sidebar-accent-foreground"
                    )}
                  >
                    {item.badge}
                  </span>
                )}
              </>
            )}
          </button>
        ))}
      </nav>

      {/* Bottom Navigation */}
      <div className="py-4 px-3 border-t border-sidebar-border space-y-1">
        <button
          onClick={() => openModal("white-label")}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent transition-colors"
        >
          <Palette className="w-5 h-5 shrink-0" />
          {isOpen && <span className="text-sm font-medium">White Label</span>}
        </button>
        <button
          onClick={() => openModal("settings")}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent transition-colors"
        >
          <Settings className="w-5 h-5 shrink-0" />
          {isOpen && <span className="text-sm font-medium">Settings</span>}
        </button>
        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent transition-colors">
          <HelpCircle className="w-5 h-5 shrink-0" />
          {isOpen && (
            <span className="text-sm font-medium">Help & Support</span>
          )}
        </button>

        {/* User Profile */}
        {isOpen && (
          <div className="mt-4 p-3 rounded-lg bg-sidebar-accent/50 backdrop-blur-sm border border-sidebar-border">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center text-accent font-bold">
                ST
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-sidebar-foreground truncate">
                  luke belmar
                </p>
                <p className="text-xs text-muted-foreground truncate">
                  luke@brand.com
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
