import { HomePage } from "@/components/pages/home-page"
import { getContent } from "@/content"
import { pageMetadata } from "@/lib/seo"

const content = getContent("fr")

export const metadata = pageMetadata(
  "fr",
  "/",
  content.meta.title,
  content.meta.description,
)

export default function FrenchHomePage() {
  return <HomePage locale="fr" content={content} />
}
