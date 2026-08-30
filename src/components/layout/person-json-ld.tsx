import type { Language, Locale, Profile } from "@/content"
import { canonicalUrl } from "@/lib/seo"
import { localizePath } from "@/lib/locale"

type PersonJsonLdProps = {
  locale: Locale
  profile: Profile
  languages: Language[]
}

export function buildPersonJsonLd({ locale, profile, languages }: PersonJsonLdProps) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    url: canonicalUrl(localizePath("/", locale)),
    email: `mailto:${profile.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Paris",
      addressCountry: "FR",
    },
    sameAs: profile.links.map(({ href }) => href),
    knowsLanguage: languages.map(({ name }) => name),
  }
}

export function PersonJsonLd(props: PersonJsonLdProps) {
  return (
    <script type="application/ld+json" suppressHydrationWarning>
      {JSON.stringify(buildPersonJsonLd(props))}
    </script>
  )
}
