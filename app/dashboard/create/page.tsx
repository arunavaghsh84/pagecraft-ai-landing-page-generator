"use client"

import { useState } from "react"
import { IdeaInputStep } from "@/components/create/idea-input-step"
import { PageStructureStep } from "@/components/create/page-structure-step"
import { VisualBuilderStep } from "@/components/create/visual-builder-step"
import { PreviewExportStep } from "@/components/create/preview-export-step"
import { Check } from "lucide-react"
import { cn } from "@/lib/utils"

const steps = [
  { id: 1, label: "Idea Input" },
  { id: 2, label: "Page Structure" },
  { id: 3, label: "Visual Builder" },
  { id: 4, label: "Preview & Export" },
]

export interface PageData {
  idea: string
  industry: string
  tone: string
  goal: string
  sections: Array<{
    id: string
    type: string
    visible: boolean
  }>
}

export default function CreatePage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [pageData, setPageData] = useState<PageData>({
    idea: "",
    industry: "",
    tone: "",
    goal: "",
    sections: [],
  })

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const updatePageData = (data: Partial<PageData>) => {
    setPageData((prev) => ({ ...prev, ...data }))
  }

  return (
    <div className="mx-auto max-w-5xl">
      {/* Progress Steps */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => (
            <div key={step.id} className="flex flex-1 items-center">
              <div className="flex flex-col items-center">
                <div
                  className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-full border-2 text-sm font-medium transition-colors",
                    currentStep > step.id
                      ? "border-primary bg-primary text-primary-foreground"
                      : currentStep === step.id
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border bg-secondary text-muted-foreground"
                  )}
                >
                  {currentStep > step.id ? (
                    <Check className="h-5 w-5" />
                  ) : (
                    step.id
                  )}
                </div>
                <span
                  className={cn(
                    "mt-2 text-sm font-medium",
                    currentStep >= step.id
                      ? "text-foreground"
                      : "text-muted-foreground"
                  )}
                >
                  {step.label}
                </span>
              </div>
              {index < steps.length - 1 && (
                <div
                  className={cn(
                    "mx-4 h-0.5 flex-1 transition-colors",
                    currentStep > step.id ? "bg-primary" : "bg-border"
                  )}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Step Content */}
      <div className="rounded-xl border border-border bg-card p-8">
        {currentStep === 1 && (
          <IdeaInputStep
            pageData={pageData}
            updatePageData={updatePageData}
            onNext={handleNext}
          />
        )}
        {currentStep === 2 && (
          <PageStructureStep
            pageData={pageData}
            updatePageData={updatePageData}
            onNext={handleNext}
            onBack={handleBack}
          />
        )}
        {currentStep === 3 && (
          <VisualBuilderStep
            pageData={pageData}
            onNext={handleNext}
            onBack={handleBack}
          />
        )}
        {currentStep === 4 && (
          <PreviewExportStep
            pageData={pageData}
            onBack={handleBack}
          />
        )}
      </div>
    </div>
  )
}
