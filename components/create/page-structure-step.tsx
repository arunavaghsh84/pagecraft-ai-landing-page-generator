"use client"

import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { ArrowRight, ArrowLeft, GripVertical, Layout, Zap, MessageSquare, CreditCard, MousePointer } from "lucide-react"
import type { PageData } from "@/app/dashboard/create/page"

interface PageStructureStepProps {
  pageData: PageData
  updatePageData: (data: Partial<PageData>) => void
  onNext: () => void
  onBack: () => void
}

const sectionIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  Hero: Layout,
  Features: Zap,
  Testimonials: MessageSquare,
  Pricing: CreditCard,
  CTA: MousePointer,
}

export function PageStructureStep({ pageData, updatePageData, onNext, onBack }: PageStructureStepProps) {
  const toggleSection = (sectionId: string) => {
    const updatedSections = pageData.sections.map((section) =>
      section.id === sectionId ? { ...section, visible: !section.visible } : section
    )
    updatePageData({ sections: updatedSections })
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold">Page Structure</h2>
        <p className="mt-1 text-muted-foreground">
          Review and customize the sections for your landing page. Drag to reorder or toggle visibility.
        </p>
      </div>

      <div className="space-y-3">
        {pageData.sections.map((section) => {
          const IconComponent = sectionIcons[section.type] || Layout
          return (
            <div
              key={section.id}
              className="flex items-center gap-4 rounded-lg border border-border bg-secondary/50 p-4 transition-colors hover:bg-secondary"
            >
              <div className="cursor-grab text-muted-foreground">
                <GripVertical className="h-5 w-5" />
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <IconComponent className="h-5 w-5 text-primary" />
              </div>
              <div className="flex-1">
                <div className="font-medium">{section.type}</div>
                <div className="text-sm text-muted-foreground">
                  {section.type === "Hero" && "Main headline and call-to-action"}
                  {section.type === "Features" && "Key features and benefits"}
                  {section.type === "Testimonials" && "Customer reviews and social proof"}
                  {section.type === "Pricing" && "Pricing plans and comparison"}
                  {section.type === "CTA" && "Final call-to-action section"}
                </div>
              </div>
              <Switch
                checked={section.visible}
                onCheckedChange={() => toggleSection(section.id)}
              />
            </div>
          )
        })}
      </div>

      <div className="rounded-lg border border-dashed border-border bg-secondary/30 p-6 text-center">
        <p className="text-sm text-muted-foreground">
          Drag sections to reorder them. Toggle visibility to include or exclude sections.
        </p>
      </div>

      <div className="flex justify-between">
        <Button onClick={onBack} variant="outline" className="h-11 gap-2 px-6">
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>
        <Button onClick={onNext} className="h-11 gap-2 bg-primary px-6 hover:bg-primary/90">
          Continue to Builder
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}
