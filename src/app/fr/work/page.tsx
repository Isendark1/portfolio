import { WorkPage } from "@/components/pages/work-page"
import { getContent } from "@/content"
import { pageMetadata } from "@/lib/seo"

const content = getContent("fr")

export const metadata = pageMetadata(
  "fr",
  "/work",
  content.pages.work.title,
  content.pages.work.introduction,
)

export default function FrenchWorkPage() {
  return <WorkPage locale="fr" content={content} />
}
