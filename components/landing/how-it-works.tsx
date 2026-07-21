import { Lightbulb, Wand2, Settings, Rocket } from "lucide-react"

const steps = [
  {
    number: "01",
    icon: Lightbulb,
    title: "Enter Your Idea",
    description: "Describe your startup, product, or service. Tell us about your target audience and goals.",
  },
  {
    number: "02",
    icon: Wand2,
    title: "AI Generates Your Page",
    description: "Our AI analyzes your input and creates a complete landing page structure with copy and sections.",
  },
  {
    number: "03",
    icon: Settings,
    title: "Customize & Edit",
    description: "Use our visual editor to tweak colors, fonts, content, and layout. Make it uniquely yours.",
  },
  {
    number: "04",
    icon: Rocket,
    title: "Export & Launch",
    description: "Download the code or publish directly. Your landing page is ready to convert visitors.",
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="border-y border-border bg-secondary/30 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">
            How it works
          </h2>
          <p className="text-lg text-muted-foreground">
            From idea to live landing page in four simple steps.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <div key={step.number} className="relative">
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="absolute right-0 top-10 hidden h-0.5 w-full translate-x-1/2 bg-gradient-to-r from-primary/50 to-transparent lg:block" />
              )}

              <div className="relative rounded-xl border border-border bg-card p-6">
                <div className="mb-4 text-4xl font-bold text-primary/20">{step.number}</div>
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <step.icon className="h-5 w-5" />
                </div>
                <h3 className="mb-2 text-lg font-semibold">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
