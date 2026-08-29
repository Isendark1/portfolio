import type { Metadata } from "next"

import { AboutPage } from "@/components/pages/about-page"
import { getContent } from "@/content"

const content = getContent("fr")

export const metadata: Metadata = {
  title: content.pages.about.title,
  description: content.pages.about.introduction,
}

export default function FrenchAboutPage() {
  return <AboutPage locale="fr" content={content} />
}
