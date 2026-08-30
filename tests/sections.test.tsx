import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { CapabilityGrid } from "@/components/sections/capability-grid"
import { CaseStudyCard } from "@/components/sections/case-study-card"
import { HeroSystemMap } from "@/components/sections/hero-system-map"
import { MetricStrip } from "@/components/sections/metric-strip"
import { getContent } from "@/content"

const content = getContent("en")

describe("editorial sections", () => {
  it("keeps metric values connected to their labels", () => {
    render(<MetricStrip metrics={[content.metrics[0]]} />)

    expect(screen.getByRole("list")).toBeInTheDocument()
    expect(screen.getByText("6")).toBeInTheDocument()
    expect(screen.getByText("AI products")).toBeInTheDocument()
  })

  it("gives a case-study destination an explicit accessible name", () => {
    render(
      <CaseStudyCard
        caseStudy={content.caseStudies[0]}
        href="/work#ai-staffing-platform"
        actionLabel="Read case study"
        labels={{ role: "Role", outcome: "Outcome" }}
      />,
    )

    expect(
      screen.getByRole("link", {
        name: "Read case study: AI staffing platform and product portfolio",
      }),
    ).toHaveAttribute("href", "/work#ai-staffing-platform")
  })

  it("receives editorial labels from the active locale", () => {
    render(
      <CaseStudyCard
        caseStudy={getContent("fr").caseStudies[0]}
        href="/fr/work#ai-staffing-platform"
        actionLabel="Lire l’étude de cas"
        labels={{ role: "Rôle", outcome: "Résultat" }}
      />,
    )

    expect(screen.getByText("Rôle")).toBeInTheDocument()
    expect(screen.getByText("Résultat")).toBeInTheDocument()
  })

  it("presents capabilities in the content-defined heading order", () => {
    render(<CapabilityGrid capabilities={content.capabilities} />)

    expect(screen.queryByText("01")).not.toBeInTheDocument()
    expect(screen.getAllByRole("heading", { level: 3 }).map(({ textContent }) => textContent)).toEqual([
      "AI Products",
      "Data Platforms",
      "Technical Leadership",
    ])
  })

  it("exposes the system relationship as text, not connectors alone", () => {
    const summary =
      "A reliable data platform powers AI products that create measurable business impact."

    render(
      <HeroSystemMap
        capabilities={content.capabilities}
        metrics={content.metrics}
        labels={{
          platform: "Data Platform",
          products: "AI Products",
          impact: "Business Impact",
          summary,
        }}
      />,
    )

    expect(screen.getByText(summary)).toBeInTheDocument()
    expect(screen.getByRole("heading", { name: "Data Platform" })).toBeInTheDocument()
    expect(screen.getByRole("heading", { name: "AI Products" })).toBeInTheDocument()
    expect(screen.getByRole("heading", { name: "Business Impact" })).toBeInTheDocument()
  })
})
