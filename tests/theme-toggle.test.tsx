import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { ThemeProvider } from "next-themes"
import { describe, expect, it } from "vitest"

import { ThemeToggle } from "@/components/layout/theme-toggle"
import { getContent } from "@/content"

describe("theme toggle", () => {
  it("moves from light to dark and announces the next theme", async () => {
    const user = userEvent.setup()

    render(
      <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
        <ThemeToggle labels={getContent("en").navigation.themeLabels} />
      </ThemeProvider>,
    )

    await user.click(screen.getByRole("button", { name: "Use dark theme" }))

    await waitFor(() => {
      expect(document.documentElement).toHaveClass("dark")
      expect(
        screen.getByRole("button", { name: "Use system theme" }),
      ).toBeInTheDocument()
    })
  })
})
