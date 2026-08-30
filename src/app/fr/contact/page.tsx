import { ContactPage } from "@/components/pages/contact-page"
import { getContent } from "@/content"
import { pageMetadata } from "@/lib/seo"

const content = getContent("fr")

export const metadata = pageMetadata(
  "fr",
  "/contact",
  content.contact.title,
  content.contact.introduction,
)

export default function FrenchContactPage() {
  return (
    <ContactPage
      locale="fr"
      content={content}
      endpoint={process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT ?? ""}
    />
  )
}
