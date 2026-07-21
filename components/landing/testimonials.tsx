import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Founder, TechFlow",
    avatar: "SC",
    content: "PageCraft AI saved us weeks of work. We went from idea to a polished landing page in under an hour. The AI understood exactly what we needed.",
    rating: 5,
  },
  {
    name: "Marcus Johnson",
    role: "Product Lead, Startup Labs",
    avatar: "MJ",
    content: "The visual editor is incredibly intuitive. I was able to customize every detail without touching code. Perfect for non-technical founders.",
    rating: 5,
  },
  {
    name: "Emily Rodriguez",
    role: "Marketing Director, GrowthCo",
    avatar: "ER",
    content: "We&apos;ve used many landing page builders, but PageCraft&apos;s AI-generated copy is genuinely impressive. It captures our brand voice perfectly.",
    rating: 5,
  },
]

export function Testimonials() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">
            Loved by founders and marketers
          </h2>
          <p className="text-lg text-muted-foreground">
            See what our users have to say about their experience.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="rounded-xl border border-border bg-card p-6"
            >
              <div className="mb-4 flex gap-1">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-chart-4 text-chart-4" />
                ))}
              </div>
              <p className="mb-6 text-muted-foreground">{testimonial.content}</p>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20 text-sm font-medium text-primary">
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="font-medium">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
