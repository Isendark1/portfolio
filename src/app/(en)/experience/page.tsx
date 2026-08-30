import { ExperiencePage } from "@/components/pages/experience-page"
import { getContent } from "@/content"
import { pageMetadata } from "@/lib/seo"

const content = getContent("en")

export const metadata = pageMetadata(
  "en",
  "/experience",
  content.pages.experience.title,
  content.pages.experience.introduction,
)

export default function EnglishExperiencePage() {
  return <ExperiencePage locale="en" content={content} />
}
