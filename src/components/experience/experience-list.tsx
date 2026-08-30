"use client"

import type { PortfolioContent } from "@/content"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"

type ExperienceListProps = {
  content: PortfolioContent
}

export function ExperienceList({ content }: ExperienceListProps) {
  const { experience, pages } = content

  return (
    <ol className="container flex flex-col">
      {experience.map((role, index) => (
        <li
          key={role.id}
          className="grid gap-6 border-b border-border py-12 lg:grid-cols-12 lg:py-16"
        >
          <div className="flex flex-col gap-3 lg:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
              {String(index + 1).padStart(2, "0")}
            </p>
            <p className="font-mono text-sm text-muted-foreground">{role.period}</p>
            <h2 className="font-display text-2xl font-semibold tracking-tight">
              {role.title}
            </h2>
            <p className="leading-6">
              {role.company}
              {role.companyDetail ? ` · ${role.companyDetail}` : ""}
            </p>
            <p className="text-sm text-muted-foreground">{role.location}</p>
          </div>
          <div className="flex flex-col gap-6 lg:col-span-8">
            <p className="max-w-3xl text-lg leading-8">{role.description}</p>
            <div className="flex flex-wrap gap-2">
              {role.technologies.map((technology) => (
                <Badge key={technology} variant="outline">
                  {technology}
                </Badge>
              ))}
            </div>
            {role.details.length > 0 ? (
              <Accordion>
                <AccordionItem value={role.id}>
                  <AccordionTrigger>{pages.experience.detailsLabel}</AccordionTrigger>
                  <AccordionContent>
                    <div className="flex flex-col gap-6 pt-2">
                      <ul className="flex flex-col gap-3">
                        {role.achievements.map((achievement) => (
                          <li key={achievement} className="border-l border-border pl-4 leading-7">
                            {achievement}
                          </li>
                        ))}
                      </ul>
                      {role.details.map((group) => (
                        <div key={group.title} className="flex flex-col gap-3">
                          <h3 className="font-display text-lg font-semibold">{group.title}</h3>
                          <ul className="flex flex-col gap-2">
                            {group.items.map((item) => (
                              <li key={item} className="leading-7 text-muted-foreground">
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            ) : null}
          </div>
        </li>
      ))}
    </ol>
  )
}
