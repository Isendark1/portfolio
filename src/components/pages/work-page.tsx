import type { Locale, PortfolioContent } from "@/content"
import { Badge } from "@/components/ui/badge"

import { PageIntro } from "./page-intro"

type WorkPageProps = {
  locale: Locale
  content: PortfolioContent
}

export function WorkPage({ locale, content }: WorkPageProps) {
  const { pages, caseStudies, labs } = content
  const copy = pages.work

  return (
    <div className="flex flex-col">
      <PageIntro
        eyebrow={copy.eyebrow}
        title={copy.title}
        introduction={copy.introduction}
      />

      <ol className="container flex flex-col">
        {caseStudies.map((study, index) => (
          <li
            key={study.id}
            id={study.id}
            className="grid gap-8 border-b border-border py-16 lg:grid-cols-12 lg:py-20"
          >
            <div className="flex flex-col gap-4 lg:col-span-4">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-tight">
                {study.title}
              </h2>
              <div className="flex flex-wrap gap-2">
                {study.technologies.map((technology) => (
                  <Badge key={technology} variant="outline">
                    {technology}
                  </Badge>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-8 lg:col-span-8">
              <WorkBlock label={copy.contextLabel} body={study.context} />
              <WorkBlock label={copy.challengeLabel} body={study.challenge} />
              <WorkBlock label={copy.roleLabel} body={study.role} />
              <WorkBlock label={copy.solutionLabel} body={study.solution} />
              <WorkList label={copy.highlightsLabel} items={study.highlights} />
              <WorkList label={copy.outcomesLabel} items={study.outcomes} />
            </div>
          </li>
        ))}
      </ol>

      <section className="bg-muted/40 py-16 lg:py-20">
        <div className="container flex flex-col gap-10">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-muted-foreground">
            {copy.labsTitle}
          </h2>
          <ul className="grid gap-6 md:grid-cols-2">
            {labs.map((project) => (
              <li key={project.id} className="flex flex-col gap-3 border border-border bg-background p-5">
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

function WorkBlock({ label, body }: { label: string; body: string }) {
  return (
    <div className="flex flex-col gap-2">
      <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
        {label}
      </p>
      <p className="max-w-3xl leading-7">{body}</p>
    </div>
  )
}

function WorkList({ label, items }: { label: string; items: string[] }) {
  return (
    <div className="flex flex-col gap-3">
      <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
        {label}
      </p>
      <ul className="flex flex-col gap-2">
        {items.map((item) => (
          <li key={item} className="border-l border-border pl-4 leading-7">
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}
