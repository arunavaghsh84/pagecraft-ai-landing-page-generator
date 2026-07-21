"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Play, Sparkles, Zap, Layout, Code } from "lucide-react"

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden pt-32 pb-20">
      {/* Background gradient */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-primary/20 blur-[120px]" />
        <div className="absolute right-0 top-1/4 h-[400px] w-[400px] rounded-full bg-accent/10 blur-[100px]" />
      </div>

      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-4xl text-center">
          {/* Badge */}
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm text-primary">
            <Sparkles className="h-3.5 w-3.5" />
            <span>AI-Powered Landing Page Generator</span>
          </div>

          {/* Headline */}
          <h1 className="mb-6 text-balance text-5xl font-bold leading-tight tracking-tight md:text-6xl lg:text-7xl">
            Generate High-Converting Landing Pages with{" "}
            <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              AI
            </span>
          </h1>

          {/* Subtext */}
          <p className="mx-auto mb-10 max-w-2xl text-lg text-muted-foreground md:text-xl">
            From idea to live page in minutes. Describe your startup, and our AI will generate
            a complete, customizable landing page ready to publish.
          </p>

          {/* CTAs */}
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/dashboard/create">
              <Button size="lg" className="h-12 gap-2 bg-primary px-8 text-base hover:bg-primary/90">
                Start Building
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Button variant="outline" size="lg" className="h-12 gap-2 px-8 text-base">
              <Play className="h-4 w-4" />
              View Demo
            </Button>
          </div>

          {/* Trust badges */}
          <div className="mt-16 flex flex-col items-center gap-4">
            <p className="text-sm text-muted-foreground">Trusted by builders at</p>
            <div className="flex flex-wrap items-center justify-center gap-8 opacity-60">
              {["Vercel", "Stripe", "Notion", "Linear", "Raycast"].map((company) => (
                <span key={company} className="text-lg font-semibold">{company}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Product Preview */}
        <div className="relative mx-auto mt-20 max-w-5xl">
          <div className="rounded-xl border border-border bg-card/50 p-2 shadow-2xl backdrop-blur">
            <div className="overflow-hidden rounded-lg border border-border bg-card">
              {/* Mock browser header */}
              <div className="flex items-center gap-2 border-b border-border bg-secondary/50 px-4 py-3">
                <div className="flex gap-1.5">
                  <div className="h-3 w-3 rounded-full bg-destructive/60" />
                  <div className="h-3 w-3 rounded-full bg-chart-4/60" />
                  <div className="h-3 w-3 rounded-full bg-chart-5/60" />
                </div>
                <div className="ml-4 flex-1 rounded-md bg-muted px-3 py-1 text-xs text-muted-foreground">
                  pagecraft.ai/builder
                </div>
              </div>

              {/* Mock builder interface */}
              <div className="flex h-[400px]">
                {/* Left panel */}
                <div className="w-48 border-r border-border bg-secondary/30 p-3">
                  <div className="mb-3 text-xs font-medium text-muted-foreground">Components</div>
                  {[
                    { icon: Layout, label: "Hero" },
                    { icon: Zap, label: "Features" },
                    { icon: Code, label: "Code Block" },
                  ].map(({ icon: Icon, label }) => (
                    <div key={label} className="mb-2 flex items-center gap-2 rounded-md bg-muted/50 p-2 text-sm">
                      <Icon className="h-4 w-4 text-muted-foreground" />
                      {label}
                    </div>
                  ))}
                </div>

                {/* Center canvas */}
                <div className="flex-1 bg-muted/20 p-6">
                  <div className="mx-auto max-w-md rounded-lg border border-dashed border-primary/50 bg-primary/5 p-8 text-center">
                    <Sparkles className="mx-auto mb-4 h-8 w-8 text-primary" />
                    <div className="mb-2 text-lg font-semibold">Your AI-Generated Page</div>
                    <div className="text-sm text-muted-foreground">
                      Drag components to customize
                    </div>
                  </div>
                </div>

                {/* Right panel */}
                <div className="w-56 border-l border-border bg-secondary/30 p-3">
                  <div className="mb-3 text-xs font-medium text-muted-foreground">Properties</div>
                  <div className="space-y-3">
                    <div>
                      <div className="mb-1.5 text-xs text-muted-foreground">Headline</div>
                      <div className="rounded-md border border-border bg-muted/50 px-2 py-1.5 text-sm">
                        Welcome to...
                      </div>
                    </div>
                    <div>
                      <div className="mb-1.5 text-xs text-muted-foreground">Primary Color</div>
                      <div className="flex gap-2">
                        <div className="h-6 w-6 rounded-md bg-primary" />
                        <div className="h-6 w-6 rounded-md bg-accent" />
                        <div className="h-6 w-6 rounded-md bg-chart-2" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Glow effect */}
          <div className="absolute -inset-4 -z-10 rounded-2xl bg-gradient-to-r from-primary/20 via-accent/10 to-primary/20 blur-2xl" />
        </div>
      </div>
    </section>
  )
}
