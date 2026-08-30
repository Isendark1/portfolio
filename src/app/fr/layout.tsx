import { RootDocument } from "@/components/layout/root-document"
import { getContent } from "@/content"
import { SITE_URL } from "@/lib/seo"

import "../globals.css"

const content = getContent("fr")

export const metadata = {
  title: content.meta.title,
  description: content.meta.description,
  metadataBase: new URL(SITE_URL),
}

export default function FrenchLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument locale="fr">{children}</RootDocument>
}
