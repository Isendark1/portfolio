import { render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it } from "vitest"

import { ExperiencePage } from "@/components/pages/experience-page"
import { WorkPage } from "@/components/pages/work-page"
import { getContent } from "@/content"

describe("work page", () => {
  it("renders curated case studies before Labs", () => {
    const content = getContent("en")
    render(<WorkPage locale="en" content={content} />)

    const titles = content.professionalContexts.flatMap(({ caseStudyIds }) =>
      caseStudyIds.map((id) => content.caseStudies.find((study) => study.id === id)?.title),
    )
    expect(titles).toHaveLength(8)
    expect(titles.every(Boolean)).toBe(true)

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

  it("labels case studies by professional context instead of sequence numbers", () => {
    const content = getContent("en")
    render(<WorkPage locale="en" content={content} />)

    expect(screen.getAllByText("Opteamis").length).toBeGreaterThanOrEqual(1)
    expect(screen.queryByText(/^01$/)).not.toBeInTheDocument()
    expect(screen.queryByText(/01 ·/)).not.toBeInTheDocument()
  })

  it("renders impact metrics and scoped highlights on case studies", async () => {
    const user = userEvent.setup()
    const content = getContent("en")
    render(<WorkPage locale="en" content={content} />)

    expect(screen.getAllByText("Timeline").length).toBeGreaterThanOrEqual(1)
    expect(screen.getAllByText("Platform / Product / AI").length).toBeGreaterThanOrEqual(1)
    expect(screen.getAllByText(/2025 ·/).length).toBeGreaterThanOrEqual(1)
    expect(screen.getAllByRole("button", { name: /read case study/i }).length).toBeGreaterThanOrEqual(
      1,
    )

    await user.click(screen.getAllByRole("button", { name: /read case study/i })[0])

    expect(screen.getAllByText("Overview").length).toBeGreaterThanOrEqual(1)
    expect(screen.getAllByText("What I built").length).toBeGreaterThanOrEqual(1)

    const cloudPlatform = document.getElementById("cloud-data-platform")
    expect(cloudPlatform).toBeTruthy()
    await user.click(
      within(cloudPlatform as HTMLElement).getByRole("button", { name: /read case study/i }),
    )

    expect(screen.getByText(/Deployed across/i)).toBeInTheDocument()
    expect(screen.getByText(/AXA · EDF · Hermès · Manpower/)).toBeInTheDocument()

    const etisStudy = document.getElementById("etis-fpga-inference")
    expect(etisStudy).toBeTruthy()
    await user.click(
      within(etisStudy as HTMLElement).getByRole("button", { name: /read case study/i }),
    )
    expect(
      screen.getByRole("link", { name: /download report \(pdf\)/i }),
    ).toHaveAttribute("href", "/reports/etis-lab-fpga-cnn-inference-report.pdf")
  })
})

describe("experience page", () => {
  it("shows both Opteamis roles and dates without interaction", () => {
    render(<ExperiencePage locale="en" content={getContent("en")} />)

    expect(screen.getAllByText("Timeline").length).toBeGreaterThanOrEqual(1)
    expect(
      screen.getAllByRole("link", { name: /2026.*Opteamis.*Data & AI Lead/i })[0],
    ).toHaveAttribute("href", "#opteamis-data-ai-lead")
    expect(screen.getAllByText("Data & AI Lead").length).toBeGreaterThanOrEqual(1)
    expect(screen.getByText("January 2026 — Present")).toBeInTheDocument()
    expect(screen.getAllByText("Data & AI Engineer").length).toBeGreaterThanOrEqual(1)
    expect(screen.getByText("March 2025 — December 2025")).toBeInTheDocument()
    expect(
      screen.getByText(/Own the Data & AI roadmap, production platform/i),
    ).toBeInTheDocument()
    expect(
      screen.queryByText(/Leading the Data & AI roadmap across six AI products/i),
    ).not.toBeInTheDocument()
  })

  it("presents CHU Metz and MAIF as separate experience entries", () => {
    render(<ExperiencePage locale="en" content={getContent("en")} />)

    expect(screen.getByRole("heading", { name: "CHU Metz" })).toBeInTheDocument()
    expect(screen.getByRole("heading", { name: "MAIF Insurance" })).toBeInTheDocument()
    expect(screen.getByAltText(/AgentStaffing platform/i)).toBeInTheDocument()
    expect(screen.getByAltText(/ZedBoard development board/i)).toBeInTheDocument()
    expect(screen.getByAltText(/LeNet-5 convolutional neural network/i)).toBeInTheDocument()
    expect(
      screen.getByRole("link", { name: /download report \(pdf\)/i }),
    ).toHaveAttribute("href", "/reports/etis-lab-fpga-cnn-inference-report.pdf")
    expect(screen.queryByText("Client engagements")).not.toBeInTheDocument()
    expect(screen.queryByText(/01 · Organisation/i)).not.toBeInTheDocument()
  })

  it("opens the lead role details on demand", async () => {
    const user = userEvent.setup()
    render(<ExperiencePage locale="en" content={getContent("en")} />)

    expect(
      screen.queryByText(/Defined and managed a six-product AI portfolio/i),
    ).not.toBeInTheDocument()

    await user.click(screen.getAllByRole("button", { name: /more details/i })[0])

    expect(
      screen.getByText(/Defined and managed a six-product AI portfolio/i),
    ).toBeInTheDocument()
  })

  it("reveals engineer achievements through a details button", async () => {
    const user = userEvent.setup()
    render(<ExperiencePage locale="en" content={getContent("en")} />)

    expect(
      screen.queryByText(/Designed Talent Search across 200,000\+ CVs/i),
    ).not.toBeInTheDocument()

    await user.click(screen.getAllByRole("button", { name: /more details/i })[1])

    expect(
      screen.getByText(/Designed Talent Search across 200,000\+ CVs/i),
    ).toBeInTheDocument()
  })
})
