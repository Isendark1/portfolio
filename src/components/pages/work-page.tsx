import Image from "next/image"
import type { Locale, PortfolioContent } from "@/content"
import { isEditorialProofImage } from "@/content/media"
import { buildWorkTimelineItems } from "@/lib/timeline-items"
import { PageWithTimeline } from "@/components/layout/page-with-timeline"
import { EditorialImage } from "@/components/ui/editorial-image"
import { ReportDownloadLink } from "@/components/ui/report-download-link"
import { CaseStudyEntry } from "@/components/work/case-study-entry"
import { Badge } from "@/components/ui/badge"

import { PageIntro } from "./page-intro"

type WorkPageProps = {
  locale: Locale
  content: PortfolioContent
}

export function WorkPage({ content }: WorkPageProps) {
  const { pages, caseStudies, labs, professionalContexts } = content
  const copy = pages.work
  const timelineItems = buildWorkTimelineItems(professionalContexts, caseStudies)
  const caseStudyLabels = {
    overviewLabel: copy.overviewLabel,
    builtLabel: copy.builtLabel,
    scopeLabel: copy.scopeLabel,
    detailsLabel: copy.detailsLabel,
    hideDetailsLabel: copy.hideDetailsLabel,
  }

  return (
    <div className="flex flex-col">
      <PageIntro
        eyebrow={copy.eyebrow}
        title={copy.title}
        introduction={copy.introduction}
      />

      <PageWithTimeline items={timelineItems} timelineLabel={copy.timelineLabel}>
        <div className="flex flex-col">
          {professionalContexts.map((context) => {
            const studies = context.caseStudyIds
              .map((id) => caseStudies.find((study) => study.id === id))
              .filter((study): study is (typeof caseStudies)[number] => Boolean(study))
            const proofImage =
              context.image && isEditorialProofImage(context.image) ? context.image : undefined
            const gallery =
              context.gallery?.filter((item) => isEditorialProofImage(item)) ?? []
            const hasEvidence = Boolean(proofImage) || gallery.length > 0
            const multiStudy = studies.length > 1

            return (
              <section
                key={context.id}
                id={context.id}
                className="border-b border-border py-10 last:border-b-0 lg:py-14"
              >
                <header className="mb-6 flex flex-col gap-5 lg:mb-8">
                  <div className="flex min-w-0 flex-col gap-3 border-l-2 border-accent pl-4 sm:pl-5">
                    <div className="flex min-w-0 items-center gap-3">
                      {context.logo ? (
                        <span className="grid size-10 shrink-0 place-items-center rounded-md border border-border bg-white p-1.5">
                          <Image
                            src={context.logo.src}
                            alt={context.logo.alt}
                            width={32}
                            height={32}
                            className="max-h-7 w-auto object-contain"
                          />
                        </span>
                      ) : null}
                      <div className="min-w-0">
                        <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
                          {context.period}
                        </p>
                        <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                          {context.name}
                        </h2>
                        {context.detail ? (
                          <p className="mt-0.5 text-sm text-muted-foreground">{context.detail}</p>
                        ) : null}
                      </div>
                    </div>
                    <p className="max-w-3xl text-sm leading-7 text-muted-foreground">
                      {context.summary}
                    </p>
                    {context.report ? (
                      <ReportDownloadLink report={context.report} />
                    ) : null}
                  </div>

                  {hasEvidence ? (
                    <div className="flex flex-col gap-3 border-t border-border pt-5">
                      {proofImage ? (
                        <EditorialImage
                          image={proofImage}
                          layout={multiStudy ? "compact" : "feature"}
                          priority={context.id === "opteamis"}
                          className={multiStudy ? "max-w-md" : "w-full max-w-4xl"}
                        />
                      ) : null}
                    {gallery.length > 0 ? (
                      <div
                        className={
                          multiStudy
                            ? "grid max-w-2xl items-stretch gap-3 sm:grid-cols-2"
                            : "grid w-full max-w-4xl items-stretch gap-4 sm:grid-cols-2"
                        }
                      >
                        {gallery.map((item) => (
                          <EditorialImage key={item.src} image={item} layout="pair" />
                        ))}
                      </div>
                    ) : null}
                    </div>
                  ) : null}
                </header>

                <div className="flex flex-col">
                  {studies.map((study) => (
                    <CaseStudyEntry key={study.id} study={study} labels={caseStudyLabels} />
                  ))}
                </div>
              </section>
            )
          })}
        </div>
      </PageWithTimeline>

      <section className="bg-muted/40 py-16 lg:py-20">
        <div className="container flex flex-col gap-10">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-muted-foreground">
            {copy.labsTitle}
          </h2>
          <ul className="grid gap-6 md:grid-cols-2">
            {labs.map((project) => (
              <li
                key={project.id}
                className="flex flex-col gap-3 border border-border bg-background p-5"
              >
                <h3 className="font-display text-xl font-semibold">{project.title}</h3>
                <p className="text-sm leading-6 text-muted-foreground">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <Badge key={technology} variant="outline">
                      {technology}
                    </Badge>
                  ))}
                </div>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-auto text-sm text-accent hover:underline"
                >
                  GitHub
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  )
}
