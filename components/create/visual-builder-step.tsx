"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  ArrowRight,
  ArrowLeft,
  Layout,
  Type,
  Image,
  MousePointer,
  CreditCard,
  MessageSquare,
  Sparkles,
} from "lucide-react"
import { cn } from "@/lib/utils"
import type { PageData } from "@/app/dashboard/create/page"

interface VisualBuilderStepProps {
  pageData: PageData
  onNext: () => void
  onBack: () => void
}

const components = [
  { id: "hero", icon: Layout, label: "Hero" },
  { id: "text", icon: Type, label: "Text" },
  { id: "image", icon: Image, label: "Image" },
  { id: "button", icon: MousePointer, label: "Button" },
  { id: "pricing", icon: CreditCard, label: "Pricing" },
  { id: "testimonials", icon: MessageSquare, label: "Testimonials" },
]

const colorPalette = [
  { name: "Indigo", value: "hsl(275, 80%, 55%)" },
  { name: "Blue", value: "hsl(220, 80%, 55%)" },
  { name: "Teal", value: "hsl(180, 70%, 45%)" },
  { name: "Pink", value: "hsl(330, 80%, 60%)" },
]

export function VisualBuilderStep({ pageData, onNext, onBack }: VisualBuilderStepProps) {
  const [selectedSection, setSelectedSection] = useState<string | null>("hero")
  const [headline, setHeadline] = useState("Welcome to Your Product")
  const [subheadline, setSubheadline] = useState("The AI-powered solution for your needs")
  const [selectedColor, setSelectedColor] = useState(0)

  return (
    <div className="-m-8 flex h-[600px]">
      {/* Left Panel - Components */}
      <div className="w-52 shrink-0 border-r border-border bg-secondary/30 p-4">
        <div className="mb-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Components
        </div>
        <div className="space-y-2">
          {components.map((component) => (
            <button
              key={component.id}
              className="flex w-full items-center gap-3 rounded-lg border border-border bg-card p-3 text-sm transition-all hover:border-primary/50 hover:bg-card/80"
            >
              <component.icon className="h-4 w-4 text-muted-foreground" />
              {component.label}
            </button>
          ))}
        </div>
      </div>

      {/* Center - Canvas */}
      <div className="flex-1 overflow-auto bg-muted/20 p-6">
        <div className="mx-auto max-w-2xl space-y-4">
          {/* Hero Section Preview */}
          <div
            onClick={() => setSelectedSection("hero")}
            className={cn(
              "cursor-pointer rounded-xl border-2 bg-card p-8 text-center transition-all",
              selectedSection === "hero"
                ? "border-primary shadow-lg shadow-primary/10"
                : "border-transparent hover:border-primary/30"
            )}
          >
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary">
              <Sparkles className="h-6 w-6 text-primary-foreground" />
            </div>
            <h2 className="mb-2 text-2xl font-bold">{headline}</h2>
            <p className="mb-6 text-muted-foreground">{subheadline}</p>
            <div className="flex justify-center gap-3">
              <div className="rounded-lg bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground">
                Get Started
              </div>
              <div className="rounded-lg border border-border px-6 py-2.5 text-sm font-medium">
                Learn More
              </div>
            </div>
          </div>

          {/* Features Section Preview */}
          <div
            onClick={() => setSelectedSection("features")}
            className={cn(
              "cursor-pointer rounded-xl border-2 bg-card p-6 transition-all",
              selectedSection === "features"
                ? "border-primary shadow-lg shadow-primary/10"
                : "border-transparent hover:border-primary/30"
            )}
          >
            <div className="mb-4 text-center font-semibold">Key Features</div>
            <div className="grid grid-cols-3 gap-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="rounded-lg bg-secondary/50 p-4 text-center">
                  <div className="mx-auto mb-2 h-8 w-8 rounded-lg bg-primary/20" />
                  <div className="text-sm font-medium">Feature {i}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Testimonials Preview */}
          <div
            onClick={() => setSelectedSection("testimonials")}
            className={cn(
              "cursor-pointer rounded-xl border-2 bg-card p-6 transition-all",
              selectedSection === "testimonials"
                ? "border-primary shadow-lg shadow-primary/10"
                : "border-transparent hover:border-primary/30"
            )}
          >
            <div className="mb-4 text-center font-semibold">What Our Users Say</div>
            <div className="flex gap-4">
              {[1, 2].map((i) => (
                <div key={i} className="flex-1 rounded-lg bg-secondary/50 p-4">
                  <div className="mb-2 h-3 w-3/4 rounded bg-muted" />
                  <div className="h-3 w-1/2 rounded bg-muted" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel - Properties */}
      <div className="w-64 shrink-0 overflow-y-auto border-l border-border bg-secondary/30 p-4">
        <div className="mb-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Properties
        </div>

        {selectedSection === "hero" && (
          <div className="space-y-5">
            <div className="space-y-2">
              <Label className="text-xs">Headline</Label>
              <Input
                value={headline}
                onChange={(e) => setHeadline(e.target.value)}
                className="h-9 bg-card text-sm"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-xs">Subheadline</Label>
              <Input
                value={subheadline}
                onChange={(e) => setSubheadline(e.target.value)}
                className="h-9 bg-card text-sm"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-xs">Primary Color</Label>
              <div className="flex gap-2">
                {colorPalette.map((color, index) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(index)}
                    className={cn(
                      "h-8 w-8 rounded-lg transition-all",
                      selectedColor === index && "ring-2 ring-primary ring-offset-2 ring-offset-background"
                    )}
                    style={{ backgroundColor: color.value }}
                    title={color.name}
                  />
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-xs">Button Text</Label>
              <Input
                defaultValue="Get Started"
                className="h-9 bg-card text-sm"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-xs">Spacing</Label>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="flex-1 text-xs">
                  Compact
                </Button>
                <Button variant="secondary" size="sm" className="flex-1 text-xs">
                  Normal
                </Button>
                <Button variant="outline" size="sm" className="flex-1 text-xs">
                  Spacious
                </Button>
              </div>
            </div>
          </div>
        )}

        {selectedSection === "features" && (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="text-xs">Section Title</Label>
              <Input
                defaultValue="Key Features"
                className="h-9 bg-card text-sm"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-xs">Layout</Label>
              <div className="flex gap-2">
                <Button variant="secondary" size="sm" className="flex-1 text-xs">
                  3 Col
                </Button>
                <Button variant="outline" size="sm" className="flex-1 text-xs">
                  2 Col
                </Button>
              </div>
            </div>
          </div>
        )}

        {selectedSection === "testimonials" && (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="text-xs">Section Title</Label>
              <Input
                defaultValue="What Our Users Say"
                className="h-9 bg-card text-sm"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-xs">Display</Label>
              <div className="flex gap-2">
                <Button variant="secondary" size="sm" className="flex-1 text-xs">
                  Cards
                </Button>
                <Button variant="outline" size="sm" className="flex-1 text-xs">
                  Carousel
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Actions - Fixed */}
      <div className="absolute bottom-0 left-0 right-0 flex justify-between border-t border-border bg-card px-8 py-4">
        <Button onClick={onBack} variant="outline" className="h-11 gap-2 px-6">
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>
        <Button onClick={onNext} className="h-11 gap-2 bg-primary px-6 hover:bg-primary/90">
          Preview & Export
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}
