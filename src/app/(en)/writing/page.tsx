import type { Metadata } from "next"

import { WritingPage } from "@/components/pages/writing-page"
import { getContent } from "@/content"

const content = getContent("en")

export const metadata: Metadata = {
  title: content.pages.writing.title,
  description: content.pages.writing.introduction,
}

export default function EnglishWritingPage() {
  return <WritingPage locale="en" content={content} />
}
