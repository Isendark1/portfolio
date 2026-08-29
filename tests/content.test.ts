import { describe, expect, it } from "vitest"

import { contentByLocale, getContent } from "@/content"

describe("portfolio content", () => {
  it("keeps the approved positioning and CV-backed evidence", () => {
    expect(getContent("en").profile.role).toBe("Data & AI Lead")
    expect(getContent("fr").profile.hero).toBe(
      "Je transforme les roadmaps Data & IA en systèmes de production.",
    )
    expect(getContent("en").metrics.map(({ value }) => value)).toEqual([
      "6",
      "200K+",
      "170+",
      "300+",
    ])
  })

  it("keeps locale bundles structurally aligned", () => {
    expect(getContent("en").experience.map(({ id }) => id)).toEqual(
      getContent("fr").experience.map(({ id }) => id),
    )
    expect(getContent("en").caseStudies.map(({ id }) => id)).toEqual(
      getContent("fr").caseStudies.map(({ id }) => id),
    )
  })

  it("preserves verified supplementary content", () => {
    expect(getContent("en").testimonials).toHaveLength(2)
    expect(getContent("en").testimonials[0].source).toBe("LinkedIn")
    expect(getContent("en").education[0].coursework.length).toBeGreaterThan(0)
    expect(
      getContent("en").certifications.some(({ credentialUrl }) =>
        Boolean(credentialUrl),
      ),
    ).toBe(true)
  })

  it("references the portrait asset already published by the portfolio", () => {
    expect(getContent("en").profile.portrait).toBe("/pdp.jpg")
    expect(getContent("fr").profile.portrait).toBe("/pdp.jpg")
  })

  it("stores content as data rather than presentation markup", () => {
    expect(JSON.stringify(contentByLocale)).not.toContain("className=")
    expect(JSON.stringify(contentByLocale)).not.toContain("<span")
  })
})
