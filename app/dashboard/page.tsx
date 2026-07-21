import Link from "next/link"
import { FileText, LayoutTemplate, TrendingUp, Clock, Plus, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { StatsCard } from "@/components/dashboard/stats-card"
import { ProjectCard } from "@/components/dashboard/project-card"

const stats = [
  { title: "Pages Created", value: 12, icon: FileText, trend: { value: 15, positive: true } },
  { title: "Templates Used", value: 5, icon: LayoutTemplate },
  { title: "Conversion Score", value: "94%", icon: TrendingUp, trend: { value: 8, positive: true } },
  { title: "Last Edited", value: "2h ago", icon: Clock },
]

const recentProjects = [
  { id: "1", title: "TechFlow Landing Page", status: "published" as const, lastEdited: "2 hours ago" },
  { id: "2", title: "SaaS Waitlist", status: "draft" as const, lastEdited: "1 day ago" },
  { id: "3", title: "Product Launch", status: "published" as const, lastEdited: "3 days ago" },
  { id: "4", title: "Agency Portfolio", status: "draft" as const, lastEdited: "1 week ago" },
]

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Welcome back</h1>
          <p className="mt-1 text-muted-foreground">
            Here&apos;s what&apos;s happening with your landing pages.
          </p>
        </div>
        <div className="flex gap-3">
          <Link href="/dashboard/templates">
            <Button variant="outline">
              <LayoutTemplate className="mr-2 h-4 w-4" />
              Browse Templates
            </Button>
          </Link>
          <Link href="/dashboard/create">
            <Button className="bg-primary hover:bg-primary/90">
              <Plus className="mr-2 h-4 w-4" />
              Create New Page
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <StatsCard key={stat.title} {...stat} />
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid gap-4 md:grid-cols-2">
        <Link
          href="/dashboard/create"
          className="group flex items-center gap-4 rounded-xl border border-dashed border-primary/50 bg-primary/5 p-6 transition-all hover:border-primary hover:bg-primary/10"
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary transition-transform group-hover:scale-110">
            <Sparkles className="h-7 w-7 text-primary-foreground" />
          </div>
          <div>
            <h3 className="font-semibold">Generate with AI</h3>
            <p className="text-sm text-muted-foreground">
              Describe your idea and let AI create your page
            </p>
          </div>
        </Link>
        <Link
          href="/dashboard/templates"
          className="group flex items-center gap-4 rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/50"
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-secondary transition-transform group-hover:scale-110">
            <LayoutTemplate className="h-7 w-7" />
          </div>
          <div>
            <h3 className="font-semibold">Start from Template</h3>
            <p className="text-sm text-muted-foreground">
              Choose from professionally designed templates
            </p>
          </div>
        </Link>
      </div>

      {/* Recent Projects */}
      <div>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold">Recent Projects</h2>
          <Link href="/dashboard/projects" className="text-sm text-primary hover:underline">
            View all
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {recentProjects.map((project) => (
            <ProjectCard key={project.id} {...project} />
          ))}
        </div>
      </div>
    </div>
  )
}
