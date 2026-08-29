import { HomePage } from "@/components/pages/home-page"
import { getContent } from "@/content"

export default function FrenchHomePage() {
  return <HomePage locale="fr" content={getContent("fr")} />
}
