"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  ArrowLeft,
  Monitor,
  Tablet,
  Smartphone,
  Download,
  Code,
  ExternalLink,
  Sparkles,
  Check,
} from "lucide-react"
import { cn } from "@/lib/utils"
import type { PageData } from "@/app/dashboard/create/page"

interface PreviewExportStepProps {
  pageData: PageData
  onBack: () => void
}

type DeviceMode = "desktop" | "tablet" | "mobile"

export function PreviewExportStep({ onBack }: PreviewExportStepProps) {
  const [deviceMode, setDeviceMode] = useState<DeviceMode>("desktop")
  const [exported, setExported] = useState(false)

  const handleExport = () => {
    setExported(true)
    setTimeout(() => setExported(false), 2000)
  }

  const deviceWidths = {
    desktop: "w-full",
    tablet: "w-[768px]",
    mobile: "w-[375px]",
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Preview & Export</h2>
          <p className="mt-1 text-muted-foreground">
            Preview your page on different devices and export when ready.
          </p>
        </div>

        {/* Device Toggle */}
        <div className="flex rounded-lg border border-border bg-secondary/50 p-1">
          <button
            onClick={() => setDeviceMode("desktop")}
            className={cn(
              "flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-colors",
              deviceMode === "desktop"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <Monitor className="h-4 w-4" />
            Desktop
          </button>
          <button
            onClick={() => setDeviceMode("tablet")}
            className={cn(
              "flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-colors",
              deviceMode === "tablet"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <Tablet className="h-4 w-4" />
            Tablet
          </button>
          <button
            onClick={() => setDeviceMode("mobile")}
            className={cn(
              "flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-colors",
              deviceMode === "mobile"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <Smartphone className="h-4 w-4" />
            Mobile
          </button>
        </div>
      </div>

      {/* Preview Frame */}
      <div className="flex justify-center overflow-hidden rounded-xl border border-border bg-muted/30 p-6">
        <div
          className={cn(
            "overflow-hidden rounded-lg border border-border bg-card shadow-xl transition-all duration-300",
            deviceWidths[deviceMode]
          )}
        >
          {/* Browser chrome */}
          <div className="flex items-center gap-2 border-b border-border bg-secondary/50 px-4 py-2">
            <div className="flex gap-1.5">
              <div className="h-3 w-3 rounded-full bg-destructive/60" />
              <div className="h-3 w-3 rounded-full bg-chart-4/60" />
              <div className="h-3 w-3 rounded-full bg-chart-5/60" />
            </div>
            <div className="ml-2 flex-1 rounded bg-muted px-3 py-1 text-xs text-muted-foreground">
              your-startup.com
            </div>
          </div>

          {/* Page content preview */}
          <div className={cn(
            "bg-card p-6",
            deviceMode === "mobile" ? "space-y-4" : "space-y-6"
          )}>
            {/* Hero */}
            <div className="text-center">
              <div className={cn(
                "mx-auto mb-4 flex items-center justify-center rounded-xl bg-primary",
                deviceMode === "mobile" ? "h-10 w-10" : "h-12 w-12"
              )}>
                <Sparkles className={cn(
                  "text-primary-foreground",
                  deviceMode === "mobile" ? "h-5 w-5" : "h-6 w-6"
                )} />
              </div>
              <h2 className={cn(
                "mb-2 font-bold",
                deviceMode === "mobile" ? "text-lg" : "text-2xl"
              )}>
                Welcome to Your Product
              </h2>
              <p className={cn(
                "mb-4 text-muted-foreground",
                deviceMode === "mobile" ? "text-xs" : "text-sm"
              )}>
                The AI-powered solution for your needs
              </p>
              <div className={cn(
                "flex justify-center gap-3",
                deviceMode === "mobile" && "flex-col"
              )}>
                <div className={cn(
                  "rounded-lg bg-primary font-medium text-primary-foreground",
                  deviceMode === "mobile" ? "px-4 py-2 text-xs" : "px-6 py-2.5 text-sm"
                )}>
                  Get Started
                </div>
                <div className={cn(
                  "rounded-lg border border-border font-medium",
                  deviceMode === "mobile" ? "px-4 py-2 text-xs" : "px-6 py-2.5 text-sm"
                )}>
                  Learn More
                </div>
              </div>
            </div>

            {/* Features */}
            <div>
              <div className={cn(
                "mb-3 text-center font-semibold",
                deviceMode === "mobile" ? "text-sm" : "text-base"
              )}>
                Key Features
              </div>
              <div className={cn(
                "grid gap-3",
                deviceMode === "mobile" ? "grid-cols-1" : "grid-cols-3"
              )}>
                {[1, 2, 3].map((i) => (
                  <div key={i} className="rounded-lg bg-secondary/50 p-3 text-center">
                    <div className={cn(
                      "mx-auto mb-2 rounded-lg bg-primary/20",
                      deviceMode === "mobile" ? "h-6 w-6" : "h-8 w-8"
                    )} />
                    <div className={cn(
                      "font-medium",
                      deviceMode === "mobile" ? "text-xs" : "text-sm"
                    )}>
                      Feature {i}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Export Actions */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-border bg-secondary/30 p-4">
        <div className="flex flex-wrap gap-3">
          <Button variant="outline" className="gap-2" onClick={handleExport}>
            {exported ? (
              <>
                <Check className="h-4 w-4 text-chart-5" />
                Exported!
              </>
            ) : (
              <>
                <Code className="h-4 w-4" />
                Export Code
              </>
            )}
          </Button>
          <Button variant="outline" className="gap-2">
            <Download className="h-4 w-4" />
            Download HTML
          </Button>
          <Button variant="outline" className="gap-2">
            <ExternalLink className="h-4 w-4" />
            Publish
          </Button>
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="flex justify-between">
        <Button onClick={onBack} variant="outline" className="h-11 gap-2 px-6">
          <ArrowLeft className="h-4 w-4" />
          Back to Builder
        </Button>
        <Button className="h-11 gap-2 bg-primary px-8 hover:bg-primary/90">
          <Check className="h-4 w-4" />
          Save Project
        </Button>
      </div>
    </div>
  )
}
