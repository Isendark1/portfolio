import Image from "next/image"
import type { Locale, PortfolioContent } from "@/content"
import { certificationLogos } from "@/content/media"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"

import { PageIntro } from "./page-intro"

type AboutPageProps = {
  locale: Locale
  content: PortfolioContent
}

export function AboutPage({ content }: AboutPageProps) {
  const { profile, pages, capabilities, education, certifications, languages } = content
  const copy = pages.about
  const certificationGroups = groupByCategory(certifications)

  return (
    <div className="flex flex-col">
      <PageIntro
        eyebrow={copy.eyebrow}
        title={copy.title}
        introduction={copy.introduction}
      />

      <section className="container grid gap-10 py-16 lg:grid-cols-12 lg:py-20">
        <div className="flex flex-col gap-6 lg:col-span-7">
          <p className="max-w-2xl text-lg leading-8">{profile.introduction}</p>
          <a
            href={profile.cvPath}
            className={cn(buttonVariants({ variant: "outline" }), "self-start")}
          >
            {profile.cvLabel}
          </a>
        </div>
        <div className="flex flex-col gap-4 lg:col-span-5">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
            {profile.location}
          </p>
          <p className="leading-7 text-muted-foreground">{profile.availability}</p>
        </div>
      </section>

      <Separator />

      <section className="container grid gap-10 py-16 lg:grid-cols-12 lg:py-20">
        <h2 className="font-display text-3xl font-semibold tracking-tight lg:col-span-4">
          {copy.approachTitle}
        </h2>
        <ul className="flex flex-col gap-6 lg:col-span-8">
          {copy.approach.map((item) => (
            <li key={item} className="border-l border-accent pl-4">
              <p className="max-w-2xl leading-7">{item}</p>
            </li>
          ))}
        </ul>
      </section>

      <Separator />

      <section className="container flex flex-col gap-10 py-16 lg:py-20">
        {capabilities.map((capability) => (
          <div key={capability.id} className="grid gap-6 border-t border-border pt-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="font-display text-2xl font-semibold tracking-tight">
                {capability.title}
              </h2>
              <p className="mt-3 max-w-sm text-sm leading-6 text-muted-foreground">
                {capability.summary}
              </p>
            </div>
            <ul className="flex flex-wrap gap-2 lg:col-span-8">
              {capability.skills.map((skill) => (
                <li key={skill}>
                  <Badge variant="outline">{skill}</Badge>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <Separator />

      <section className="container flex flex-col gap-10 py-16 lg:py-20">
        <h2 className="font-display text-3xl font-semibold tracking-tight">
          {copy.educationTitle}
        </h2>
        <ul className="flex flex-col">
          {education.map((item) => (
            <li key={item.id} className="grid gap-4 border-t border-border py-8 lg:grid-cols-12">
              <p className="font-mono text-sm text-muted-foreground lg:col-span-3">
                {item.period}
              </p>
              <div className="flex flex-col gap-3 lg:col-span-9">
                <div className="flex items-start gap-4">
                  {item.logo ? <span className="grid size-12 shrink-0 place-items-center rounded-lg border border-border bg-white p-2"><Image src={item.logo.src} alt={item.logo.alt} width={40} height={40} className="max-h-8 w-auto object-contain" /></span> : null}
                  <div><h3 className="font-display text-xl font-semibold">{item.degree}</h3><p className="mt-1">{item.institution}</p></div>
                </div>
                <p className="leading-7 text-muted-foreground">{item.summary}</p>
                <Accordion>
                  <AccordionItem value={item.id}>
                    <AccordionTrigger>{copy.courseworkLabel}</AccordionTrigger>
                    <AccordionContent>
                      <ul className="flex flex-col gap-2 pt-2">
                        {item.coursework.map((course) => (
                          <li key={course} className="leading-7">
                            {course}
                          </li>
                        ))}
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <Separator />

      <section className="container flex flex-col gap-10 py-16 lg:py-20">
        <h2 className="font-display text-3xl font-semibold tracking-tight">
          {copy.certificationsTitle}
        </h2>
        <div className="flex flex-col gap-10">
          {certificationGroups.map(([category, items]) => (
            <div key={category} className="flex flex-col gap-4">
              <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
                {category}
              </h3>
              <ul className="flex flex-col gap-4">
                {items.map((certification) => {
                  const logo =
                    certification.logo ??
                    certificationLogos[
                      certification.issuer as keyof typeof certificationLogos
                    ]

                  return (
                  <li key={certification.id} className="flex gap-4 border-l border-border pl-4">
                    {logo ? (
                      <span className="grid size-11 shrink-0 place-items-center rounded-lg border border-border bg-white p-1.5">
                        <Image
                          src={logo.src}
                          alt={logo.alt}
                          width={32}
                          height={32}
                          className="max-h-7 w-auto object-contain"
                        />
                      </span>
                    ) : null}
                    <div className="flex flex-col gap-1">
                    {certification.credentialUrl ? (
                      <a
                        href={certification.credentialUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="font-medium hover:underline"
                      >
                        {certification.name}
                      </a>
                    ) : (
                      <p className="font-medium">{certification.name}</p>
                    )}
                    <p className="text-sm text-muted-foreground">
                      {certification.issuer}
                      {certification.credentialId ? ` · ${certification.credentialId}` : ""}
                    </p>
                    {certification.date && !certification.date.toLowerCase().includes("not listed") && !certification.date.toLowerCase().includes("non précisée") ? <p className="font-mono text-xs text-muted-foreground/80">{certification.date}</p> : null}
                    </div>
                  </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <Separator />

      <section className="container flex flex-col gap-8 py-16 lg:py-20">
        <h2 className="font-display text-3xl font-semibold tracking-tight">
          {copy.languagesTitle}
        </h2>
        <ul className="grid gap-4 sm:grid-cols-3">
          {languages.map((language) => (
            <li key={language.name} className="flex flex-col gap-1 border-t border-border pt-4">
              <span className="font-display text-xl font-semibold">{language.name}</span>
              <span className="font-mono text-sm text-muted-foreground">{language.level}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

function groupByCategory<T extends { category: string }>(items: T[]): Array<[string, T[]]> {
  const groups = new Map<string, T[]>()

  for (const item of items) {
    const current = groups.get(item.category) ?? []
    current.push(item)
    groups.set(item.category, current)
  }

  return Array.from(groups.entries())
}
