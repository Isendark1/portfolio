import type { Metadata } from "next"

import { RootDocument } from "@/components/layout/root-document"
import { getContent } from "@/content"

import "../globals.css"

const content = getContent("en")

export const metadata: Metadata = {
  title: content.meta.title,
  description: content.meta.description,
  metadataBase: new URL("https://nmohammi.github.io/portfolio"),
}

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument locale="en">{children}</RootDocument>
}
