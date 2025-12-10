"use client";

import { useState, useRef } from "react";
import { X, Palette, Globe, Upload, Check, Eye, FileImage } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export function WhiteLabelModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [settings, setSettings] = useState({
    brandName: "Your Brand",
    primaryColor: "#D4AF37",
    logo: null as string | null,
    favicon: null as string | null,
    customDomain: "",
    hideNexusBranding: false,
  });
  const [saved, setSaved] = useState(false);
  const [previewMode, setPreviewMode] = useState(false);

  // 1. Create Refs for the hidden file inputs
  const logoInputRef = useRef<HTMLInputElement>(null);
  const faviconInputRef = useRef<HTMLInputElement>(null);

  const handleSave = async () => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  // 2. Handle file selection
  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    type: "logo" | "favicon"
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      // In a real app, you would upload this to a server/storage bucket
      // For now, we just store the name to show the UI state
      setSettings((prev) => ({ ...prev, [type]: file.name }));
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-background/80 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative w-full max-w-2xl max-h-[90vh] flex flex-col glass-card rounded-2xl border border-border overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="p-4 border-b border-border flex items-center justify-between bg-accent/5 flex-none">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center">
              <Palette className="w-5 h-5 text-accent" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">
                White Label Settings
              </h3>
              <p className="text-xs text-muted-foreground">
                Customize branding for your clients
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:text-foreground"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6 overflow-y-auto">
          {/* Brand Name */}
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">
              Brand Name
            </label>
            <Input
              value={settings.brandName}
              onChange={(e) =>
                setSettings({ ...settings, brandName: e.target.value })
              }
              placeholder="Your company name"
              className="bg-secondary"
            />
            <p className="text-xs text-muted-foreground mt-1">
              This will replace "NexusAI" throughout the dashboard
            </p>
          </div>

          {/* Logo Upload Section */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Logo Input */}
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">
                Logo
              </label>
              <input
                type="file"
                ref={logoInputRef}
                className="hidden"
                accept="image/png, image/jpeg, image/svg+xml"
                onChange={(e) => handleFileChange(e, "logo")}
              />
              <div
                onClick={() => logoInputRef.current?.click()}
                className={cn(
                  "p-6 border-2 border-dashed rounded-xl text-center transition-colors cursor-pointer flex flex-col items-center justify-center h-32",
                  settings.logo
                    ? "border-accent bg-accent/5"
                    : "border-border hover:border-accent/50"
                )}
              >
                {settings.logo ? (
                  <>
                    <FileImage className="w-8 h-8 text-accent mb-2" />
                    <p className="text-sm font-medium text-foreground truncate w-full px-2">
                      {settings.logo}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Click to change
                    </p>
                  </>
                ) : (
                  <>
                    <Upload className="w-8 h-8 text-muted-foreground mb-2" />
                    <p className="text-sm text-muted-foreground">
                      Upload logo (SVG, PNG)
                    </p>
                  </>
                )}
              </div>
            </div>

            {/* Favicon Input */}
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">
                Favicon
              </label>
              <input
                type="file"
                ref={faviconInputRef}
                className="hidden"
                accept="image/x-icon, image/png"
                onChange={(e) => handleFileChange(e, "favicon")}
              />
              <div
                onClick={() => faviconInputRef.current?.click()}
                className={cn(
                  "p-6 border-2 border-dashed rounded-xl text-center transition-colors cursor-pointer flex flex-col items-center justify-center h-32",
                  settings.favicon
                    ? "border-accent bg-accent/5"
                    : "border-border hover:border-accent/50"
                )}
              >
                {settings.favicon ? (
                  <>
                    <FileImage className="w-8 h-8 text-accent mb-2" />
                    <p className="text-sm font-medium text-foreground truncate w-full px-2">
                      {settings.favicon}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Click to change
                    </p>
                  </>
                ) : (
                  <>
                    <Upload className="w-8 h-8 text-muted-foreground mb-2" />
                    <p className="text-sm text-muted-foreground">
                      Upload favicon (ICO, PNG)
                    </p>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Primary Color */}
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">
              Primary Color
            </label>
            <div className="flex items-center gap-3 flex-wrap">
              <input
                type="color"
                value={settings.primaryColor}
                onChange={(e) =>
                  setSettings({ ...settings, primaryColor: e.target.value })
                }
                className="w-12 h-12 rounded-lg cursor-pointer border-0 p-0"
              />
              <Input
                value={settings.primaryColor}
                onChange={(e) =>
                  setSettings({ ...settings, primaryColor: e.target.value })
                }
                className="bg-secondary flex-1 min-w-[100px]"
              />
              <div className="flex gap-2 flex-wrap">
                {[
                  "#D4AF37",
                  "#3B82F6",
                  "#10B981",
                  "#F59E0B",
                  "#8B5CF6",
                  "#EC4899",
                ].map((color) => (
                  <button
                    key={color}
                    onClick={() =>
                      setSettings({ ...settings, primaryColor: color })
                    }
                    className={cn(
                      "w-8 h-8 rounded-lg transition-transform",
                      settings.primaryColor === color &&
                        "ring-2 ring-white scale-110"
                    )}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Custom Domain */}
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">
              Custom Domain
            </label>
            <div className="flex items-center gap-2">
              <Globe className="w-5 h-5 text-muted-foreground shrink-0" />
              <Input
                value={settings.customDomain}
                onChange={(e) =>
                  setSettings({ ...settings, customDomain: e.target.value })
                }
                placeholder="dashboard.yourbrand.com"
                className="bg-secondary flex-1"
              />
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Point your CNAME record to app.nexusai.com
            </p>
          </div>

          {/* Hide Branding Toggle */}
          <div className="p-4 rounded-xl bg-secondary">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">
                  Hide NexusAI Branding
                </p>
                <p className="text-sm text-muted-foreground">
                  Remove all NexusAI references from the dashboard
                </p>
              </div>
              <button
                onClick={() =>
                  setSettings({
                    ...settings,
                    hideNexusBranding: !settings.hideNexusBranding,
                  })
                }
                className={cn(
                  "w-12 h-6 rounded-full transition-colors relative shrink-0 ml-4",
                  settings.hideNexusBranding ? "bg-accent" : "bg-muted"
                )}
              >
                <div
                  className={cn(
                    "absolute top-1 w-4 h-4 rounded-full bg-white transition-transform",
                    settings.hideNexusBranding
                      ? "translate-x-7"
                      : "translate-x-1"
                  )}
                />
              </button>
            </div>
          </div>

          {/* Preview Box */}
          <div className="p-4 rounded-xl border border-border bg-background">
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm font-medium text-foreground">Preview</p>
              <button
                onClick={() => setPreviewMode(!previewMode)}
                className="text-xs text-accent flex items-center gap-1"
              >
                <Eye className="w-3 h-3" /> Toggle Preview
              </button>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary">
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center text-accent-foreground font-bold text-sm"
                style={{ backgroundColor: settings.primaryColor }}
              >
                {settings.brandName.slice(0, 2).toUpperCase()}
              </div>
              <span className="text-lg font-bold text-foreground">
                {settings.brandName}
              </span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-border flex justify-between bg-background flex-none z-10">
          <Button variant="outline" onClick={onClose} className="bg-secondary">
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            className="bg-accent text-accent-foreground"
          >
            {saved ? (
              <>
                <Check className="w-4 h-4 mr-1" /> Saved
              </>
            ) : (
              "Save White Label Settings"
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
