import { describe, expect, it } from "vitest"

import { localizePath, stripLocale } from "@/lib/locale"

describe("locale paths", () => {
  it("adds the French prefix to English paths", () => {
    expect(localizePath("/", "fr")).toBe("/fr")
    expect(localizePath("/experience", "fr")).toBe("/fr/experience")
  })

  it("removes the French prefix for English paths", () => {
    expect(localizePath("/fr/work", "en")).toBe("/work")
    expect(stripLocale("/fr/contact")).toBe("/contact")
    expect(stripLocale("/work")).toBe("/work")
  })
})
