import { WritingPage } from "@/components/pages/writing-page"
import { getContent } from "@/content"
import { pageMetadata } from "@/lib/seo"

const content = getContent("fr")

export const metadata = pageMetadata(
  "fr",
  "/writing",
  content.pages.writing.title,
  content.pages.writing.introduction,
)

export default function FrenchWritingPage() {
  return <WritingPage locale="fr" content={content} />
}
