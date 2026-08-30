import Image from "next/image"
import type { Locale, PortfolioContent } from "@/content"
import { Badge } from "@/components/ui/badge"

import { PageIntro } from "./page-intro"

type WorkPageProps = {
  locale: Locale
  content: PortfolioContent
}

export function WorkPage({ content }: WorkPageProps) {
  const { pages, caseStudies, labs, professionalContexts } = content
  const copy = pages.work

  return (
    <div className="flex flex-col">
      <PageIntro
        eyebrow={copy.eyebrow}
        title={copy.title}
        introduction={copy.introduction}
      />

      <div className="container flex flex-col">
        {professionalContexts.map((context, contextIndex) => {
          const studies = context.caseStudyIds
            .map((id) => caseStudies.find((study) => study.id === id))
            .filter((study): study is (typeof caseStudies)[number] => Boolean(study))
          return (
          <section key={context.id} className="border-b border-border py-14 first:pt-0 lg:py-20">
            <header className="mb-10 flex flex-col gap-5 rounded-xl border border-border bg-muted/30 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div className="flex items-center gap-4">
                {context.logo ? <span className="grid size-14 shrink-0 place-items-center rounded-lg border border-border bg-white p-2"><Image src={context.logo.src} alt={context.logo.alt} width={48} height={40} className="max-h-9 w-auto object-contain" /></span> : null}
                <div><p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">{String(contextIndex + 1).padStart(2, "0")} · {context.period}</p><h2 className="mt-1 font-display text-3xl font-semibold tracking-tight">{context.name}</h2>{context.detail ? <p className="text-muted-foreground">{context.detail}</p> : null}</div>
              </div>
              <p className="max-w-xl text-sm leading-6 text-muted-foreground">{context.summary}</p>
            </header>
            <ol className="flex flex-col">
        {studies.map((study, index) => (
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
          </section>
          )
        })}
      </div>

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
