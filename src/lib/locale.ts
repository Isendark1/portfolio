import type { Locale } from "@/content"

function normalisePath(pathname: string): string {
  const withLeadingSlash = pathname.startsWith("/") ? pathname : `/${pathname}`

  if (withLeadingSlash === "/") {
    return withLeadingSlash
  }

  return withLeadingSlash.replace(/\/+$/, "")
}

export function stripLocale(pathname: string): string {
  const normalisedPath = normalisePath(pathname)

  if (normalisedPath === "/fr") {
    return "/"
  }

  if (normalisedPath.startsWith("/fr/")) {
    return normalisedPath.slice(3)
  }

  return normalisedPath
}

export function localizePath(pathname: string, locale: Locale): string {
  const localeFreePath = stripLocale(pathname)

  if (locale === "en") {
    return localeFreePath
  }

  return localeFreePath === "/" ? "/fr" : `/fr${localeFreePath}`
}
