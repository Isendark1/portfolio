import type { Metadata } from "next"

import { RootDocument } from "@/components/layout/root-document"
import { getContent } from "@/content"

import "../globals.css"

const content = getContent("fr")

export const metadata: Metadata = {
  title: content.meta.title,
  description: content.meta.description,
  metadataBase: new URL("https://nmohammi.github.io/portfolio"),
}

export default function FrenchLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument locale="fr">{children}</RootDocument>
}
