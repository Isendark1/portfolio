import type { Metadata } from "next"

import type { Locale } from "@/content"
import { localizePath } from "@/lib/locale"

export const SITE_URL = "https://nmohammi.github.io/portfolio"

export const PAGE_PATHS = [
  "/",
  "/work",
  "/experience",
  "/about",
  "/writing",
  "/contact",
] as const

export function canonicalUrl(pathname: string): string {
  if (pathname === "/") {
    return `${SITE_URL}/`
  }

  return `${SITE_URL}${pathname}/`
}

export function pageMetadata(
  locale: Locale,
  pathname: string,
  title: string,
  description: string,
): Metadata {
  const englishPath = localizePath(pathname, "en")
  const frenchPath = localizePath(pathname, "fr")
  const canonical = canonicalUrl(localizePath(pathname, locale))

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        en: canonicalUrl(englishPath),
        fr: canonicalUrl(frenchPath),
        "x-default": canonicalUrl(englishPath),
      },
    },
    openGraph: {
      title,
      description,
      locale: locale === "fr" ? "fr_FR" : "en_GB",
      url: canonical,
      type: "website",
    },
  }
}
