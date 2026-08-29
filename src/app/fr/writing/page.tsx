import type { Metadata } from "next"

import { WritingPage } from "@/components/pages/writing-page"
import { getContent } from "@/content"

const content = getContent("fr")

export const metadata: Metadata = {
  title: content.pages.writing.title,
  description: content.pages.writing.introduction,
}

export default function FrenchWritingPage() {
  return <WritingPage locale="fr" content={content} />
}
