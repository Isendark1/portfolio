import { render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { beforeEach, describe, expect, it, vi } from "vitest"

import { SiteHeader } from "@/components/layout/site-header"
import { getContent } from "@/content"

const navigationState = vi.hoisted(() => ({ pathname: "/experience" }))

vi.mock("next/navigation", () => ({
  usePathname: () => navigationState.pathname,
}))

describe("site shell", () => {
  beforeEach(() => {
    navigationState.pathname = "/experience"
  })

  it("renders locale-safe desktop navigation", () => {
    render(
      <SiteHeader locale="en" navigation={getContent("en").navigation} />,
    )

    expect(
      screen.getByRole("navigation", { name: /primary/i }),
    ).toBeInTheDocument()
    expect(screen.getByRole("link", { name: "Experience" })).toHaveAttribute(
      "href",
      "/experience",
    )
    expect(screen.getByRole("link", { name: "Experience" })).toHaveAttribute(
      "aria-current",
      "page",
    )
    expect(screen.getByRole("link", { name: "FR" })).toHaveAttribute(
      "href",
      "/fr/experience",
    )
    expect(
      screen.getByRole("button", { name: /open menu/i }),
    ).toBeInTheDocument()
  })

  it("opens a labelled mobile menu with the same destinations", async () => {
    const user = userEvent.setup()

    render(
      <SiteHeader locale="en" navigation={getContent("en").navigation} />,
    )
    await user.click(screen.getByRole("button", { name: /open menu/i }))

    const menu = screen.getByRole("dialog", { name: /primary navigation/i })

    expect(within(menu).getByRole("link", { name: "Experience" })).toHaveAttribute(
      "href",
      "/experience",
    )
    expect(within(menu).getByRole("link", { name: "FR" })).toHaveAttribute(
      "href",
      "/fr/experience",
    )
  })
})
