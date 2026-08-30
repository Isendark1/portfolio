import { englishContent } from "./en"
import { frenchContent } from "./fr"
import type { CareerRole, Locale, PortfolioContent } from "./types"

export type * from "./types"

export const contentByLocale = {
  en: englishContent,
  fr: frenchContent,
} satisfies Record<Locale, PortfolioContent>

export function getContent(locale: Locale): PortfolioContent {
  return contentByLocale[locale]
}

export function getCareerRoles(content: PortfolioContent): CareerRole[] {
  return content.experience.flatMap((group) =>
    group.roles.map((role) => ({
      ...role,
      organisation: group.organisation,
      organisationDetail: group.organisationDetail,
      location: group.location,
      organisationImage: group.image,
    })),
  )
}
