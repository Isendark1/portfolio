import type { Capability } from "@/content"

type CapabilityGridProps = {
  capabilities: Capability[]
}

export function CapabilityGrid({ capabilities }: CapabilityGridProps) {
  return (
    <ol className="grid border-y border-border lg:grid-cols-3 lg:divide-x lg:divide-border">
      {capabilities.map((capability, index) => (
        <li
          key={capability.id}
          className="flex flex-col gap-6 border-b border-border px-1 py-8 last:border-b-0 sm:px-6 lg:border-b-0 lg:py-10"
        >
          <span className="font-mono text-xs text-accent">
            {String(index + 1).padStart(2, "0")}
          </span>
          <div className="flex flex-col gap-3">
            <h3 className="font-display text-2xl font-semibold tracking-tight">
              {capability.title}
            </h3>
            <p className="leading-6 text-muted-foreground">{capability.summary}</p>
          </div>
          <ul className="mt-auto flex flex-col gap-2 text-sm">
            {capability.skills.map((skill) => (
              <li key={skill} className="border-l border-border pl-3">
                {skill}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  )
}
