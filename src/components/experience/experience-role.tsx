"use client"

import type { ExperienceRole, ProofPoint } from "@/content"
import { Badge } from "@/components/ui/badge"
import { EditorialDisclosure } from "@/components/ui/editorial-disclosure"
import { cn } from "@/lib/utils"

type ExperienceRoleCardProps = {
  role: ExperienceRole
  labels: {
    detailsLabel: string
    hideDetailsLabel: string
    highlightsLabel: string
  }
}

const detailsGridClass =
  "grid grid-cols-1 gap-x-10 gap-y-4 md:grid-cols-2 md:gap-x-14"

const STACK_PREVIEW_COUNT = 4

function DetailItem({ children }: { children: string }) {
  return (
    <li className="border-l border-border pl-3 text-sm leading-6 text-foreground transition-colors hover:border-accent md:text-[15px] md:leading-relaxed">
      {children}
    </li>
  )
}

function InlineProofPoints({ points }: { points: ProofPoint[] }) {
  if (points.length === 0) return null

  return (
    <p className="font-mono text-xs leading-5 text-muted-foreground">
      {points.map((point, index) => (
        <span key={point.label}>
          {index > 0 ? <span className="px-1.5 text-border">·</span> : null}
          <span className="font-display text-sm font-semibold text-accent">{point.value}</span>{" "}
          {point.label}
        </span>
      ))}
    </p>
  )
}

function StackPreview({ technologies }: { technologies: string[] }) {
  const visible = technologies.slice(0, STACK_PREVIEW_COUNT)
  const overflow = technologies.length - visible.length

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {visible.map((technology) => (
        <Badge
          key={technology}
          variant="outline"
          className="h-auto border-border/50 bg-transparent px-2 py-0.5 text-[11px] font-normal text-muted-foreground"
        >
          {technology}
        </Badge>
      ))}
      {overflow > 0 ? (
        <span className="font-mono text-[11px] text-muted-foreground">+{overflow}</span>
      ) : null}
    </div>
  )
}

export function ExperienceRoleCard({ role, labels }: ExperienceRoleCardProps) {
  const hasDetails =
    Boolean(role.description) ||
    role.achievements.length > 0 ||
    role.details.length > 0 ||
    role.technologies.length > STACK_PREVIEW_COUNT

  return (
    <article id={role.id} className="scroll-mt-28 border-t border-border pt-5 first:border-t-0 first:pt-0">
      <div className="grid gap-3 lg:grid-cols-12 lg:items-start lg:gap-6">
        <div className="flex flex-col gap-1 lg:col-span-3">
          <p className="font-mono text-xs leading-5 text-muted-foreground">{role.period}</p>
          <h3 className="font-display text-lg font-semibold tracking-tight sm:text-xl">
            {role.title}
          </h3>
        </div>
        <div className="flex flex-col gap-2.5 lg:col-span-9">
          <p className="max-w-prose text-sm leading-relaxed text-foreground/90">
            {role.summary}
          </p>
          <InlineProofPoints points={role.proofPoints} />
          <StackPreview technologies={role.technologies} />
        </div>
      </div>

      {hasDetails ? (
        <EditorialDisclosure
          value={role.id}
          openLabel={labels.detailsLabel}
          closeLabel={labels.hideDetailsLabel}
        >
          <div className="flex max-w-prose flex-col gap-6 lg:max-w-4xl">
            {role.description ? (
              <p className="text-sm leading-relaxed text-foreground/90 sm:text-[15px] sm:leading-[1.65]">
                {role.description}
              </p>
            ) : null}
            {role.technologies.length > 0 ? (
              <div className="flex flex-wrap gap-1.5">
                {role.technologies.map((technology) => (
                  <Badge
                    key={technology}
                    variant="outline"
                    className="h-auto border-border/50 bg-transparent px-2 py-0.5 text-[12px] font-normal text-muted-foreground"
                  >
                    {technology}
                  </Badge>
                ))}
              </div>
            ) : null}
            {role.achievements.length > 0 ? (
              <section>
                <h4 className="mb-4 font-mono text-xs uppercase tracking-[0.16em] text-accent">
                  {labels.highlightsLabel}
                </h4>
                <ul className={detailsGridClass}>
                  {role.achievements.map((achievement) => (
                    <DetailItem key={achievement}>{achievement}</DetailItem>
                  ))}
                </ul>
              </section>
            ) : null}
            {role.details.length > 0 ? (
              <div className={cn(detailsGridClass, "items-start")}>
                {role.details.map((section) => (
                  <section key={section.title}>
                    <h4 className="mb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                      {section.title}
                    </h4>
                    <ul className="flex flex-col gap-3">
                      {section.items.map((item) => (
                        <DetailItem key={item}>{item}</DetailItem>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>
            ) : null}
          </div>
        </EditorialDisclosure>
      ) : null}
    </article>
  )
}
