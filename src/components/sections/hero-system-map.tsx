import type { Capability, Metric } from "@/content"

type HeroSystemMapProps = {
  capabilities: Capability[]
  metrics: Metric[]
  labels: {
    platform: string
    products: string
    impact: string
    summary: string
  }
}

export function HeroSystemMap({
  capabilities,
  metrics,
  labels,
}: HeroSystemMapProps) {
  const platform = capabilities.find(({ id }) => id === "data-platforms")
  const products = capabilities.find(({ id }) => id === "ai-products")

  return (
    <figure className="relative overflow-hidden rounded-xl border border-border bg-muted/40 p-4 sm:p-6">
      <figcaption className="mb-5 max-w-2xl text-sm leading-6 text-muted-foreground">
        {labels.summary}
      </figcaption>
      <div className="relative grid gap-3 lg:grid-cols-[1fr_1.15fr_1fr] lg:items-stretch">
        <section className="flex flex-col gap-5 rounded-lg border border-border bg-background p-5">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
            01
          </p>
          <h3 className="font-display text-lg font-semibold">{labels.platform}</h3>
          {platform ? (
            <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
              {platform.skills.slice(0, 4).map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          ) : null}
        </section>

        <div
          aria-hidden="true"
          className="absolute left-1/3 top-1/2 hidden h-px w-1/3 bg-border lg:block"
        />

        <section className="relative flex flex-col gap-5 rounded-lg border border-accent bg-background p-5">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
            02
          </p>
          <h3 className="font-display text-lg font-semibold">{labels.products}</h3>
          {products ? (
            <ul className="flex flex-col gap-2 text-sm">
              {products.skills.slice(0, 4).map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          ) : null}
        </section>

        <section className="flex flex-col gap-5 rounded-lg border border-border bg-background p-5">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
            03
          </p>
          <h3 className="font-display text-lg font-semibold">{labels.impact}</h3>
          <ul className="grid grid-cols-2 gap-4">
            {metrics.slice(0, 4).map((metric) => (
              <li key={metric.id} className="flex flex-col gap-1">
                <span className="font-mono text-lg font-medium text-accent">
                  {metric.value}
                </span>
                <span className="text-xs text-muted-foreground">{metric.label}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </figure>
  )
}
