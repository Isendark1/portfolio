import { ExperiencePage } from "@/components/pages/experience-page"
import { getContent } from "@/content"
import { pageMetadata } from "@/lib/seo"

const content = getContent("fr")

export const metadata = pageMetadata(
  "fr",
  "/experience",
  content.pages.experience.title,
  content.pages.experience.introduction,
)

export default function FrenchExperiencePage() {
  return <ExperiencePage locale="fr" content={content} />
}
