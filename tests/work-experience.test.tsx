import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it } from "vitest"

import { ExperiencePage } from "@/components/pages/experience-page"
import { WorkPage } from "@/components/pages/work-page"
import { getContent } from "@/content"

describe("work page", () => {
  it("renders all contextual case studies before Labs", () => {
    const content = getContent("en")
    render(<WorkPage locale="en" content={content} />)

    const titles = content.caseStudies.map(({ title }) => title)
    expect(titles).toHaveLength(10)

    const body = document.body.textContent ?? ""
    let cursor = 0
    for (const title of titles) {
      const index = body.indexOf(title, cursor)
      expect(index).toBeGreaterThan(-1)
      cursor = index + title.length
    }

    const labsIndex = body.indexOf(content.pages.work.labsTitle)
    expect(labsIndex).toBeGreaterThan(cursor)
  })
})

describe("experience page", () => {
  it("shows both Opteamis roles and dates without interaction", () => {
    render(<ExperiencePage locale="en" content={getContent("en")} />)

    expect(screen.getByText("Data & AI Lead")).toBeInTheDocument()
    expect(screen.getByText("January 2026 — Present")).toBeInTheDocument()
    expect(screen.getByText("Data & AI Engineer")).toBeInTheDocument()
    expect(screen.getByText("March 2025 — December 2025")).toBeInTheDocument()
    expect(
      screen.getByText(/I lead the Data & AI roadmap at Opteamis/i),
    ).toBeInTheDocument()
    expect(
      screen.queryByText(/Defined and managed a portfolio of six AI products/i),
    ).not.toBeInTheDocument()
  })

  it("reveals additional achievements through a details button", async () => {
    const user = userEvent.setup()
    render(<ExperiencePage locale="en" content={getContent("en")} />)

    expect(
      screen.queryByText(/digital contracting platform covering generation/i),
    ).not.toBeInTheDocument()

    await user.click(screen.getAllByRole("button", { name: /more details/i })[0])

    expect(
      screen.getByText(/digital contracting platform covering generation/i),
    ).toBeInTheDocument()
  })
})
