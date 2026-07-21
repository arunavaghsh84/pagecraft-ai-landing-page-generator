"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import {
  ArrowLeft,
  Edit,
  ExternalLink,
  Download,
  Clock,
  Save,
  History,
  Search,
  Sparkles,
} from "lucide-react"

const mockVersions = [
  { id: "1", date: "Today, 2:30 PM", changes: "Updated hero headline" },
  { id: "2", date: "Yesterday, 4:15 PM", changes: "Changed color scheme" },
  { id: "3", date: "Dec 28, 2025", changes: "Initial creation" },
]

export default function ProjectDetailPage() {
  const [title, setTitle] = useState("TechFlow Landing Page")
  const [seoTitle, setSeoTitle] = useState("TechFlow - AI-Powered Workflow Automation")
  const [seoDescription, setSeoDescription] = useState(
    "Automate your workflows with AI. TechFlow helps teams save time and increase productivity."
  )
  const [seoKeywords, setSeoKeywords] = useState("AI, automation, workflow, productivity")

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/dashboard/projects">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold">{title}</h1>
              <Badge>Published</Badge>
            </div>
            <p className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="h-3.5 w-3.5" />
              Last edited 2 hours ago
            </p>
          </div>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="gap-2">
            <ExternalLink className="h-4 w-4" />
            Preview
          </Button>
          <Button variant="outline" className="gap-2">
            <Download className="h-4 w-4" />
            Export
          </Button>
          <Link href="/dashboard/create">
            <Button className="gap-2 bg-primary hover:bg-primary/90">
              <Edit className="h-4 w-4" />
              Edit Page
            </Button>
          </Link>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main Content */}
        <div className="space-y-6 lg:col-span-2">
          {/* Page Preview */}
          <div className="rounded-xl border border-border bg-card">
            <div className="border-b border-border p-4">
              <h2 className="font-semibold">Page Preview</h2>
            </div>
            <div className="p-4">
              <div className="overflow-hidden rounded-lg border border-border">
                <div className="flex items-center gap-2 border-b border-border bg-secondary/50 px-4 py-2">
                  <div className="flex gap-1.5">
                    <div className="h-3 w-3 rounded-full bg-destructive/60" />
                    <div className="h-3 w-3 rounded-full bg-chart-4/60" />
                    <div className="h-3 w-3 rounded-full bg-chart-5/60" />
                  </div>
                </div>
                <div className="aspect-video bg-secondary/30 p-8">
                  <div className="mx-auto max-w-md text-center">
                    <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary">
                      <Sparkles className="h-6 w-6 text-primary-foreground" />
                    </div>
                    <h3 className="mb-2 text-xl font-bold">TechFlow</h3>
                    <p className="text-sm text-muted-foreground">
                      AI-Powered Workflow Automation
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* SEO Settings */}
          <div className="rounded-xl border border-border bg-card">
            <div className="border-b border-border p-4">
              <div className="flex items-center gap-2">
                <Search className="h-5 w-5 text-muted-foreground" />
                <h2 className="font-semibold">SEO Settings</h2>
              </div>
            </div>
            <div className="space-y-5 p-4">
              <div className="space-y-2">
                <Label htmlFor="seo-title">Page Title</Label>
                <Input
                  id="seo-title"
                  value={seoTitle}
                  onChange={(e) => setSeoTitle(e.target.value)}
                  className="bg-secondary"
                />
                <p className="text-xs text-muted-foreground">
                  {seoTitle.length}/60 characters
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="seo-description">Meta Description</Label>
                <Textarea
                  id="seo-description"
                  value={seoDescription}
                  onChange={(e) => setSeoDescription(e.target.value)}
                  className="bg-secondary"
                  rows={3}
                />
                <p className="text-xs text-muted-foreground">
                  {seoDescription.length}/160 characters
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="seo-keywords">Keywords</Label>
                <Input
                  id="seo-keywords"
                  value={seoKeywords}
                  onChange={(e) => setSeoKeywords(e.target.value)}
                  className="bg-secondary"
                  placeholder="Comma-separated keywords"
                />
              </div>

              <Button className="gap-2">
                <Save className="h-4 w-4" />
                Save SEO Settings
              </Button>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Page Settings */}
          <div className="rounded-xl border border-border bg-card">
            <div className="border-b border-border p-4">
              <h2 className="font-semibold">Page Settings</h2>
            </div>
            <div className="space-y-4 p-4">
              <div className="space-y-2">
                <Label htmlFor="title">Page Name</Label>
                <Input
                  id="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="bg-secondary"
                />
              </div>
              <div className="space-y-2">
                <Label>Status</Label>
                <div className="flex gap-2">
                  <Button variant="secondary" size="sm" className="flex-1">
                    Published
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1">
                    Draft
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Version History */}
          <div className="rounded-xl border border-border bg-card">
            <div className="border-b border-border p-4">
              <div className="flex items-center gap-2">
                <History className="h-5 w-5 text-muted-foreground" />
                <h2 className="font-semibold">Version History</h2>
              </div>
            </div>
            <div className="divide-y divide-border">
              {mockVersions.map((version) => (
                <div key={version.id} className="p-4">
                  <div className="mb-1 text-sm font-medium">{version.date}</div>
                  <div className="text-sm text-muted-foreground">{version.changes}</div>
                </div>
              ))}
            </div>
            <div className="border-t border-border p-4">
              <Button variant="ghost" className="w-full text-sm">
                View All Versions
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
