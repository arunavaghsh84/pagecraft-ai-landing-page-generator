"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Search,
  Sparkles,
  Briefcase,
  Rocket,
  ShoppingBag,
  Layout,
  Eye,
} from "lucide-react"
import { cn } from "@/lib/utils"

const categories = [
  { id: "all", label: "All Templates", icon: Layout },
  { id: "saas", label: "SaaS", icon: Sparkles },
  { id: "startup", label: "Startup", icon: Rocket },
  { id: "agency", label: "Agency", icon: Briefcase },
  { id: "ecommerce", label: "E-commerce", icon: ShoppingBag },
]

const templates = [
  {
    id: "1",
    title: "SaaS Pro",
    category: "saas",
    description: "Modern SaaS landing page with pricing and features",
    color: "from-violet-600 to-indigo-600",
    popular: true,
  },
  {
    id: "2",
    title: "Startup Launch",
    category: "startup",
    description: "Perfect for product launches and waitlists",
    color: "from-blue-600 to-cyan-500",
    popular: true,
  },
  {
    id: "3",
    title: "Creative Agency",
    category: "agency",
    description: "Portfolio-style template for agencies",
    color: "from-pink-600 to-rose-500",
    popular: false,
  },
  {
    id: "4",
    title: "E-commerce Hero",
    category: "ecommerce",
    description: "Product showcase with conversion focus",
    color: "from-amber-500 to-orange-600",
    popular: false,
  },
  {
    id: "5",
    title: "AI Platform",
    category: "saas",
    description: "Designed for AI and ML products",
    color: "from-emerald-500 to-teal-600",
    popular: true,
  },
  {
    id: "6",
    title: "Minimal Startup",
    category: "startup",
    description: "Clean and minimal design",
    color: "from-slate-600 to-slate-800",
    popular: false,
  },
]

export default function TemplatesPage() {
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")

  const filteredTemplates = templates.filter((template) => {
    const matchesCategory = selectedCategory === "all" || template.category === selectedCategory
    const matchesSearch = template.title.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Templates</h1>
        <p className="mt-1 text-muted-foreground">
          Start with a professionally designed template and customize it to your needs.
        </p>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search templates..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="h-11 bg-secondary pl-10"
        />
      </div>

      {/* Categories */}
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            className={cn(
              "flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition-colors",
              selectedCategory === category.id
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card hover:border-primary/50"
            )}
          >
            <category.icon className="h-4 w-4" />
            {category.label}
          </button>
        ))}
      </div>

      {/* Templates Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredTemplates.map((template) => (
          <div
            key={template.id}
            className="group overflow-hidden rounded-xl border border-border bg-card transition-all hover:border-primary/50 hover:shadow-lg"
          >
            {/* Preview */}
            <div className={cn(
              "relative aspect-[4/3] bg-gradient-to-br p-6",
              template.color
            )}>
              {template.popular && (
                <Badge className="absolute left-3 top-3 bg-background/90 text-foreground">
                  Popular
                </Badge>
              )}
              <div className="flex h-full flex-col items-center justify-center text-white">
                <div className="mb-4 rounded-xl bg-white/20 p-3 backdrop-blur">
                  <Sparkles className="h-6 w-6" />
                </div>
                <div className="text-center">
                  <div className="mb-1 text-lg font-bold">{template.title}</div>
                  <div className="text-sm text-white/80">Landing Page</div>
                </div>
              </div>
              {/* Hover overlay */}
              <div className="absolute inset-0 flex items-center justify-center bg-background/80 opacity-0 transition-opacity group-hover:opacity-100">
                <div className="flex gap-3">
                  <Button size="sm" variant="secondary" className="gap-2">
                    <Eye className="h-4 w-4" />
                    Preview
                  </Button>
                  <Link href="/dashboard/create">
                    <Button size="sm" className="gap-2 bg-primary hover:bg-primary/90">
                      Use Template
                    </Button>
                  </Link>
                </div>
              </div>
            </div>

            {/* Info */}
            <div className="p-4">
              <h3 className="font-semibold">{template.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {template.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {filteredTemplates.length === 0 && (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border py-16">
          <Layout className="mb-4 h-12 w-12 text-muted-foreground" />
          <h3 className="mb-2 text-lg font-semibold">No templates found</h3>
          <p className="text-muted-foreground">
            Try adjusting your search or category filter
          </p>
        </div>
      )}
    </div>
  )
}
