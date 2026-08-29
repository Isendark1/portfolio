import type { Metric } from "@/content"

type MetricStripProps = {
  metrics: Metric[]
}

export function MetricStrip({ metrics }: MetricStripProps) {
  return (
    <ul className="grid grid-cols-2 divide-x divide-y divide-border border-y border-border lg:grid-cols-4 lg:divide-y-0">
      {metrics.map((metric) => (
        <li key={metric.id} className="flex min-h-40 flex-col justify-between gap-4 p-5 sm:p-6">
          <span className="font-mono text-4xl font-medium tracking-tight sm:text-5xl">
            {metric.value}
          </span>
          <span className="flex flex-col gap-1">
            <span className="font-display font-medium">{metric.label}</span>
            <span className="text-sm leading-5 text-muted-foreground">
              {metric.detail}
            </span>
          </span>
        </li>
      ))}
    </ul>
  )
}
