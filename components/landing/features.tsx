import { Sparkles, Layers, Search, Download, Palette, Zap } from "lucide-react"

const features = [
  {
    icon: Sparkles,
    title: "AI Page Generator",
    description: "Describe your startup idea and watch as AI creates a complete landing page structure in seconds.",
  },
  {
    icon: Layers,
    title: "Editable Blocks",
    description: "Drag, drop, and customize every section. Full control over your page layout and content.",
  },
  {
    icon: Search,
    title: "SEO Optimization",
    description: "Built-in SEO tools ensure your page ranks well. Meta tags, keywords, and structured data included.",
  },
  {
    icon: Download,
    title: "Export & Publish",
    description: "Export clean HTML/CSS code or publish directly. Your page, your hosting, your choice.",
  },
  {
    icon: Palette,
    title: "Custom Themes",
    description: "Choose from professional themes or create your own. Full typography and color control.",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Generated pages are optimized for speed. Core Web Vitals optimized out of the box.",
  },
]

export function Features() {
  return (
    <section id="features" className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">
            Everything you need to build landing pages
          </h2>
          <p className="text-lg text-muted-foreground">
            Powerful features that make creating high-converting landing pages effortless.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-xl border border-border bg-card/50 p-6 transition-all hover:border-primary/50 hover:bg-card"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="mb-2 text-lg font-semibold">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
