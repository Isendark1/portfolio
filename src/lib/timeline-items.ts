import type { CaseStudy, ExperienceGroup, ProfessionalContext } from "@/content/types"

export type TimelineNavItem = {
  id: string
  period: string
  organisation: string
  title: string
}

function compactPeriodFromDates(startDate: string, endDate?: string): string {
  const startYear = startDate.slice(0, 4)
  if (!endDate) return `${startYear} —`
  const endYear = endDate.slice(0, 4)
  if (startYear === endYear) return startYear
  return `${startYear}–${endYear}`
}

export function buildWorkTimelineItems(
  contexts: ProfessionalContext[],
  caseStudies: CaseStudy[],
): TimelineNavItem[] {
  const items: TimelineNavItem[] = []

  for (const context of contexts) {
    for (const studyId of context.caseStudyIds) {
      const study = caseStudies.find(({ id }) => id === studyId)
      if (!study) continue

      items.push({
        id: study.id,
        period: study.periodLabel,
        organisation: context.name,
        title: study.title,
      })
    }
  }

  return items
}

export function buildExperienceTimelineItems(experience: ExperienceGroup[]): TimelineNavItem[] {
  const items: TimelineNavItem[] = []

  for (const organisation of experience) {
    for (const role of organisation.roles) {
      items.push({
        id: role.id,
        period: compactPeriodFromDates(role.startDate, role.endDate),
        organisation: organisation.organisation,
        title: role.title,
      })
    }
  }

  return items
}
