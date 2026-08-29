import type { Metadata } from "next"

import { ExperiencePage } from "@/components/pages/experience-page"
import { getContent } from "@/content"

const content = getContent("fr")

export const metadata: Metadata = {
  title: content.pages.experience.title,
  description: content.pages.experience.introduction,
}

export default function FrenchExperiencePage() {
  return <ExperiencePage locale="fr" content={content} />
}
