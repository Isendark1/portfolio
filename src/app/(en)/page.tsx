import { HomePage } from "@/components/pages/home-page"
import { getContent } from "@/content"

export default function EnglishHomePage() {
  return <HomePage locale="en" content={getContent("en")} />
}
