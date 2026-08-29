import { englishContent } from "./en"
import { frenchContent } from "./fr"
import type { Locale, PortfolioContent } from "./types"

export type * from "./types"

export const contentByLocale = {
  en: englishContent,
  fr: frenchContent,
} satisfies Record<Locale, PortfolioContent>

export function getContent(locale: Locale): PortfolioContent {
  return contentByLocale[locale]
}
