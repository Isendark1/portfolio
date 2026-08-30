import { WorkPage } from "@/components/pages/work-page"
import { getContent } from "@/content"
import { pageMetadata } from "@/lib/seo"

const content = getContent("en")

export const metadata = pageMetadata(
  "en",
  "/work",
  content.pages.work.title,
  content.pages.work.introduction,
)

export default function EnglishWorkPage() {
  return <WorkPage locale="en" content={content} />
}
