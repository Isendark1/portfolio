import { describe, expect, it } from "vitest"

import { contentByLocale, getCareerRoles, getContent } from "@/content"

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
    expect(getContent("en").caseStudies.map(({ id }) => id)).toEqual(
      getContent("fr").caseStudies.map(({ id }) => id),
    )
  })

  it("groups career roles without losing chronological entries", () => {
    const content = getContent("en")
    const opteamis = content.experience.find(({ id }) => id === "opteamis")
    const chuMetz = content.experience.find(({ id }) => id === "chu-metz")
    const maif = content.experience.find(({ id }) => id === "maif-insurance")

    expect(opteamis?.roles.map(({ id }) => id)).toEqual([
      "opteamis-data-ai-lead",
      "opteamis-data-ai-engineer",
    ])
    expect(chuMetz?.roles.map(({ id }) => id)).toEqual(["chu-metz-ai-engineer"])
    expect(maif?.roles.map(({ id }) => id)).toEqual(["maif-data-analytics-engineer"])
    expect(getCareerRoles(content)).toHaveLength(7)
  })

  it("keeps Work curated to high-signal engagements while retaining every Opteamis case study", () => {
    const content = getContent("en")
    const opteamis = content.professionalContexts.find(({ id }) => id === "opteamis")

    expect(opteamis?.caseStudyIds).toEqual([
      "ai-staffing-platform",
      "talent-search-matching",
      "mcp-assistant",
      "cloud-data-platform",
      "document-intelligence",
    ])
    expect(content.professionalContexts.map(({ id }) => id)).toEqual([
      "opteamis",
      "chu-metz",
      "maif-insurance",
      "etis-lab",
    ])
  })

  it("keeps the new evidence graph aligned across locales", () => {
    const shape = (locale: "en" | "fr") => {
      const content = getContent(locale)
      return {
        contexts: content.professionalContexts.map(({ id, caseStudyIds }) => ({
          id,
          caseStudyIds,
        })),
        experience: content.experience.map(({ id, roles, engagements }) => ({
          id,
          roles: roles.map(({ id: roleId }) => roleId),
          engagements: engagements.map(({ id: engagementId }) => engagementId),
        })),
      }
    }

    expect(shape("en")).toEqual(shape("fr"))
  })

  it("preserves verified supplementary content", () => {
    expect(getContent("en").testimonials).toHaveLength(3)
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
