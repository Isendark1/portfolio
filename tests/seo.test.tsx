import { readFileSync, readdirSync, statSync } from "node:fs"
import { join } from "node:path"

import { render } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { metadata as aboutMetadata } from "@/app/(en)/about/page"
import { metadata as contactMetadata } from "@/app/(en)/contact/page"
import { metadata as homeMetadata } from "@/app/(en)/page"
import { metadata as workMetadata } from "@/app/(en)/work/page"
import sitemap from "@/app/sitemap"
import { PersonJsonLd } from "@/components/layout/person-json-ld"
import { getContent } from "@/content"
import { SITE_URL } from "@/lib/seo"

function walk(directory: string): string[] {
  return readdirSync(directory).flatMap((entry) => {
    const fullPath = join(directory, entry)
    return statSync(fullPath).isDirectory() ? walk(fullPath) : [fullPath]
  })
}

describe("SEO", () => {
  it("embeds Person JSON-LD with identity, role, profiles and languages", () => {
    const content = getContent("en")
    render(<PersonJsonLd locale="en" profile={content.profile} languages={content.languages} />)

    const script = document.querySelector('script[type="application/ld+json"]')
    expect(script).not.toBeNull()
    const data = JSON.parse(script?.textContent ?? "{}") as Record<string, unknown>

    expect(data["@type"]).toBe("Person")
    expect(data.name).toBe("Nasrallah Mohammi")
    expect(data.jobTitle).toBe("Data & AI Lead")
    expect(data.sameAs).toEqual(content.profile.links.map(({ href }) => href))
    expect(data.knowsLanguage).toEqual(["French", "English", "Arabic"])
  })

  it("lists every English and French route in the sitemap", () => {
    const urls = sitemap().map((entry) => entry.url)

    expect(urls).toEqual(
      expect.arrayContaining([
        `${SITE_URL}/`,
        `${SITE_URL}/work/`,
        `${SITE_URL}/experience/`,
        `${SITE_URL}/about/`,
        `${SITE_URL}/writing/`,
        `${SITE_URL}/contact/`,
        `${SITE_URL}/fr/`,
        `${SITE_URL}/fr/work/`,
        `${SITE_URL}/fr/experience/`,
        `${SITE_URL}/fr/about/`,
        `${SITE_URL}/fr/writing/`,
        `${SITE_URL}/fr/contact/`,
      ]),
    )
  })

  it("publishes locale alternates on route metadata", () => {
    expect(workMetadata.alternates?.languages?.fr).toBe(`${SITE_URL}/fr/work/`)
    expect(aboutMetadata.alternates?.languages?.en).toBe(`${SITE_URL}/about/`)
    expect(contactMetadata.alternates?.canonical).toBe(`${SITE_URL}/contact/`)
    expect(homeMetadata.alternates?.canonical).toBe(`${SITE_URL}/`)
  })

  it("keeps unsafe legacy patterns out of src", () => {
    const files = walk("src").filter((file) => /\.(ts|tsx|js|jsx|css)$/.test(file))

    for (const file of files) {
      const source = readFileSync(file, "utf8")
      expect(source, file).not.toMatch("dangerouslySetInnerHTML")
      expect(source, file).not.toMatch("mode: 'no-cors'")
      expect(source, file).not.toMatch("50+")
      expect(source, file).not.toMatch(/🚀|🏦|🏥|🔬/)
    }
  })
})
