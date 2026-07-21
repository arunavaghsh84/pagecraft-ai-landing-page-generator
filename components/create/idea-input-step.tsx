"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Sparkles, ArrowRight, Loader2 } from "lucide-react"
import type { PageData } from "@/app/dashboard/create/page"

interface IdeaInputStepProps {
  pageData: PageData
  updatePageData: (data: Partial<PageData>) => void
  onNext: () => void
}

const industries = [
  { value: "saas", label: "SaaS" },
  { value: "ecommerce", label: "E-commerce" },
  { value: "ai", label: "AI / ML" },
  { value: "finance", label: "Finance" },
  { value: "health", label: "Healthcare" },
  { value: "education", label: "Education" },
  { value: "other", label: "Other" },
]

const tones = [
  { value: "professional", label: "Professional" },
  { value: "fun", label: "Fun & Friendly" },
  { value: "minimal", label: "Minimal" },
  { value: "bold", label: "Bold & Impactful" },
]

const goals = [
  { value: "leadgen", label: "Lead Generation" },
  { value: "sales", label: "Direct Sales" },
  { value: "waitlist", label: "Waitlist Signup" },
  { value: "awareness", label: "Brand Awareness" },
]

const mockConcepts = [
  {
    id: "1",
    title: "Modern SaaS Hero",
    description: "Clean hero with gradient accents and social proof",
  },
  {
    id: "2",
    title: "Feature-First Layout",
    description: "Lead with your key features and benefits",
  },
  {
    id: "3",
    title: "Storytelling Flow",
    description: "Guide visitors through your product journey",
  },
]

export function IdeaInputStep({ pageData, updatePageData, onNext }: IdeaInputStepProps) {
  const [isGenerating, setIsGenerating] = useState(false)
  const [concepts, setConcepts] = useState<typeof mockConcepts | null>(null)
  const [selectedConcept, setSelectedConcept] = useState<string | null>(null)

  const handleGenerate = () => {
    setIsGenerating(true)
    // Mock AI generation delay
    setTimeout(() => {
      setConcepts(mockConcepts)
      setIsGenerating(false)
    }, 2000)
  }

  const handleSelectConcept = (conceptId: string) => {
    setSelectedConcept(conceptId)
    updatePageData({
      sections: [
        { id: "hero", type: "Hero", visible: true },
        { id: "features", type: "Features", visible: true },
        { id: "testimonials", type: "Testimonials", visible: true },
        { id: "pricing", type: "Pricing", visible: true },
        { id: "cta", type: "CTA", visible: true },
      ],
    })
  }

  const canGenerate = pageData.idea && pageData.industry && pageData.tone && pageData.goal

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold">Describe Your Idea</h2>
        <p className="mt-1 text-muted-foreground">
          Tell us about your startup or product, and we&apos;ll generate a landing page for you.
        </p>
      </div>

      <div className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="idea">Your startup or product idea</Label>
          <Input
            id="idea"
            placeholder="e.g., An AI-powered tool that helps developers write better code faster"
            value={pageData.idea}
            onChange={(e) => updatePageData({ idea: e.target.value })}
            className="h-12 bg-secondary"
          />
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="space-y-2">
            <Label>Industry</Label>
            <Select
              value={pageData.industry}
              onValueChange={(value) => updatePageData({ industry: value })}
            >
              <SelectTrigger className="h-11 bg-secondary">
                <SelectValue placeholder="Select industry" />
              </SelectTrigger>
              <SelectContent>
                {industries.map((industry) => (
                  <SelectItem key={industry.value} value={industry.value}>
                    {industry.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Tone</Label>
            <Select
              value={pageData.tone}
              onValueChange={(value) => updatePageData({ tone: value })}
            >
              <SelectTrigger className="h-11 bg-secondary">
                <SelectValue placeholder="Select tone" />
              </SelectTrigger>
              <SelectContent>
                {tones.map((tone) => (
                  <SelectItem key={tone.value} value={tone.value}>
                    {tone.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Goal</Label>
            <Select
              value={pageData.goal}
              onValueChange={(value) => updatePageData({ goal: value })}
            >
              <SelectTrigger className="h-11 bg-secondary">
                <SelectValue placeholder="Select goal" />
              </SelectTrigger>
              <SelectContent>
                {goals.map((goal) => (
                  <SelectItem key={goal.value} value={goal.value}>
                    {goal.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <Button
          onClick={handleGenerate}
          disabled={!canGenerate || isGenerating}
          className="h-12 gap-2 bg-primary px-8 hover:bg-primary/90"
        >
          {isGenerating ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4" />
              Generate Landing Page
            </>
          )}
        </Button>
      </div>

      {/* Generated Concepts */}
      {concepts && (
        <div className="space-y-4">
          <h3 className="font-semibold">Select a Concept</h3>
          <div className="grid gap-4 md:grid-cols-3">
            {concepts.map((concept) => (
              <button
                key={concept.id}
                onClick={() => handleSelectConcept(concept.id)}
                className={`rounded-lg border p-4 text-left transition-all ${
                  selectedConcept === concept.id
                    ? "border-primary bg-primary/10"
                    : "border-border hover:border-primary/50"
                }`}
              >
                <div className="mb-2 font-medium">{concept.title}</div>
                <div className="text-sm text-muted-foreground">
                  {concept.description}
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Continue button */}
      {selectedConcept && (
        <div className="flex justify-end">
          <Button onClick={onNext} className="h-11 gap-2 bg-primary px-6 hover:bg-primary/90">
            Continue to Structure
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      )}
    </div>
  )
}
