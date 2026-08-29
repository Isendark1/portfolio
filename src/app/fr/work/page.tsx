import type { Metadata } from "next"

import { WorkPage } from "@/components/pages/work-page"
import { getContent } from "@/content"

const content = getContent("fr")

export const metadata: Metadata = {
  title: content.pages.work.title,
  description: content.pages.work.introduction,
}

export default function FrenchWorkPage() {
  return <WorkPage locale="fr" content={content} />
}
