import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { HomePage } from "@/components/pages/home-page"
import { getContent, type Locale } from "@/content"

function renderHome(locale: Locale) {
  return render(<HomePage locale={locale} content={getContent(locale)} />)
}

describe("homepage hierarchy", () => {
  it.each(["en", "fr"] as const)("renders a single H1 for %s", (locale) => {
    renderHome(locale)

    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1)
  })

  it("renders the English proposition and equal-weight CTAs", () => {
    renderHome("en")

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "I turn Data & AI roadmaps into production systems.",
    )
    expect(screen.getAllByRole("link", { name: "Hire me" }).length).toBeGreaterThanOrEqual(1)
    expect(screen.getAllByRole("link", { name: "Discuss a project" }).length).toBeGreaterThanOrEqual(1)
  })

  it("renders the French proposition and equal-weight CTAs", () => {
    renderHome("fr")

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Je transforme les roadmaps Data & IA en systèmes de production.",
    )
    expect(screen.getAllByRole("link", { name: "Me recruter" }).length).toBeGreaterThanOrEqual(1)
    expect(screen.getAllByRole("link", { name: "Discuter d’un projet" }).length).toBeGreaterThanOrEqual(1)
  })

  it("shows evidence metrics and verified impact proof points", () => {
    renderHome("en")

    expect(screen.getAllByText("6").length).toBeGreaterThanOrEqual(1)
    expect(screen.getAllByText("200K+").length).toBeGreaterThanOrEqual(1)
    expect(screen.getAllByText("170+").length).toBeGreaterThanOrEqual(1)
    expect(screen.getAllByText("300+").length).toBeGreaterThanOrEqual(1)
    expect(screen.getAllByText("50+").length).toBeGreaterThanOrEqual(1)
    expect(
      screen.queryByText(/A reliable data platform powers AI products/i),
    ).not.toBeInTheDocument()
  })

  it("features three selected case studies", () => {
    const featured = getContent("en").caseStudies.filter(({ featured }) => featured)

    renderHome("en")

    expect(featured).toHaveLength(3)
    for (const study of featured) {
      expect(screen.getByRole("heading", { name: study.title })).toBeInTheDocument()
    }
  })

  it("uses a square portrait with an upper focal point", () => {
    renderHome("en")

    const portraits = screen.getAllByTestId("hero-portrait")
    expect(portraits.length).toBeGreaterThanOrEqual(1)
    for (const portrait of portraits) {
      expect(portrait).toHaveClass("aspect-square")
    }
    expect(screen.getAllByAltText(getContent("en").profile.portraitAlt)).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ className: expect.stringContaining("object-[50%_20%]") }),
      ]),
    )
  })

  it("presents three sourced testimonials without star ratings", () => {
    renderHome("en")

    expect(screen.getByText("Benjamin Adda")).toBeInTheDocument()
    expect(screen.getByText("Gilles Hubschwerlin")).toBeInTheDocument()
    expect(screen.getByText("Jerome Filippone")).toBeInTheDocument()
    expect(screen.getAllByText("LinkedIn")).toHaveLength(3)
    expect(screen.queryByText("★")).not.toBeInTheDocument()
    expect(screen.queryByLabelText(/star/i)).not.toBeInTheDocument()
  })
})
