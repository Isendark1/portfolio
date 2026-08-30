import { expect, test, type Page } from "@playwright/test"

const routes = [
  "/",
  "/work/",
  "/experience/",
  "/about/",
  "/writing/",
  "/contact/",
  "/fr/",
  "/fr/work/",
  "/fr/experience/",
  "/fr/about/",
  "/fr/writing/",
  "/fr/contact/",
]

const screenshotRoutes = ["/", "/fr/", "/work/", "/experience/"] as const
const screenshotWidths = [375, 768, 1024, 1440] as const

async function acceptCookiesIfPresent(page: Page) {
  await page.waitForLoadState("networkidle")
}

test.describe("portfolio smoke", () => {
  for (const route of routes) {
    test(`${route} exposes a single H1`, async ({ page }) => {
      await page.goto(route)
      await acceptCookiesIfPresent(page)
      await expect(page.locator("h1")).toHaveCount(1)
    })
  }

  test("language switching preserves the current page", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto("/experience/")
    await page.getByRole("link", { name: "FR" }).first().click()
    await expect(page).toHaveURL(/\/fr\/experience\/?$/)
    await expect(page.locator("h1")).toHaveCount(1)
  })

  test("opens the mobile menu at 375px", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 })
    await page.goto("/")
    await page.getByRole("button", { name: /open menu/i }).click()
    await expect(page.getByRole("dialog", { name: /primary navigation/i })).toBeVisible()
    await expect(page.getByRole("dialog").getByRole("link", { name: "Selected work" })).toBeVisible()
  })

  test("shows desktop navigation at 1440px", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto("/")
    const desktopNav = page.getByRole("navigation", { name: /primary/i }).first()
    await expect(desktopNav.getByRole("link", { name: "Experience" })).toBeVisible()
    await expect(page.getByRole("button", { name: /open menu/i })).toBeHidden()
  })

  test("theme toggle updates the document theme", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto("/")
    const html = page.locator("html")
    const toggle = page.getByRole("button", { name: /use (light|dark|system) theme/i }).locator("visible=true")
    await toggle.click()
    if (!(await html.getAttribute("class"))?.includes("dark")) {
      await page.getByRole("button", { name: /use (light|dark|system) theme/i }).locator("visible=true").click()
    }
    await expect(html).toHaveClass(/dark/)
  })

  test("experience disclosure reveals additional detail", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto("/experience/")
    await page.getByRole("button", { name: /more details/i }).first().click()
    await expect(page.getByText(/digital contracting platform/i)).toBeVisible()
  })

  test("contact form keeps native required validation", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto("/contact/")
    await page.getByRole("button", { name: /send message/i }).click()
    const valid = await page.getByLabel("Name").evaluate((element) =>
      (element as HTMLInputElement).checkValidity(),
    )
    expect(valid).toBe(false)
  })

  for (const route of screenshotRoutes) {
    for (const width of screenshotWidths) {
      test(`screenshot ${route} at ${width}px`, async ({ page }) => {
        await page.setViewportSize({ width, height: 900 })
        await page.goto(route)
        const slug = route.replace(/\//g, "-").replace(/^-|-$/g, "") || "home"
        await page.screenshot({
          path: `tests/screenshots/${slug}-${width}.png`,
          fullPage: true,
        })
      })
    }
  }
})
