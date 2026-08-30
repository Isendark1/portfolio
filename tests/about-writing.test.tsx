import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it } from "vitest"

import { AboutPage } from "@/components/pages/about-page"
import { WritingPage } from "@/components/pages/writing-page"
import { getContent } from "@/content"

describe("about page", () => {
  it("links each locale to its CV file", () => {
    const { unmount } = render(<AboutPage locale="en" content={getContent("en")} />)
    expect(
      screen.getByRole("link", { name: getContent("en").profile.cvLabel }),
    ).toHaveAttribute("href", "/cv/nasrallah-mohammi-en.pdf")
    unmount()

    render(<AboutPage locale="fr" content={getContent("fr")} />)
    expect(
      screen.getByRole("link", { name: getContent("fr").profile.cvLabel }),
    ).toHaveAttribute("href", "/cv/nasrallah-mohammi-fr.pdf")
  })

  it("groups skills under capability headings", () => {
    render(<AboutPage locale="en" content={getContent("en")} />)

    expect(screen.getAllByRole("heading", { level: 2 }).map(({ textContent }) => textContent)).toEqual(
      expect.arrayContaining(["AI Products", "Data Platforms", "Technical Leadership"]),
    )
    expect(screen.getByText("LLMs and GenAI")).toBeInTheDocument()
    expect(screen.getByText("Airbyte, dbt and Airflow")).toBeInTheDocument()
  })

  it("exposes education coursework through accessible disclosure", async () => {
    const user = userEvent.setup()
    render(<AboutPage locale="en" content={getContent("en")} />)

    expect(screen.queryByText(/applied deep learning/i)).not.toBeInTheDocument()
    await user.click(screen.getAllByRole("button", { name: /view relevant coursework/i })[0])
    expect(screen.getByText(/applied deep learning/i)).toBeInTheDocument()
  })

  it("keeps verified certification credential links", () => {
    render(<AboutPage locale="en" content={getContent("en")} />)

    expect(screen.getAllByAltText("Hugging Face logo").length).toBeGreaterThanOrEqual(1)
    expect(screen.getByAltText("dbt Labs logo")).toBeInTheDocument()
    expect(
      screen.getByRole("link", { name: /dbt fundamentals/i }),
    ).toHaveAttribute(
      "href",
      "https://credentials.getdbt.com/fda4da24-9c2b-40e9-8f4b-5070c5cfce76",
    )
  })
})

describe("writing page", () => {
  it("lists Medium articles without a newsletter form", () => {
    render(<WritingPage locale="en" content={getContent("en")} />)

    expect(
      screen.getByRole("link", { name: /read on medium/i }),
    ).toHaveAttribute(
      "href",
      "https://medium.com/@nasrmohammi/how-to-choose-the-right-vector-database-as-the-foundation-of-your-ai-stack-a99eef6924e8",
    )
    expect(screen.queryByRole("form")).not.toBeInTheDocument()
    expect(screen.queryByLabelText(/newsletter|subscribe/i)).not.toBeInTheDocument()
  })

  it("exposes the ETIS FPGA report as a PDF download", () => {
    render(<WritingPage locale="en" content={getContent("en")} />)

    expect(
      screen.getByRole("link", { name: /download report \(pdf\)/i }),
    ).toHaveAttribute("href", "/reports/etis-lab-fpga-cnn-inference-report.pdf")
  })
})
