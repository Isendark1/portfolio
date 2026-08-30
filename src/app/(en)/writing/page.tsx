import { WritingPage } from "@/components/pages/writing-page"
import { getContent } from "@/content"
import { pageMetadata } from "@/lib/seo"

const content = getContent("en")

export const metadata = pageMetadata(
  "en",
  "/writing",
  content.pages.writing.title,
  content.pages.writing.introduction,
)

export default function EnglishWritingPage() {
  return <WritingPage locale="en" content={content} />
}
