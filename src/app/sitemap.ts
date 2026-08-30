import type { MetadataRoute } from "next"

import { canonicalUrl, PAGE_PATHS } from "@/lib/seo"
import { localizePath } from "@/lib/locale"

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGE_PATHS.flatMap((pathname) => {
    const english = canonicalUrl(pathname)
    const french = canonicalUrl(localizePath(pathname, "fr"))

    return [
      {
        url: english,
        alternates: {
          languages: {
            en: english,
            fr: french,
          },
        },
      },
      {
        url: french,
        alternates: {
          languages: {
            en: english,
            fr: french,
          },
        },
      },
    ]
  })
}
