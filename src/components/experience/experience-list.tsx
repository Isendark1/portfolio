"use client"

import Link from "next/link"
import { ArrowUpRightIcon } from "lucide-react"
import Image from "next/image"

import type { Locale, PortfolioContent } from "@/content"
import { isEditorialProofImage } from "@/content/media"
import { localizePath } from "@/lib/locale"
import { EditorialImage } from "@/components/ui/editorial-image"
import { ReportDownloadLink } from "@/components/ui/report-download-link"

import { ExperienceRoleCard } from "./experience-role"

type ExperienceListProps = {
  content: PortfolioContent
  locale: Locale
  embedded?: boolean
}

export function ExperienceList({ content, locale, embedded = false }: ExperienceListProps) {
  const { experience, pages, professionalContexts } = content
  const roleLabels = {
    detailsLabel: pages.experience.detailsLabel,
    hideDetailsLabel: pages.experience.hideDetailsLabel,
    highlightsLabel: pages.experience.highlightsLabel,
  }
  const viewWorkLabel = pages.experience.viewWorkLabel

  return (
    <ol className={embedded ? "flex flex-col" : "container flex flex-col"}>
      {experience.map((organisation) => {
        const workContext = professionalContexts.find(({ id }) => id === organisation.id)
        const workCaseStudyId =
          organisation.id === "chu-metz"
            ? "chu-metz-ai-foundation"
            : organisation.id === "maif-insurance"
              ? "maif-insurance-analytics"
              : workContext?.caseStudyIds[0]
        const workHref = workCaseStudyId
          ? `${localizePath("/work", locale)}#${workCaseStudyId}`
          : undefined
        const proofImage =
          organisation.image && isEditorialProofImage(organisation.image)
            ? organisation.image
            : undefined
        const gallery =
          organisation.gallery?.filter((item) => isEditorialProofImage(item)) ?? []

        return (
          <li key={organisation.id} className="border-b border-border py-6 lg:py-8">
            <header className="mb-5 grid gap-4 lg:grid-cols-12 lg:items-start lg:gap-6">
              <div className="flex min-w-0 flex-col gap-3 border-l-2 border-accent pl-4 sm:pl-5 lg:col-span-7">
                <div className="flex min-w-0 items-center gap-3">
                  {organisation.logo ? (
                    <span className="grid size-10 shrink-0 place-items-center rounded-md border border-border bg-white p-1.5">
                      <Image
                        src={organisation.logo.src}
                        alt={organisation.logo.alt}
                        width={32}
                        height={32}
                        className="max-h-7 w-auto object-contain"
                      />
                    </span>
                  ) : null}
                  <div className="min-w-0">
                    <h2 className="font-display text-xl font-semibold tracking-tight sm:text-2xl">
                      {organisation.organisation}
                    </h2>
                    <p className="mt-0.5 text-sm text-muted-foreground">
                      {[
                        organisation.organisationDetail,
                        organisation.location,
                      ]
                        .filter(Boolean)
                        .join(" · ")}
                    </p>
                  </div>
                </div>
                {workHref ? (
                  <Link
                    href={workHref}
                    className="inline-flex w-fit items-center gap-1 font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground transition-colors hover:text-accent"
                  >
                    {viewWorkLabel}
                    <ArrowUpRightIcon className="size-3.5" aria-hidden />
                  </Link>
                ) : null}
                {organisation.report ? (
                  <ReportDownloadLink report={organisation.report} />
                ) : null}
              </div>
              {proofImage ? (
                <EditorialImage
                  image={proofImage}
                  layout="compact"
                  className="w-full lg:col-span-5"
                  priority={organisation.id === "opteamis"}
                />
              ) : null}
            </header>

            {gallery.length > 0 ? (
              <div className="mb-5 grid items-stretch gap-3 sm:grid-cols-2">
                {gallery.map((item) => (
                  <EditorialImage key={item.src} image={item} layout="pair" />
                ))}
              </div>
            ) : null}

            <div className="flex flex-col gap-6">
              {organisation.roles.map((role) => (
                <ExperienceRoleCard key={role.id} role={role} labels={roleLabels} />
              ))}
            </div>
          </li>
        )
      })}
    </ol>
  )
}
