import { AboutPage } from "@/components/pages/about-page"
import { getContent } from "@/content"
import { pageMetadata } from "@/lib/seo"

const content = getContent("fr")

export const metadata = pageMetadata(
  "fr",
  "/about",
  content.pages.about.title,
  content.pages.about.introduction,
)

export default function FrenchAboutPage() {
  return <AboutPage locale="fr" content={content} />
}
