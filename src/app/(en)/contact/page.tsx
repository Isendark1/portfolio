import type { Metadata } from "next"

import { ContactPage } from "@/components/pages/contact-page"
import { getContent } from "@/content"

const content = getContent("en")

export const metadata: Metadata = {
  title: content.contact.title,
  description: content.contact.introduction,
}

export default function EnglishContactPage() {
  return (
    <ContactPage
      locale="en"
      content={content}
      endpoint={process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT ?? ""}
    />
  )
}
