import type { Locale, PortfolioContent } from "@/content"
import { buildExperienceTimelineItems } from "@/lib/timeline-items"
import { PageWithTimeline } from "@/components/layout/page-with-timeline"
import { ExperienceList } from "@/components/experience/experience-list"

import { PageIntro } from "./page-intro"

type ExperiencePageProps = {
  locale: Locale
  content: PortfolioContent
}

export function ExperiencePage({ locale, content }: ExperiencePageProps) {
  const copy = content.pages.experience
  const timelineItems = buildExperienceTimelineItems(content.experience)

  return (
    <div className="flex flex-col">
      <PageIntro
        eyebrow={copy.eyebrow}
        title={copy.title}
        introduction={copy.introduction}
        density="compact"
      />
      <PageWithTimeline
        items={timelineItems}
        timelineLabel={copy.timelineLabel}
        className="pt-0"
        contentClassName="[&_ol]:px-0"
      >
        <ExperienceList content={content} locale={locale} embedded />
      </PageWithTimeline>
    </div>
  )
}
