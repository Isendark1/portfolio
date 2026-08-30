import { ContactPage } from "@/components/pages/contact-page"
import { getContent } from "@/content"
import { pageMetadata } from "@/lib/seo"

const content = getContent("en")

export const metadata = pageMetadata(
  "en",
  "/contact",
  content.contact.title,
  content.contact.introduction,
)

export default function EnglishContactPage() {
  return (
    <ContactPage
      locale="en"
      content={content}
      endpoint={process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT ?? ""}
    />
  )
}
