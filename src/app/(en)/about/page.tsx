import { AboutPage } from "@/components/pages/about-page"
import { getContent } from "@/content"
import { pageMetadata } from "@/lib/seo"

const content = getContent("en")

export const metadata = pageMetadata(
  "en",
  "/about",
  content.pages.about.title,
  content.pages.about.introduction,
)

export default function EnglishAboutPage() {
  return <AboutPage locale="en" content={content} />
}
