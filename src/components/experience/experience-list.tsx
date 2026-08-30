"use client"

import Image from "next/image"
import type { PortfolioContent } from "@/content"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"

type ExperienceListProps = { content: PortfolioContent }

export function ExperienceList({ content }: ExperienceListProps) {
  const { experience, pages } = content
  return (
    <ol className="container flex flex-col">
      {experience.map((organisation, index) => (
        <li key={organisation.id} className="border-b border-border py-12 lg:py-16">
          <div className="mb-10 flex flex-col gap-5 border-l-2 border-accent pl-5 sm:flex-row sm:items-start sm:justify-between sm:pl-6">
            <div className="flex items-start gap-4">
              {organisation.logo ? <span className="grid size-12 shrink-0 place-items-center rounded-lg border border-border bg-white p-2"><Image src={organisation.logo.src} alt={organisation.logo.alt} width={40} height={40} className="max-h-8 w-auto object-contain" /></span> : null}
              <div className="flex flex-col gap-1">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">{String(index + 1).padStart(2, "0")} · {organisation.kind === "freelance" ? "Independent practice" : "Organisation"}</p>
                <h2 className="font-display text-3xl font-semibold tracking-tight">{organisation.organisation}</h2>
                {organisation.organisationDetail ? <p className="text-muted-foreground">{organisation.organisationDetail}</p> : null}
              </div>
            </div>
            <p className="font-mono text-sm text-muted-foreground">{organisation.location}</p>
          </div>
          <div className="flex flex-col gap-10 pl-0 lg:pl-16">
            {organisation.roles.map((role) => (
              <article key={role.id} className="grid gap-6 lg:grid-cols-12">
                <div className="flex flex-col gap-3 lg:col-span-4">
                  <p className="font-mono text-sm text-muted-foreground">{role.period}</p>
                  <h3 className="font-display text-2xl font-semibold tracking-tight">{role.title}</h3>
                  <p className="max-w-sm text-sm leading-6 text-muted-foreground">{role.summary}</p>
                  {role.proofPoints.length > 0 ? <div className="grid grid-cols-2 gap-3 pt-2 sm:grid-cols-3 lg:grid-cols-2">{role.proofPoints.map((point) => <div key={`${role.id}-${point.label}`} className="rounded-lg border border-border bg-card/50 p-3"><p className="font-display text-xl font-semibold text-accent">{point.value}</p><p className="mt-1 text-xs leading-4 text-muted-foreground">{point.label}</p></div>)}</div> : null}
                </div>
                <div className="flex flex-col gap-5 lg:col-span-8">
                  <p className="max-w-3xl text-lg leading-8">{role.description}</p>
                  <div className="flex flex-wrap gap-2">{role.technologies.map((technology) => <Badge key={technology} variant="outline">{technology}</Badge>)}</div>
                  <Accordion><AccordionItem value={role.id}><AccordionTrigger>{pages.experience.detailsLabel}</AccordionTrigger><AccordionContent><div className="flex flex-col gap-6 pt-2"><ul className="flex flex-col gap-3">{role.achievements.map((achievement) => <li key={achievement} className="border-l border-border pl-4 leading-7">{achievement}</li>)}</ul>{role.details.map((detail) => <div key={detail.title} className="flex flex-col gap-3"><h4 className="font-display text-lg font-semibold">{detail.title}</h4><ul className="flex flex-col gap-2">{detail.items.map((item) => <li key={item} className="leading-7 text-muted-foreground">{item}</li>)}</ul></div>)}</div></AccordionContent></AccordionItem></Accordion>
                </div>
              </article>
            ))}
            {organisation.engagements.length > 0 ? <div className="border-t border-border pt-8"><p className="mb-5 font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">Client engagements</p><div className="grid gap-4 md:grid-cols-2">{organisation.engagements.map((engagement) => <div key={engagement.id} className="rounded-xl border border-border bg-card/40 p-5"><div className="flex items-center justify-between gap-3"><h3 className="font-display text-xl font-semibold">{engagement.client}</h3>{engagement.logo ? <span className="rounded-md bg-white px-2 py-1"><Image src={engagement.logo.src} alt={engagement.logo.alt} width={64} height={24} className="max-h-6 w-auto object-contain" /></span> : null}</div><p className="mt-2 text-sm leading-6 text-muted-foreground">{engagement.summary}</p><div className="mt-4 flex flex-wrap gap-2">{engagement.technologies.map((technology) => <Badge key={technology} variant="outline">{technology}</Badge>)}</div></div>)}</div></div> : null}
          </div>
        </li>
      ))}
    </ol>
  )
}
