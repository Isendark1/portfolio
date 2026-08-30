# Portfolio Evidence and Presentation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reorganise Work and Experience around professional contexts and proof points, restore brand identity, fix cramped homepage compositions and portrait framing, and make dark mode the persistent first-visit default.

**Architecture:** Extend the typed bilingual content model with explicit Brand Mark, Professional Context, Role, Client Engagement and Proof Point relationships. Shared presentational primitives render those concepts across Home, Work, Experience and About; page compositions remain server components while the theme toggle and disclosures remain the only relevant client interactions.

**Tech Stack:** Next.js 14 App Router, React 18, TypeScript, Tailwind CSS 3, shadcn/ui Base primitives, next-themes, Lucide, Vitest, Testing Library and Playwright.

**Spec:** `docs/superpowers/specs/2026-08-30-portfolio-evidence-presentation-design.md`

## Global Constraints

- Implement directly on `main`, as explicitly requested by the user.
- Preserve all five verified Opteamis case studies and their detailed substance.
- Work is grouped evidence; Experience is the complete chronological career record.
- English and French use identical IDs and relationship structures.
- The CV PDFs in `public/cv/` remain the factual authority; CPGE and coursework remain because the user confirmed them.
- Keep the existing Editorial Data Systems / Swiss Modernism 2.0 palette and font families from `design-system/MASTER.md`.
- Use semantic colour tokens, Tailwind v3-compatible syntax and existing shadcn Base components.
- Do not use `dangerouslySetInnerHTML`, emoji icons, GSAP, unsupported metrics or generic course URLs as personal credentials.
- Logos supplement written names and must never be the only identity cue.
- Validate 375, 768, 1024 and 1440 pixel widths in dark and light modes.
- Use red-green-refactor for every behavioural change and commit each task independently.

---

### Task 1: Model professional contexts, roles and proof points

**Files:**
- Modify: `src/content/types.ts`
- Modify: `src/content/en.ts`
- Modify: `src/content/fr.ts`
- Modify: `src/content/index.ts`
- Modify: `src/components/pages/home-page.tsx`
- Modify: `src/components/experience/experience-list.tsx`
- Modify: `tests/content.test.ts`

**Interfaces:**
- Produces: `BrandMark`, `ProofPoint`, `ExperienceRole`, `CareerRole`, `ClientEngagement`, `ExperienceGroup`, `ProfessionalContext`.
- Produces: `getCareerRoles(content: PortfolioContent): CareerRole[]`.
- Changes: `PortfolioContent.experience` from a flat role array to `ExperienceGroup[]`.
- Adds: `PortfolioContent.professionalContexts: ProfessionalContext[]`.
- Adds: `CaseStudy.contextId`, `CaseStudy.proofPoints` and five cross-career case studies.

- [ ] **Step 1: Write failing structural-parity and relationship tests**

Add these assertions to `tests/content.test.ts`:

```ts
import { getCareerRoles } from "@/content"

it("groups career roles without losing chronological entries", () => {
  const content = getContent("en")
  const opteamis = content.experience.find(({ id }) => id === "opteamis")
  const freelance = content.experience.find(({ id }) => id === "freelance")

  expect(opteamis?.roles.map(({ id }) => id)).toEqual([
    "opteamis-data-ai-lead",
    "opteamis-data-ai-engineer",
  ])
  expect(freelance?.engagements.map(({ id }) => id)).toEqual([
    "chu-metz",
    "maif-insurance",
  ])
  expect(getCareerRoles(content)).toHaveLength(6)
})

it("keeps Work multi-context while retaining every Opteamis case study", () => {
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
    "freelance",
    "societe-generale",
    "etis-lab",
    "taza-prefecture",
  ])
})

it("keeps the new evidence graph aligned across locales", () => {
  const shape = (locale: "en" | "fr") => {
    const content = getContent(locale)
    return {
      contexts: content.professionalContexts.map(({ id, caseStudyIds }) => ({ id, caseStudyIds })),
      experience: content.experience.map(({ id, roles, engagements }) => ({
        id,
        roles: roles.map(({ id: roleId }) => roleId),
        engagements: engagements.map(({ id: engagementId }) => engagementId),
      })),
    }
  }

  expect(shape("en")).toEqual(shape("fr"))
})
```

- [ ] **Step 2: Run the content tests and verify the new model is absent**

Run: `npm test -- tests/content.test.ts`

Expected: FAIL because `professionalContexts`, grouped `roles` and `getCareerRoles` do not exist.

- [ ] **Step 3: Add the exact typed interfaces**

Replace the flat experience interfaces in `src/content/types.ts` with:

```ts
export type BrandMark = {
  src: string
  alt: string
  shape: "square" | "wordmark"
}

export type ProofPoint = {
  value: string
  label: string
}

export type ExperienceRole = {
  id: string
  title: string
  period: string
  startDate: string
  endDate?: string
  description: string
  summary: string
  proofPoints: ProofPoint[]
  achievements: string[]
  details: DetailGroup[]
  technologies: string[]
}

export type ClientEngagement = {
  id: string
  client: string
  location: string
  logo?: BrandMark
  summary: string
  proofPoints: ProofPoint[]
  achievements: string[]
  technologies: string[]
}

export type CareerRole = ExperienceRole & {
  organisation: string
  organisationDetail?: string
  location: string
}

export type ExperienceGroup = {
  id: string
  organisation: string
  organisationDetail?: string
  location: string
  logo?: BrandMark
  kind: "organisation" | "freelance"
  roles: ExperienceRole[]
  engagements: ClientEngagement[]
}

export type ProfessionalContext = {
  id: string
  name: string
  detail?: string
  period: string
  summary: string
  logo?: BrandMark
  caseStudyIds: string[]
  compact: boolean
}
```

Extend `CaseStudy` with `contextId: string` and `proofPoints: ProofPoint[]`. Change `PortfolioContent.experience` to `ExperienceGroup[]` and add `professionalContexts: ProfessionalContext[]`.

- [ ] **Step 4: Migrate both locale bundles to the grouped structure**

Use these group and case-study IDs in both files:

```ts
const professionalContextIds = [
  "opteamis",
  "freelance",
  "societe-generale",
  "etis-lab",
  "taza-prefecture",
] as const

const additionalCaseStudyIds = [
  "chu-metz-ai-foundation",
  "maif-insurance-analytics",
  "societe-generale-performance-data",
  "etis-fpga-inference",
  "taza-hr-analytics",
] as const
```

Populate Proof Points only from the verified evidence:

```ts
// Lead: 6 AI products, €30k/year estimated savings, 50+ KPIs.
// Engineer: 200K+ CVs / 10K opportunities, 170+ MCP tools, 300+ tables.
// CHU: GCP governance, Microsoft Fabric/Power BI Copilot, Qdrant semantic access.
// MAIF: 40+ technical indicators across 3 insurance sectors.
// SG: 7 business units, 21 service centres.
// ETIS: 97% accuracy, 43 images/s, 3× lower latency.
// Taza: approximately 300 staff, end-to-end automated refresh.
```

Use existing brand paths for Opteamis (`/opteamis.png`), freelance (`/freelance.png`), ETIS (`/etis.png`) and education marks. Reserve `/brands/societe-generale.png` and `/brands/maif.svg` for Task 2. CHU Metz and Taza use the text fallback because no authorised local mark is available.

Remove the generic Hugging Face course URLs from `credentialUrl`, restore “Model Context Protocol (MCP) for Multi-Agent AI Integration”, and represent unknown certification dates as an empty string.

- [ ] **Step 5: Add and use the flattening helper**

Add to `src/content/index.ts`:

```ts
export function getCareerRoles(content: PortfolioContent) {
  return content.experience.flatMap(({ organisation, organisationDetail, location, roles }) =>
    roles.map((role) => ({ ...role, organisation, organisationDetail, location })),
  )
}
```

Update the structural parity test that previously mapped flat experience IDs to map group IDs instead.

- [ ] **Step 6: Keep existing consumers compiling through the helper**

In `home-page.tsx`, replace `experience.slice(0, 2)` with `getCareerRoles(content).slice(0, 2)` and use `organisation`/`organisationDetail` in the career snapshot. In the current `experience-list.tsx`, map `getCareerRoles(content)` and replace `company`/`companyDetail` with `organisation`/`organisationDetail`. Task 5 subsequently replaces that transitional flat presentation with grouped components.

- [ ] **Step 7: Run focused and full type validation**

Run:

```bash
npm test -- tests/content.test.ts
npm run typecheck
```

Expected: content tests and typecheck PASS with all current page consumers compiling against `CareerRole`.

- [ ] **Step 8: Commit the content model**

```bash
git add src/content tests/content.test.ts
git commit -m "feat: model portfolio evidence by professional context"
```

---

### Task 2: Restore brand marks and repair shared Card spacing

**Files:**
- Create: `public/brands/societe-generale.png`
- Create: `public/brands/maif.svg`
- Create: `src/components/brand/brand-mark.tsx`
- Create: `src/components/brand/proof-points.tsx`
- Modify: `src/components/ui/card.tsx`
- Create: `tests/brand-primitives.test.tsx`
- Modify: `tests/sections.test.tsx`

**Interfaces:**
- Consumes: `BrandMark`, `ProofPoint` from Task 1.
- Produces: `BrandMarkView({ mark, name, size })` and `ProofPoints({ items })`.
- Repairs: Tailwind v3-compatible shared Card spacing used by homepage cards.

- [ ] **Step 1: Add failing tests for logo fallback, proof points and Card padding**

Create `tests/brand-primitives.test.tsx`:

```tsx
import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { BrandMarkView } from "@/components/brand/brand-mark"
import { ProofPoints } from "@/components/brand/proof-points"
import { Card, CardHeader } from "@/components/ui/card"

describe("brand primitives", () => {
  it("keeps the written fallback when no mark is available", () => {
    render(<BrandMarkView name="CHU Metz" size="default" />)
    expect(screen.getByText("CM")).toBeInTheDocument()
  })

  it("renders brand artwork with meaningful alternative text", () => {
    render(
      <BrandMarkView
        name="Opteamis"
        size="default"
        mark={{ src: "/opteamis.png", alt: "Opteamis logo", shape: "square" }}
      />,
    )
    expect(screen.getByRole("img", { name: "Opteamis logo" })).toBeInTheDocument()
  })

  it("keeps proof values connected to their labels", () => {
    render(<ProofPoints items={[{ value: "21", label: "service centres" }]} />)
    expect(screen.getByText("21")).toBeInTheDocument()
    expect(screen.getByText("service centres")).toBeInTheDocument()
  })

  it("uses Tailwind v3-compatible card spacing", () => {
    render(<Card><CardHeader>Content</CardHeader></Card>)
    expect(screen.getByText("Content").parentElement).toHaveClass("px-4")
  })
})
```

- [ ] **Step 2: Run the primitive tests and verify they fail**

Run: `npm test -- tests/brand-primitives.test.tsx`

Expected: FAIL because the new primitives do not exist and CardHeader does not contain `px-4`.

- [ ] **Step 3: Add authoritative brand assets**

Store the official online RGB Société Générale logo from:

```text
https://www.societegenerale.com/sites/default/files/image/2023-04/logo-societe-generale.png
```

as `public/brands/societe-generale.png`. Store the officially documented MAIF digital logo from:

```text
https://static.maif.fr/resources/img/logo-maif.svg
```

as `public/brands/maif.svg`. Do not crop, recolour or distort either asset. Do not add a CHR Metz logo because its official legal notice requires express permission for third-party display; use the accessible monogram fallback instead.

- [ ] **Step 4: Implement the brand and proof primitives**

`BrandMarkView` uses `next/image`, a neutral `bg-background` field, `object-contain`, a square field for square marks and a wider field for wordmarks. Its fallback derives at most two initials from `name`. `ProofPoints` renders a semantic list with a mono value and short muted label; it accepts an empty list without rendering a wrapper.

- [ ] **Step 5: Replace unsupported Tailwind v4 Card syntax**

In `src/components/ui/card.tsx`, replace `gap-(--card-spacing)`, `py-(--card-spacing)`, `px-(--card-spacing)` and `p-(--card-spacing)` with explicit Tailwind v3 classes:

```tsx
// Card: gap-4 py-4; size=sm resolves through cn("gap-3 py-3") if needed.
// CardHeader and CardContent: px-4; small card: px-3.
// CardFooter: p-4; small card: p-3.
```

Preserve full Card composition, ring, overflow, footer background and Base UI conventions.

- [ ] **Step 6: Run primitive and section tests**

Run:

```bash
npm test -- tests/brand-primitives.test.tsx tests/sections.test.tsx
npm run typecheck
```

Expected: PASS with the new primitives and repaired shared Card compiling without downstream changes.

- [ ] **Step 7: Commit shared presentation foundations**

```bash
git add public/brands src/components/brand src/components/ui/card.tsx tests/brand-primitives.test.tsx tests/sections.test.tsx
git commit -m "fix: restore brand identity and card spacing"
```

---

### Task 3: Make dark mode the persistent default

**Files:**
- Modify: `src/components/layout/root-document.tsx`
- Modify: `src/components/layout/theme-toggle.tsx`
- Modify: `src/content/types.ts`
- Modify: `src/content/en.ts`
- Modify: `src/content/fr.ts`
- Modify: `src/app/globals.css`
- Modify: `tests/theme-toggle.test.tsx`
- Modify: `tests/site-shell.test.tsx`

**Interfaces:**
- Changes: `NavigationContent.themeLabels` to `{ useLight: string; useDark: string }`.
- Changes: ThemeProvider to `defaultTheme="dark"` and `enableSystem={false}`.
- Produces: a two-state toggle that persists through next-themes storage.

- [ ] **Step 1: Replace the theme test with first-visit and two-state expectations**

```tsx
it("starts dark and toggles directly between dark and light", async () => {
  const user = userEvent.setup()
  render(
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      <ThemeToggle labels={getContent("en").navigation.themeLabels} />
    </ThemeProvider>,
  )

  await waitFor(() => expect(document.documentElement).toHaveClass("dark"))
  await user.click(screen.getByRole("button", { name: "Use light theme" }))
  await waitFor(() => expect(document.documentElement).not.toHaveClass("dark"))
  expect(screen.getByRole("button", { name: "Use dark theme" })).toBeInTheDocument()
})
```

- [ ] **Step 2: Run the theme tests and verify the current system state fails**

Run: `npm test -- tests/theme-toggle.test.tsx tests/site-shell.test.tsx`

Expected: FAIL because dark currently advances to system and `useSystem` remains in content.

- [ ] **Step 3: Implement two-state theme behaviour**

Remove `MonitorIcon` and the system branch. Use `resolvedTheme` with a dark fallback:

```tsx
const { resolvedTheme = "dark", setTheme } = useTheme()
const isDark = resolvedTheme === "dark"
const nextTheme = isDark ? "light" : "dark"
```

Render `SunIcon` when the next action is light and `MoonIcon` when it is dark. Set `defaultTheme="dark"`, `enableSystem={false}` and `disableTransitionOnChange` on ThemeProvider. Remove `useSystem` from both locale bundles and the type.

Set the base `html` colour scheme to dark-compatible before hydration while preserving `.dark { color-scheme: dark }` and the light variables when the class is absent.

- [ ] **Step 4: Run theme, shell, type and build checks**

```bash
npm test -- tests/theme-toggle.test.tsx tests/site-shell.test.tsx
npm run typecheck
npm run build
```

Expected: PASS; generated HTML remains hydratable without a theme mismatch.

- [ ] **Step 5: Commit the default-theme change**

```bash
git add src/components/layout src/content src/app/globals.css tests/theme-toggle.test.tsx tests/site-shell.test.tsx
git commit -m "feat: make dark mode the portfolio default"
```

---

### Task 4: Recompose the homepage portrait, impact cards and system map

**Files:**
- Modify: `src/components/pages/home-page.tsx`
- Modify: `src/components/sections/case-study-card.tsx`
- Modify: `src/components/sections/hero-system-map.tsx`
- Modify: `tests/home-page.test.tsx`
- Modify: `tests/sections.test.tsx`

**Interfaces:**
- Consumes: `getCareerRoles`, repaired Card, Proof Points and existing featured case studies.
- Produces: a square face-led portrait, one flagship plus two secondary impact cards, and a vertical system flow.

- [ ] **Step 1: Add failing structural tests for the approved composition**

Add stable data attributes to the intended API and test them before implementation:

```tsx
it("uses one flagship and two secondary impact cards", () => {
  renderHome("en")
  expect(screen.getByTestId("selected-impact-grid").children).toHaveLength(3)
  expect(screen.getByTestId("impact-ai-staffing-platform")).toHaveAttribute("data-size", "flagship")
})

it("renders the system map as an ordered vertical flow", () => {
  renderHome("en")
  expect(screen.getByTestId("system-flow")).toHaveAttribute("data-orientation", "vertical")
})

it("uses a square portrait with an upper focal point", () => {
  renderHome("en")
  const portrait = screen.getByTestId("hero-portrait")
  expect(portrait).toHaveClass("aspect-square")
  expect(screen.getByAltText(getContent("en").profile.portraitAlt)).toHaveClass("object-[50%_20%]")
})
```

- [ ] **Step 2: Run homepage and section tests to verify failure**

Run: `npm test -- tests/home-page.test.tsx tests/sections.test.tsx`

Expected: FAIL because the approved data hooks and composition are absent.

- [ ] **Step 3: Implement the portrait and career snapshot fixes**

Use one shared portrait class: `object-cover object-[50%_20%]`. Desktop uses a bounded `aspect-square w-full max-w-sm`; remove `max-h-80`. Mobile uses the same focal point. Keep the Task 1 `getCareerRoles(content).slice(0, 2)` career snapshot.

- [ ] **Step 4: Implement the asymmetric Selected impact layout**

Use `grid gap-6 lg:grid-cols-2`. The first card uses `lg:col-span-2`; the next two occupy one column each. Pass `size="flagship" | "secondary"` to CaseStudyCard, expose it as `data-size`, use `min-w-0`, `break-words`, a controlled title measure and Proof Points. Do not force equal card height.

- [ ] **Step 5: Convert HeroSystemMap into a vertical causal flow**

Render three full-width sections in order with semantic separators between them. Use a four-column metric grid only at `sm`, otherwise two columns. Every section and metric item receives `min-w-0`; labels use `break-words`. Remove the absolute horizontal connector and the nested desktop three-column layout.

- [ ] **Step 6: Run focused tests and inspect both reported regressions**

```bash
npm test -- tests/home-page.test.tsx tests/sections.test.tsx
npm run typecheck
```

Expected: PASS; the component structures no longer permit the title-edge collision or third-column metric overflow shown in the user screenshots.

- [ ] **Step 7: Commit the homepage composition**

```bash
git add src/components/pages/home-page.tsx src/components/sections tests/home-page.test.tsx tests/sections.test.tsx
git commit -m "feat: recompose homepage evidence hierarchy"
```

---

### Task 5: Redesign Experience around organisations and progression

**Files:**
- Create: `src/components/experience/experience-group.tsx`
- Create: `src/components/experience/experience-role.tsx`
- Modify: `src/components/experience/experience-list.tsx`
- Modify: `src/components/pages/experience-page.tsx`
- Modify: `tests/work-experience.test.tsx`

**Interfaces:**
- Consumes: `ExperienceGroup`, `ExperienceRole`, `BrandMarkView`, `ProofPoints`.
- Produces: one organisation header with one or more roles and optional client engagements.

- [ ] **Step 1: Replace flat-list expectations with grouping and visible-proof tests**

```tsx
it("shows one Opteamis organisation with two chronological roles", () => {
  render(<ExperiencePage locale="en" content={getContent("en")} />)
  expect(screen.getAllByRole("heading", { name: "Opteamis" })).toHaveLength(1)
  expect(screen.getByRole("heading", { name: "Data & AI Lead" })).toBeInTheDocument()
  expect(screen.getByRole("heading", { name: "Data & AI Engineer" })).toBeInTheDocument()
})

it("presents CHU Metz and MAIF as separate freelance engagements", () => {
  render(<ExperiencePage locale="en" content={getContent("en")} />)
  expect(screen.getByRole("heading", { name: "CHU Metz" })).toBeInTheDocument()
  expect(screen.getByRole("heading", { name: "MAIF Insurance" })).toBeInTheDocument()
})

it("shows CV-backed proof before detailed responsibilities", () => {
  render(<ExperiencePage locale="en" content={getContent("en")} />)
  expect(screen.getByText("€30k/year")).toBeInTheDocument()
  expect(screen.queryByText(/digital contracting platform covering generation/i)).not.toBeInTheDocument()
})
```

- [ ] **Step 2: Run the experience tests and verify the flat component fails**

Run: `npm test -- tests/work-experience.test.tsx`

Expected: FAIL because organisation grouping, engagements and visible Proof Points are absent.

- [ ] **Step 3: Implement focused organisation and role components**

`ExperienceGroup` renders the Brand Mark, organisation name, detail, location and a vertical role rail. `ExperienceRole` renders date mono, 28–32px Role title on desktop, narrative at a readable measure, Proof Points, at most four technology badges plus `+N`, and one Accordion disclosure containing achievements and named detail groups.

For `kind="freelance"`, render the Freelance Role first and then a two-column client-engagement grid at desktop. Each engagement has its own heading, summary, Proof Points and technologies; do not label either client as the employer.

- [ ] **Step 4: Keep disclosures accessible and non-repetitive**

Use the existing Base Accordion API. The trigger remains the localised `detailsLabel`; the panel contains achievements and named detail groups, not the visible description or Proof Points. Preserve heading order: page H1, organisation H2, Role/client H3, detail group H4.

- [ ] **Step 5: Run focused tests, accessibility queries and typecheck**

```bash
npm test -- tests/work-experience.test.tsx
npm run typecheck
```

Expected: PASS with one Opteamis heading, two Role headings, separate client headings and hidden details before activation.

- [ ] **Step 6: Commit Experience**

```bash
git add src/components/experience src/components/pages/experience-page.tsx tests/work-experience.test.tsx
git commit -m "feat: present career progression by organisation"
```

---

### Task 6: Rebuild Work as multi-context professional evidence

**Files:**
- Create: `src/components/work/professional-context.tsx`
- Create: `src/components/work/work-case-study.tsx`
- Modify: `src/components/pages/work-page.tsx`
- Modify: `tests/work-experience.test.tsx`

**Interfaces:**
- Consumes: `ProfessionalContext`, `CaseStudy`, `BrandMarkView`, `ProofPoints`.
- Produces: context chapters that resolve `caseStudyIds` against the shared case-study collection.

- [ ] **Step 1: Add failing Work ordering and preservation tests**

```tsx
it("groups all five Opteamis studies inside one professional context", () => {
  render(<WorkPage locale="en" content={getContent("en")} />)
  const chapter = screen.getByTestId("work-context-opteamis")
  expect(within(chapter).getAllByRole("article")).toHaveLength(5)
})

it("shows evidence from freelance, banking and research contexts", () => {
  render(<WorkPage locale="en" content={getContent("en")} />)
  expect(screen.getByTestId("work-context-freelance")).toBeInTheDocument()
  expect(screen.getByTestId("work-context-societe-generale")).toBeInTheDocument()
  expect(screen.getByTestId("work-context-etis-lab")).toBeInTheDocument()
})

it("keeps Labs after every professional context", () => {
  const content = getContent("en")
  render(<WorkPage locale="en" content={content} />)
  const body = document.body.textContent ?? ""
  expect(body.indexOf(content.pages.work.labsTitle)).toBeGreaterThan(body.indexOf("Prefecture of Taza"))
})
```

Import `within` from Testing Library.

- [ ] **Step 2: Run Work tests and verify they fail**

Run: `npm test -- tests/work-experience.test.tsx`

Expected: FAIL because Work is still a single undifferentiated case-study list.

- [ ] **Step 3: Implement ProfessionalContext composition**

Each chapter renders a 12-column editorial header with Brand Mark, name, period and summary. Resolve study IDs with a Map and throw during development/test if an ID is missing. Opteamis renders its flagship first and four supporting studies in a spacious two-column grid. Freelance renders CHU and MAIF separately. Société Générale and ETIS use full-width evidence rows. Taza uses a compact earlier-impact row.

- [ ] **Step 4: Implement readable Work case-study typography**

Use a `min-w-0` article, title scale that adapts from `text-2xl` to `text-3xl`, body measure `max-w-3xl`, semantic subsection headings, Proof Points before detailed highlights, and wrapping technologies. Preserve context, challenge, role, solution, highlights, outcomes and technology content for all five Opteamis studies.

- [ ] **Step 5: Run Work tests and full typecheck**

```bash
npm test -- tests/work-experience.test.tsx tests/content.test.ts
npm run typecheck
```

Expected: PASS; all five Opteamis studies and every cross-career context are present before Labs.

- [ ] **Step 6: Commit Work**

```bash
git add src/components/work src/components/pages/work-page.tsx tests/work-experience.test.tsx
git commit -m "feat: organise work by professional context"
```

---

### Task 7: Restore education identity and clean certification evidence

**Files:**
- Modify: `src/components/pages/about-page.tsx`
- Modify: `tests/about-writing.test.tsx`

**Interfaces:**
- Consumes: education `BrandMark`, `BrandMarkView` and verified credential metadata.
- Changes: unknown certification dates render nothing; generic Hugging Face course links render as text, not credential actions.

- [ ] **Step 1: Add failing education-logo and certification-evidence tests**

```tsx
it("renders confirmed education marks without removing coursework", () => {
  render(<AboutPage locale="en" content={getContent("en")} />)
  expect(screen.getByRole("img", { name: /ENSEIRB-MATMECA logo/i })).toBeInTheDocument()
  expect(screen.getByRole("img", { name: /Master IREF logo/i })).toBeInTheDocument()
  expect(screen.getByRole("img", { name: /Lycée Moulay Idriss/i })).toBeInTheDocument()
})

it("omits unknown dates and generic Hugging Face course actions", () => {
  render(<AboutPage locale="en" content={getContent("en")} />)
  expect(screen.queryByText("Date not listed")).not.toBeInTheDocument()
  expect(screen.queryByRole("link", { name: /End-to-End LLMs Fine-Tuning/i })).not.toBeInTheDocument()
  expect(screen.getByText(/Model Context Protocol \(MCP\)/i)).toBeInTheDocument()
})
```

- [ ] **Step 2: Run About tests and verify failure**

Run: `npm test -- tests/about-writing.test.tsx`

Expected: FAIL because education is text-only and unknown dates are rendered.

- [ ] **Step 3: Recompose education rows with wordmark-safe fields**

Use a 12-column row: Brand Mark field `lg:col-span-3`, main education content `lg:col-span-9`. Horizontal marks use the wide BrandMark variant and `object-contain`; the degree, institution and dates remain written. Preserve the existing accessible coursework Accordion.

- [ ] **Step 4: Render certification metadata conditionally**

Render the date paragraph only when `certification.date` is non-empty. Render an external anchor only when `credentialUrl` is a verified personal URL. Keep dbt and 365 Data Science personal credential actions. Keep Hugging Face certification names as plain text.

- [ ] **Step 5: Run About tests and typecheck**

```bash
npm test -- tests/about-writing.test.tsx
npm run typecheck
```

Expected: PASS with all three confirmed education entries, no rendered unknown-date labels and only verified credential actions.

- [ ] **Step 6: Commit About refinements**

```bash
git add src/components/pages/about-page.tsx tests/about-writing.test.tsx
git commit -m "feat: restore education and certification identity"
```

---

### Task 8: Add responsive and theme regression coverage

**Files:**
- Modify: `tests/portfolio.spec.ts`
- Generate temporarily: `tests/screenshots/*`

**Interfaces:**
- Verifies: approved hierarchy, containment, portrait framing, dark default, persisted light mode and keyboard disclosures.

- [ ] **Step 1: Add Playwright assertions for the reported overflow cases**

Add a helper:

```ts
async function expectContained(page: Page, selector: string) {
  const contained = await page.locator(selector).evaluateAll((elements) =>
    elements.every((element) => element.scrollWidth <= element.clientWidth + 1),
  )
  expect(contained).toBe(true)
}
```

Assert containment for `[data-testid="selected-impact-grid"] article`, `[data-testid="system-flow"]`, and all proof-point lists at 375, 768, 1024 and 1440 widths.

- [ ] **Step 2: Add dark-default and persistence coverage**

```ts
test("starts dark and persists an explicit light choice", async ({ page }) => {
  await page.goto("/")
  await expect(page.locator("html")).toHaveClass(/dark/)
  await page.getByRole("button", { name: /use light theme/i }).first().click()
  await expect(page.locator("html")).not.toHaveClass(/dark/)
  await page.reload()
  await expect(page.locator("html")).not.toHaveClass(/dark/)
})
```

- [ ] **Step 3: Add hierarchy and keyboard coverage**

Verify one Opteamis organisation heading with two Role headings, separate CHU and MAIF headings, five articles within the Opteamis Work context, and Enter/Space operation of the first experience disclosure.

- [ ] **Step 4: Run the E2E suite and inspect generated screenshots**

Run:

```bash
npm run test:e2e -- --reporter=line
```

Expected: all tests PASS. Inspect at minimum Home, Work, Experience and About at 375 and 1440 in dark mode, plus Home and Experience at 1440 after switching to light. Confirm no edge collision, horizontal overflow, clipped face or distorted logo.

- [ ] **Step 5: Run the complete verification gate**

Run sequentially:

```bash
npm test -- --run
npm run lint
npm run typecheck
npm run build
npm run test:e2e -- --reporter=line
git diff --check
```

Expected: zero failures, zero lint errors, zero type errors, successful 16-page static build, all Playwright tests passing and no whitespace errors.

- [ ] **Step 6: Commit regression coverage and final integration**

Do not commit generated screenshots or `test-results`. Commit only source and test changes:

```bash
git add tests/portfolio.spec.ts
git commit -m "test: cover portfolio evidence presentation"
```

---

### Task 9: Final content and repository audit

**Files:**
- Review: `src/content/en.ts`
- Review: `src/content/fr.ts`
- Review: `src/components/**/*`
- Review: `public/**/*`
- Review: `tests/**/*`

**Interfaces:**
- Verifies the complete spec and leaves no accidental generated or unrelated files in the commit set.

- [ ] **Step 1: Scan prohibited and stale patterns**

Run:

```bash
rg -n "dangerouslySetInnerHTML|mode: ['\"]no-cors['\"]|Date not listed|Date non précisée|useSystem|defaultTheme=\"system\"|px-\(--card-spacing\)|space-[xy]-|🚀|🏦|🏥|🔬" src tests || true
```

Expected: no application matches. Test fixture strings are acceptable only when they assert absence.

- [ ] **Step 2: Verify evidence counts and relationships from the built content**

Run the full content and page suites:

```bash
npm test -- tests/content.test.ts tests/home-page.test.tsx tests/work-experience.test.tsx tests/about-writing.test.tsx
```

Expected: PASS with five Opteamis studies, five professional contexts, six chronological Roles, two freelance Client Engagements and locale parity.

- [ ] **Step 3: Inspect final git state**

Run:

```bash
git status --short --untracked-files=all
git log --oneline -12
git diff --check
```

Expected: the two pre-existing root CV PDFs and regenerated test artefacts are the only untracked paths; no implementation file remains unstaged or uncommitted.

- [ ] **Step 4: Record completion**

Report the commit series and exact verification results. Deployment remains outside this plan.
