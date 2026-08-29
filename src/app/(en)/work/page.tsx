import type { Metadata } from "next"

import { WorkPage } from "@/components/pages/work-page"
import { getContent } from "@/content"

const content = getContent("en")

export const metadata: Metadata = {
  title: content.pages.work.title,
  description: content.pages.work.introduction,
}

export default function EnglishWorkPage() {
  return <WorkPage locale="en" content={content} />
}
