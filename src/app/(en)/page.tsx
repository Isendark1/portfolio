import { HomePage } from "@/components/pages/home-page"
import { getContent } from "@/content"
import { pageMetadata } from "@/lib/seo"

const content = getContent("en")

export const metadata = pageMetadata(
  "en",
  "/",
  content.meta.title,
  content.meta.description,
)

export default function EnglishHomePage() {
  return <HomePage locale="en" content={content} />
}
