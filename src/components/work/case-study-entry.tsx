"use client"

import { useCallback, useEffect } from "react"

import type { CaseStudy, ProofPoint } from "@/content"
import { useCaseStudyReveal } from "@/hooks/use-case-study-reveal"
import { Badge } from "@/components/ui/badge"
import { EditorialDisclosure } from "@/components/ui/editorial-disclosure"
import { ReportDownloadLink } from "@/components/ui/report-download-link"

type CaseStudyLabels = {
  overviewLabel: string
  builtLabel: string
  scopeLabel: string
  detailsLabel: string
  hideDetailsLabel: string
}

type CaseStudyEntryProps = {
  study: CaseStudy
  labels: CaseStudyLabels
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

export function CaseStudyEntry({ study, labels }: CaseStudyEntryProps) {
  const { contentRef, revealBlocks } = useCaseStudyReveal()

  const handleOpenChange = useCallback(
    (open: boolean) => {
      if (!open) return
      requestAnimationFrame(() => revealBlocks())
    },
    [revealBlocks],
  )

  useEffect(() => {
    if (window.location.hash !== `#${study.id}`) return

    const trigger = document
      .getElementById(study.id)
      ?.querySelector<HTMLElement>('[data-slot="accordion-trigger"]')
    trigger?.click()
    requestAnimationFrame(() => revealBlocks())
    document.getElementById(study.id)?.scrollIntoView({ behavior: "smooth", block: "start" })
  }, [study.id, revealBlocks])

  const teaser = study.impactSummary ?? study.context

  return (
    <article
      id={study.id}
      className="scroll-mt-28 border-t border-border py-6 first:border-t-0 first:pt-0 lg:py-7"
    >
      <div className="grid gap-3 lg:grid-cols-12 lg:items-start lg:gap-6">
        <div className="flex flex-col gap-1 lg:col-span-4">
          <p className="font-mono text-xs leading-5 text-muted-foreground">
            {study.periodLabel} · {study.positionTitle}
          </p>
          <h3 className="font-display text-lg font-semibold tracking-tight sm:text-xl">
            {study.title}
          </h3>
          {study.types.length > 0 ? (
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
              {study.types.join(" / ")}
            </p>
          ) : null}
        </div>
        <div className="flex flex-col gap-2 lg:col-span-8">
          <p className="max-w-prose text-sm leading-relaxed text-foreground/90">{teaser}</p>
          <InlineProofPoints points={study.proofPoints} />
          <EditorialDisclosure
            value={study.id}
            openLabel={labels.detailsLabel}
            closeLabel={labels.hideDetailsLabel}
            tone="action"
            onOpenChange={handleOpenChange}
          >
            <div
              ref={contentRef}
              className="flex max-w-prose flex-col gap-8 lg:max-w-3xl lg:gap-10"
            >
              {study.technologies.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {study.technologies.map((technology) => (
                    <Badge
                      key={technology}
                      variant="outline"
                      className="h-auto border-border/50 bg-transparent px-2.5 py-0.5 text-[13px] font-normal text-muted-foreground"
                    >
                      {technology}
                    </Badge>
                  ))}
                </div>
              ) : null}
              {study.report ? <ReportDownloadLink report={study.report} /> : null}

              <WorkOverview
                label={labels.overviewLabel}
                context={study.context}
                challenge={study.challenge}
                role={study.role}
              />

              <WorkBuilt label={labels.builtLabel} body={study.solution} />

              {study.highlights.length > 0 ? (
                <WorkScope label={labels.scopeLabel} groups={study.highlights} />
              ) : null}

              {study.impactReach ? (
                <div className="flex flex-col gap-1.5 border-t border-border/60 pt-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                    {study.impactReach.label}
                  </p>
                  <p className="font-mono text-sm uppercase tracking-[0.08em] text-foreground/90">
                    {study.impactReach.value}
                  </p>
                </div>
              ) : null}
            </div>
          </EditorialDisclosure>
        </div>
      </div>
    </article>
  )
}

function WorkOverview({
  label,
  context,
  challenge,
  role,
}: {
  label: string
  context: string
  challenge: string
  role: string
}) {
  return (
    <section data-reveal-block className="flex flex-col gap-4">
      <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
        {label}
      </p>
      <div className="flex flex-col gap-4 text-base leading-7 text-foreground/90">
        <p>{context}</p>
        <p>{challenge}</p>
        <p className="text-muted-foreground">{role}</p>
      </div>
    </section>
  )
}

function WorkBuilt({ label, body }: { label: string; body: string }) {
  const paragraphs = body.split(/\n\n+/).filter(Boolean)

  return (
    <section
      data-reveal-block
      className="flex flex-col gap-3 rounded-xl border border-border bg-muted/20 px-4 py-4 sm:px-5 sm:py-5"
    >
      <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">{label}</p>
      <div className="flex flex-col gap-2.5">
        {paragraphs.map((paragraph) => (
          <p key={paragraph} className="text-base leading-7 md:text-[17px] md:leading-[1.6]">
            {paragraph}
          </p>
        ))}
      </div>
    </section>
  )
}

function WorkScope({
  label,
  groups,
}: {
  label: string
  groups: CaseStudy["highlights"]
}) {
  return (
    <section data-reveal-block className="flex flex-col gap-5">
      <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
        {label}
      </p>
      <div className="flex flex-col gap-4">
        {groups.map((group) => (
          <div key={group.category} className="flex flex-col gap-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
              {group.category}
            </p>
            <ul className="flex flex-col gap-1.5 pl-0">
              {group.items.map((item) => (
                <li key={item} className="text-base leading-7 text-foreground/90">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
