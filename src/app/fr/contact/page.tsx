import type { Metadata } from "next"

import { ContactPage } from "@/components/pages/contact-page"
import { getContent } from "@/content"

const content = getContent("fr")

export const metadata: Metadata = {
  title: content.contact.title,
  description: content.contact.introduction,
}

export default function FrenchContactPage() {
  return (
    <ContactPage
      locale="fr"
      content={content}
      endpoint={process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT ?? ""}
    />
  )
}
