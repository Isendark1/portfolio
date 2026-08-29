import type { Locale, PortfolioContent } from "@/content"
import { ExperienceList } from "@/components/experience/experience-list"

import { PageIntro } from "./page-intro"

type ExperiencePageProps = {
  locale: Locale
  content: PortfolioContent
}

export function ExperiencePage({ content }: ExperiencePageProps) {
  const copy = content.pages.experience

  return (
    <div className="flex flex-col">
      <PageIntro
        eyebrow={copy.eyebrow}
        title={copy.title}
        introduction={copy.introduction}
      />
      <ExperienceList content={content} />
    </div>
  )
}
