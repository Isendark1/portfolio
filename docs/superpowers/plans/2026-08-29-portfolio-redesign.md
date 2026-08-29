# Bilingual Portfolio Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the current duplicated portfolio with an accessible, bilingual Editorial Data Systems website that presents Nasrallah Mohammi equally well to recruiters and freelance clients.

**Architecture:** Keep Next.js App Router and static export, but move English routes into a pathless `(en)` route group and mirror them under `/fr` so each language has a correct root layout. Store all copy in typed locale bundles, render it through shared page compositions, and keep browser-only state in small client components. Generate the approved design system first, then map it to shadcn semantic tokens and build the interface from reusable primitives.

**Tech Stack:** Next.js 14 App Router, React 18, TypeScript, Tailwind CSS 3, shadcn/ui, next-themes, Lucide, Vitest, Testing Library, Playwright, GitHub Pages static export.

**Spec:** `docs/superpowers/specs/2026-08-29-portfolio-redesign-design.md`

## Global Constraints

- English remains available at the existing root routes; French mirrors them under `/fr`.
- `CV_NASRALLAH_Anglais.pdf` and `CV_NASRALLAH_FRANCAIS.pdf` are authoritative for professional titles, dates, biography and missions.
- Existing sourced testimonials, education coursework, certification credentials, articles and project links supplement the CVs and must not be discarded merely because they are absent from the CVs.
- The approved art direction is Editorial Data Systems / Swiss Modernism 2.0.
- Use Space Grotesk for headings, DM Sans for body copy and JetBrains Mono only for labels, dates and metrics.
- Use a monochrome neutral foundation with cobalt `#2563EB` as the only strong accent.
- Support complete light and dark themes, visible focus, WCAG AA contrast and `prefers-reduced-motion`.
- Use CSS motion for simple transitions; do not add GSAP unless a later verified requirement needs coordinated sequencing.
- Use semantic tokens in components; do not scatter raw colour utilities through application markup.
- Use Lucide consistently; do not use emoji as structural icons.
- Do not store HTML in content and do not use `dangerouslySetInnerHTML`.
- Do not show metrics that are absent from the CVs or explicitly approved by Nasrallah.
- Preserve `output: 'export'`, trailing slashes and GitHub Pages base-path support.
- Run each behavioural change through a red-green-refactor cycle.

## Target File Structure

```text
design-system/
  MASTER.md                         # ui-ux-pro-max source of truth
docs/superpowers/plans/
  2026-08-29-portfolio-redesign.md
public/
  cv/nasrallah-mohammi-en.pdf
  cv/nasrallah-mohammi-fr.pdf
src/
  app/
    (en)/
      layout.tsx                    # English root document
      page.tsx
      work/page.tsx
      experience/page.tsx
      about/page.tsx
      writing/page.tsx
      contact/page.tsx
    fr/
      layout.tsx                    # French root document
      page.tsx
      work/page.tsx
      experience/page.tsx
      about/page.tsx
      writing/page.tsx
      contact/page.tsx
    globals.css
    sitemap.ts
  components/
    contact/contact-form.tsx
    experience/experience-list.tsx
    layout/root-document.tsx
    layout/site-footer.tsx
    layout/site-header.tsx
    layout/theme-toggle.tsx
    pages/about-page.tsx
    pages/contact-page.tsx
    pages/experience-page.tsx
    pages/home-page.tsx
    pages/work-page.tsx
    pages/writing-page.tsx
    sections/capability-grid.tsx
    sections/case-study-card.tsx
    sections/hero-system-map.tsx
    sections/metric-strip.tsx
    ui/*                              # shadcn source components
  content/
    en.ts
    fr.ts
    index.ts
    types.ts
  lib/
    contact.ts
    locale.ts
    utils.ts
  test/
    setup.ts
  tests/
  content.test.ts
  contact.test.ts
  locale.test.ts
  site-shell.test.tsx
  portfolio.spec.ts
vitest.config.ts
playwright.config.ts
components.json
```

The old `src/data/*.json`, duplicated page implementations and superseded card/navigation components are deleted only after their content has been migrated and the replacement routes pass tests.

---

### Task 1: Persist the design system and establish the tested UI foundation

**Files:**
- Create: `design-system/MASTER.md`
- Create: `components.json`
- Create: `src/lib/utils.ts`
- Create: `src/test/setup.ts`
- Create: `vitest.config.ts`
- Create: `playwright.config.ts`
- Modify: `package.json`
- Modify: `package-lock.json`
- Modify: `tailwind.config.ts`
- Modify: `src/app/globals.css`
- Create through shadcn CLI: `src/components/ui/button.tsx`
- Create through shadcn CLI: `src/components/ui/badge.tsx`
- Create through shadcn CLI: `src/components/ui/card.tsx`
- Create through shadcn CLI: `src/components/ui/accordion.tsx`
- Create through shadcn CLI: `src/components/ui/separator.tsx`
- Create through shadcn CLI: `src/components/ui/input.tsx`
- Create through shadcn CLI: `src/components/ui/textarea.tsx`
- Create through shadcn CLI: `src/components/ui/label.tsx`
- Create through shadcn CLI: `src/components/ui/sheet.tsx`
- Create through shadcn CLI: `src/components/ui/sonner.tsx`

**Interfaces:**
- Produces: semantic design tokens, `cn(...inputs: ClassValue[]): string`, Vitest commands, Playwright commands and shadcn primitives used by all later tasks.

- [ ] **Step 1: Generate and inspect the approved design system**

Run:

```bash
python3 /home/nmohammi/.agents/skills/ui-ux-pro-max/scripts/search.py \
  "editorial data systems portfolio executive technical premium Swiss modernism cobalt accessible" \
  --design-system --persist --variance 7 --motion 4 --density 4 \
  -p "Nasrallah Mohammi Portfolio"
```

Expected: `design-system/MASTER.md` exists. Read it completely and reconcile any automatic HUD, neon, purple/pink or Fira-only recommendation with the approved constraints in the spec before touching application styles.

- [ ] **Step 2: Add test tooling before production changes**

Run:

```bash
npm install --save-dev vitest jsdom @vitejs/plugin-react @testing-library/react @testing-library/jest-dom @testing-library/user-event @playwright/test
```

Add scripts to `package.json`:

```json
{
  "test": "vitest run",
  "test:watch": "vitest",
  "test:e2e": "playwright test",
  "typecheck": "tsc --noEmit"
}
```

Create `vitest.config.ts` with jsdom, React plugin, the `@` alias and `src/test/setup.ts`. The setup file imports `@testing-library/jest-dom/vitest`.

- [ ] **Step 3: Verify the empty test suite and current build baseline**

Run:

```bash
npm test -- --passWithNoTests
npm run typecheck
npm run build
```

Expected: commands either pass or expose pre-existing failures that must be recorded before implementation.

- [ ] **Step 4: Initialise shadcn and inspect its resolved configuration**

Run:

```bash
npx shadcn@latest init --defaults
npx shadcn@latest info --json
```

Expected project fields: Next.js App Router, TypeScript, Tailwind v3, RSC enabled and `@` import alias. Do not apply a second preset after initialisation.

- [ ] **Step 5: Fetch component documentation before adding components**

Run:

```bash
npx shadcn@latest docs button badge card accordion separator input textarea label sheet sonner
```

Open the returned official documentation URLs and confirm the APIs used by the installed version.

- [ ] **Step 6: Add the explicit shadcn registry components**

Run:

```bash
npx shadcn@latest add @shadcn/button @shadcn/badge @shadcn/card @shadcn/accordion @shadcn/separator @shadcn/input @shadcn/textarea @shadcn/label @shadcn/sheet @shadcn/sonner
```

Read every generated component. Confirm Radix/Base trigger conventions from `components.json`, group composition, icon imports and semantic colour usage.

- [ ] **Step 7: Map MASTER tokens into the existing Tailwind v3 CSS entrypoint**

Replace the global `!important` overrides and mobile forced-light rules in `src/app/globals.css` with semantic CSS variables for light and dark themes. Update `tailwind.config.ts` to use those variables plus `--font-display`, `--font-body` and `--font-mono`. Keep `container` sizing and focus-ring rules token-driven.

- [ ] **Step 8: Verify configuration**

Run:

```bash
npm test -- --passWithNoTests
npm run typecheck
npm run build
```

Expected: exit 0 with no application behaviour changed.

- [ ] **Step 9: Commit the foundation**

```bash
git add design-system components.json package.json package-lock.json tailwind.config.ts src/app/globals.css src/components/ui src/lib/utils.ts src/test/setup.ts vitest.config.ts playwright.config.ts
git commit -m "chore: establish portfolio design system"
```

---

### Task 2: Create the typed bilingual content model

**Files:**
- Create: `src/content/types.ts`
- Create: `src/content/en.ts`
- Create: `src/content/fr.ts`
- Create: `src/content/index.ts`
- Create: `tests/content.test.ts`

**Interfaces:**
- Produces: `type Locale = 'en' | 'fr'`, `type PortfolioContent`, `contentByLocale: Record<Locale, PortfolioContent>`, and `getContent(locale: Locale): PortfolioContent`.
- `PortfolioContent` contains `meta`, `navigation`, `profile`, `metrics`, `caseStudies`, `testimonials`, `experience`, `capabilities`, `education`, `certifications`, `articles`, `labs` and `contact`.

- [ ] **Step 1: Write failing schema and content-parity tests**

Create `tests/content.test.ts` with assertions that:

```ts
expect(getContent('en').profile.role).toBe('Data & AI Lead')
expect(getContent('fr').profile.hero).toBe('Je transforme les roadmaps Data & IA en systèmes de production.')
expect(getContent('en').experience.map(({ id }) => id)).toEqual(
  getContent('fr').experience.map(({ id }) => id),
)
expect(getContent('en').metrics.map(({ value }) => value)).toEqual(['6', '200K+', '170+', '300+'])
expect(getContent('en').testimonials).toHaveLength(2)
expect(getContent('en').testimonials[0].source).toBe('LinkedIn')
expect(getContent('en').education[0].coursework.length).toBeGreaterThan(0)
expect(getContent('en').certifications.some(({ credentialUrl }) => Boolean(credentialUrl))).toBe(true)
expect(JSON.stringify(contentByLocale)).not.toContain('className=')
expect(JSON.stringify(contentByLocale)).not.toContain('<span')
```

- [ ] **Step 2: Run the test and verify RED**

Run: `npm test -- tests/content.test.ts`

Expected: FAIL because `@/content` does not exist.

- [ ] **Step 3: Define exact content types**

In `src/content/types.ts`, define stable IDs and structured fields. Experience achievements are `string[]`; detailed groups are `{ title: string; items: string[] }[]`; case studies contain `context`, `challenge`, `role`, `solution`, `outcomes` and `technologies`. Testimonials contain the original quote, author, position and source. Education contains structured coursework. Certifications contain category, issuer, date, optional credential ID and optional credential URL. Do not create a generic rich-text HTML field.

- [ ] **Step 4: Transcribe and edit English content from the English CV**

Create `src/content/en.ts`. Include the two separate Opteamis roles, CHU Metz and MAIF work, Société Générale, ETIS Lab and Prefecture of Taza. Keep website summaries concise while retaining the CV-backed detailed groups. Migrate the two attributed recommendations from `src/data/freelance.json`, the detailed coursework from `src/data/education.json`, and certification credential links from the current education page.

- [ ] **Step 5: Transcribe and edit French content from the French CV**

Create `src/content/fr.ts` with the same IDs and information hierarchy. Use idiomatic French copy rather than literal string replacement. Preserve testimonial meaning and source attribution; label an original English quote as such if it is not translated.

- [ ] **Step 6: Implement locale lookup**

Create `src/content/index.ts`:

```ts
export const contentByLocale = { en: englishContent, fr: frenchContent } satisfies Record<Locale, PortfolioContent>

export function getContent(locale: Locale): PortfolioContent {
  return contentByLocale[locale]
}
```

- [ ] **Step 7: Run tests and verify GREEN**

Run:

```bash
npm test -- tests/content.test.ts
npm run typecheck
```

Expected: all content tests pass and both bundles satisfy the same TypeScript schema.

- [ ] **Step 8: Commit typed content**

```bash
git add src/content tests/content.test.ts
git commit -m "feat: add bilingual portfolio content"
```

---

### Task 3: Implement locale-safe routes and shared document layouts

**Files:**
- Create: `src/lib/locale.ts`
- Create: `tests/locale.test.ts`
- Create: `src/components/layout/root-document.tsx`
- Create: `src/app/(en)/layout.tsx`
- Create: `src/app/fr/layout.tsx`
- Move/replace: `src/app/page.tsx` -> `src/app/(en)/page.tsx`
- Create: `src/app/fr/page.tsx`
- Delete: `src/app/layout.tsx`

**Interfaces:**
- Consumes: `Locale`, `getContent(locale)` and semantic global styles.
- Produces: `localizePath(pathname: string, locale: Locale): string`, `stripLocale(pathname: string): string`, and `RootDocument({ locale, children })`.

- [ ] **Step 1: Write failing locale-path tests**

Test these exact cases in `tests/locale.test.ts`:

```ts
expect(localizePath('/', 'fr')).toBe('/fr')
expect(localizePath('/experience', 'fr')).toBe('/fr/experience')
expect(localizePath('/fr/work', 'en')).toBe('/work')
expect(stripLocale('/fr/contact')).toBe('/contact')
expect(stripLocale('/work')).toBe('/work')
```

- [ ] **Step 2: Run the test and verify RED**

Run: `npm test -- tests/locale.test.ts`

Expected: FAIL because locale helpers do not exist.

- [ ] **Step 3: Implement minimal pure locale helpers**

Implement the two functions without reading `window`, hostname or `NODE_ENV`. Normalise only leading/trailing slash behaviour needed by the declared route set.

- [ ] **Step 4: Run locale tests and verify GREEN**

Run: `npm test -- tests/locale.test.ts`

Expected: PASS.

- [ ] **Step 5: Create language-correct root documents**

`RootDocument` loads Space Grotesk, DM Sans and JetBrains Mono through `next/font/google`, emits `<html lang={locale}>`, wraps children with `ThemeProvider`, and includes the skip link, shared header, main landmark, footer and shadcn toaster. Use `defaultTheme="system"` and `enableSystem`.

- [ ] **Step 6: Establish minimal English and French route roots**

Move the English homepage route into `(en)` and create its French equivalent. At this stage each can render only the locale-specific role and hero statement through a temporary shared semantic structure; the full homepage arrives in Task 6.

- [ ] **Step 7: Verify both route roots**

Run:

```bash
npm test
npm run typecheck
npm run build
test -f out/index.html
test -f out/fr/index.html
```

Expected: all commands exit 0 and both static HTML files exist.

- [ ] **Step 8: Commit routing foundation**

```bash
git add src/app src/components/layout/root-document.tsx src/lib/locale.ts tests/locale.test.ts
git commit -m "feat: establish bilingual route foundation"
```

---

### Task 4: Build the accessible site shell

**Files:**
- Create: `src/components/layout/site-header.tsx`
- Create: `src/components/layout/site-footer.tsx`
- Create: `src/components/layout/theme-toggle.tsx`
- Create: `tests/site-shell.test.tsx`
- Modify: `src/components/layout/root-document.tsx`

**Interfaces:**
- Consumes: `Locale`, `PortfolioContent['navigation']`, `localizePath`.
- Produces: `SiteHeader({ locale, navigation })`, `SiteFooter({ locale, content })`, and `ThemeToggle()`.

- [ ] **Step 1: Write failing shell behaviour tests**

Render `SiteHeader` with a mocked pathname and assert:

```ts
expect(screen.getByRole('navigation', { name: /primary/i })).toBeInTheDocument()
expect(screen.getByRole('link', { name: 'Experience' })).toHaveAttribute('href', '/experience')
expect(screen.getByRole('link', { name: 'FR' })).toHaveAttribute('href', '/fr/experience')
expect(screen.getByRole('button', { name: /open menu/i })).toBeInTheDocument()
```

Add a user-event test that opens the mobile Sheet and finds the same navigation links inside its labelled content.

- [ ] **Step 2: Run the shell test and verify RED**

Run: `npm test -- tests/site-shell.test.tsx`

Expected: FAIL because the new shell components do not exist.

- [ ] **Step 3: Implement the desktop header and language switch**

Use semantic `<nav>`, Next `Link`, active state with `aria-current="page"`, shadcn Button variants and a compact EN/FR control. Preserve the corresponding path with `localizePath`.

- [ ] **Step 4: Implement the mobile Sheet navigation**

Use `Sheet`, `SheetTrigger`, `SheetContent`, `SheetHeader` and `SheetTitle`. The title may be visually hidden but must exist. Keep every control at least 44 px and close the sheet when a link is selected.

- [ ] **Step 5: Implement theme and footer components**

ThemeToggle uses `next-themes` and exposes an accessible label for the next state. Footer contains direct email, LinkedIn, GitHub and Medium links plus locale-appropriate copy; no duplicated contact form.

- [ ] **Step 6: Run shell tests and verify GREEN**

Run:

```bash
npm test -- tests/site-shell.test.tsx
npm run typecheck
```

Expected: PASS with no accessibility-role query failures.

- [ ] **Step 7: Commit site shell**

```bash
git add src/components/layout tests/site-shell.test.tsx
git commit -m "feat: build accessible portfolio shell"
```

---

### Task 5: Build reusable editorial sections and the signature system map

**Files:**
- Create: `src/components/sections/metric-strip.tsx`
- Create: `src/components/sections/case-study-card.tsx`
- Create: `src/components/sections/capability-grid.tsx`
- Create: `src/components/sections/hero-system-map.tsx`
- Create: `tests/sections.test.tsx`

**Interfaces:**
- Consumes: typed `Metric`, `CaseStudy` and `Capability` values.
- Produces: presentational server components with no browser state.

- [ ] **Step 1: Write failing section semantics tests**

Render each section with a single fixture and assert that metrics retain their labels, a case-study link has an accessible name, capability lists use headings in order, and the system map exposes an accessible text summary rather than relying on connecting lines alone.

- [ ] **Step 2: Run the test and verify RED**

Run: `npm test -- tests/sections.test.tsx`

Expected: FAIL because the section modules do not exist.

- [ ] **Step 3: Implement the metric and capability sections**

Use semantic lists and mono labels. Use shadcn Card composition only when a bounded surface is needed; do not turn every item into an identical floating card.

- [ ] **Step 4: Implement the case-study card**

Use `CardHeader`, `CardTitle`, `CardDescription`, `CardContent` and `CardFooter`; use `Badge` for technologies and a Button link for the detail action. Hover styling changes border/colour without translating the card.

- [ ] **Step 5: Implement the system map**

Build a CSS-grid composition with three labelled layers: Data Platform, AI Products and Business Impact. Render CV-backed products only. Decorative connector rules use `aria-hidden="true"`; the same relationships remain understandable from headings and lists.

- [ ] **Step 6: Run tests and verify GREEN**

Run:

```bash
npm test -- tests/sections.test.tsx
npm run typecheck
```

Expected: PASS.

- [ ] **Step 7: Commit editorial sections**

```bash
git add src/components/sections tests/sections.test.tsx
git commit -m "feat: add editorial portfolio sections"
```

---

### Task 6: Implement the bilingual homepage

**Files:**
- Create: `src/components/pages/home-page.tsx`
- Modify: `src/app/(en)/page.tsx`
- Modify: `src/app/fr/page.tsx`
- Create: `tests/home-page.test.tsx`

**Interfaces:**
- Consumes: `PortfolioContent`, `Locale`, shared sections and shadcn Button.
- Produces: `HomePage({ locale, content })` with one H1 and eight spec-defined sections.

- [ ] **Step 1: Write failing homepage hierarchy tests**

For both locales assert one H1, the exact hero proposition, both equal-weight CTA labels, all four evidence metrics, three selected case studies, two sourced testimonials and no unsupported `50+` metric.

- [ ] **Step 2: Run the homepage test and verify RED**

Run: `npm test -- tests/home-page.test.tsx`

Expected: FAIL because `HomePage` does not exist.

- [ ] **Step 3: Implement hero and evidence**

Compose the asymmetric thesis hero with portrait, two Buttons and `HeroSystemMap`. Use `next/image` with responsive `fill` where appropriate. Both CTA buttons remain visually equivalent.

- [ ] **Step 4: Implement remaining homepage sections**

Add Selected Impact, Testimonials, Career Snapshot, Capabilities, Writing and Final CTA in the approved order. Testimonial cards show the quote, author, role and LinkedIn source without decorative star ratings. Link to detail routes instead of embedding every experience, certificate or project.

- [ ] **Step 5: Add restrained CSS motion**

Use CSS keyframes and transition utilities scoped to hero/section entry, with a `prefers-reduced-motion: reduce` rule that removes transforms and animation. Do not install GSAP.

- [ ] **Step 6: Run homepage tests and verify GREEN**

Run:

```bash
npm test -- tests/home-page.test.tsx
npm run typecheck
npm run build
```

Expected: PASS and static output for `/` and `/fr`.

- [ ] **Step 7: Commit homepage**

```bash
git add src/components/pages/home-page.tsx src/app/'(en)'/page.tsx src/app/fr/page.tsx tests/home-page.test.tsx src/app/globals.css
git commit -m "feat: redesign bilingual homepage"
```

---

### Task 7: Implement Work and Experience

**Files:**
- Create: `src/components/pages/work-page.tsx`
- Create: `src/components/pages/experience-page.tsx`
- Create: `src/components/experience/experience-list.tsx`
- Create: `src/app/(en)/work/page.tsx`
- Create: `src/app/fr/work/page.tsx`
- Replace: `src/app/experience/page.tsx` with `src/app/(en)/experience/page.tsx`
- Create: `src/app/fr/experience/page.tsx`
- Create: `tests/work-experience.test.tsx`

**Interfaces:**
- Consumes: locale content, `CaseStudyCard`, shadcn Accordion and Badge.
- Produces: `WorkPage`, `ExperiencePage`, `ExperienceList`.

- [ ] **Step 1: Write failing Work and Experience tests**

Assert Work renders five production case studies before Labs. Assert Experience renders both Opteamis titles and dates without interaction, exposes detail triggers as buttons, and reveals additional achievements after a click.

- [ ] **Step 2: Run tests and verify RED**

Run: `npm test -- tests/work-experience.test.tsx`

Expected: FAIL because page components do not exist.

- [ ] **Step 3: Implement Work**

Use a numbered editorial sequence rather than a generic equal-card grid. Each study renders context, role, solution, outcome and technology badges. Labs is visually secondary and links only to verified GitHub URLs.

- [ ] **Step 4: Implement Experience**

Use a chronological list with visible title, company, location, date and top achievements. Put only additional detail inside shadcn Accordion items. Keep heading order sequential.

- [ ] **Step 5: Add all locale routes and metadata**

Route wrappers call `getContent('en' | 'fr')` and export localised metadata. Do not copy page composition between route files.

- [ ] **Step 6: Run tests and verify GREEN**

Run:

```bash
npm test -- tests/work-experience.test.tsx
npm run typecheck
npm run build
```

Expected: PASS with `/work`, `/experience`, `/fr/work` and `/fr/experience` in static output.

- [ ] **Step 7: Commit Work and Experience**

```bash
git add src/components/pages/work-page.tsx src/components/pages/experience-page.tsx src/components/experience src/app/'(en)'/work src/app/'(en)'/experience src/app/fr/work src/app/fr/experience tests/work-experience.test.tsx
git commit -m "feat: add work and experience stories"
```

---

### Task 8: Implement About and Writing

**Files:**
- Create: `src/components/pages/about-page.tsx`
- Create: `src/components/pages/writing-page.tsx`
- Create: `src/app/(en)/about/page.tsx`
- Create: `src/app/fr/about/page.tsx`
- Replace: `src/app/articles/page.tsx` with `src/app/(en)/writing/page.tsx`
- Create: `src/app/fr/writing/page.tsx`
- Create: `tests/about-writing.test.tsx`
- Copy: `CV_NASRALLAH_Anglais.pdf` -> `public/cv/nasrallah-mohammi-en.pdf`
- Copy: `CV_NASRALLAH_FRANCAIS.pdf` -> `public/cv/nasrallah-mohammi-fr.pdf`

**Interfaces:**
- Consumes: education, certifications, capabilities, articles and locale-specific CV paths.
- Produces: `AboutPage` and `WritingPage`.

- [ ] **Step 1: Write failing content and link tests**

Assert the English About page links to `/cv/nasrallah-mohammi-en.pdf`, the French page links to `/cv/nasrallah-mohammi-fr.pdf`, skills are grouped under capability headings, education coursework is available through accessible disclosure, certification credential links are present where known, and Writing contains external Medium links but no newsletter form.

- [ ] **Step 2: Run tests and verify RED**

Run: `npm test -- tests/about-writing.test.tsx`

Expected: FAIL because page components do not exist.

- [ ] **Step 3: Implement About**

Compose concise biography, working approach, capability-based skills, education with optional coursework disclosure, grouped certifications with verified credential links, and language proficiency. Use Separator and Badge primitives rather than custom pills and `<hr>`.

- [ ] **Step 4: Implement Writing**

Render article metadata and a clear external link. Omit subscription UI because no subscription provider exists.

- [ ] **Step 5: Publish both CV files and add route wrappers**

Copy the source PDFs without modifying them. Route wrappers export localised metadata and use shared page compositions.

- [ ] **Step 6: Run tests and verify GREEN**

Run:

```bash
npm test -- tests/about-writing.test.tsx
npm run typecheck
npm run build
test -f out/cv/nasrallah-mohammi-en.pdf
test -f out/cv/nasrallah-mohammi-fr.pdf
```

Expected: PASS and both CV assets exist in static output.

- [ ] **Step 7: Commit About and Writing**

```bash
git add src/components/pages/about-page.tsx src/components/pages/writing-page.tsx src/app/'(en)'/about src/app/'(en)'/writing src/app/fr/about src/app/fr/writing tests/about-writing.test.tsx public/cv
git commit -m "feat: add bilingual about and writing pages"
```

---

### Task 9: Implement confirmed contact submission states

**Files:**
- Create: `src/lib/contact.ts`
- Create: `src/components/contact/contact-form.tsx`
- Create: `src/components/pages/contact-page.tsx`
- Create: `src/app/(en)/contact/page.tsx`
- Create: `src/app/fr/contact/page.tsx`
- Create: `tests/contact.test.ts`
- Create: `tests/contact-form.test.tsx`

**Interfaces:**
- Produces: `type ContactIntent = 'permanent' | 'freelance'`, `submitContact(input, endpoint, fetchImpl): Promise<ContactResult>` and `ContactForm({ locale, copy, endpoint })`.
- `ContactResult` is `{ ok: true } | { ok: false; reason: 'configuration' | 'network' | 'provider' }`.

- [ ] **Step 1: Write failing submission-state tests**

Test that `submitContact` returns configuration failure for an empty endpoint, returns provider failure for a non-2xx response, returns network failure when fetch throws and returns `{ ok: true }` only for a confirmed 2xx response.

- [ ] **Step 2: Run pure contact tests and verify RED**

Run: `npm test -- tests/contact.test.ts`

Expected: FAIL because `submitContact` does not exist.

- [ ] **Step 3: Implement minimal contact transport**

POST JSON with `Accept: application/json` and `Content-Type: application/json`. Do not use `mode: 'no-cors'`. Return the declared discriminated result based on endpoint presence, thrown errors and `response.ok`.

- [ ] **Step 4: Run pure contact tests and verify GREEN**

Run: `npm test -- tests/contact.test.ts`

Expected: PASS.

- [ ] **Step 5: Write failing form interaction tests**

Assert both intent choices are available through a semantic option control, labels are associated with inputs, pending disables submission, provider failure renders a `role="alert"`, and confirmed success clears the form and renders a status message.

- [ ] **Step 6: Run form tests and verify RED**

Run: `npm test -- tests/contact-form.test.tsx`

Expected: FAIL because `ContactForm` does not exist.

- [ ] **Step 7: Implement the bilingual form**

Use shadcn Label, Input, Textarea and Button. Use native radio inputs grouped in a fieldset unless a compatible shadcn ToggleGroup is explicitly added after consulting docs. Compose loading with a Lucide Loader icon, `disabled` and text; never invent an `isLoading` Button prop.

- [ ] **Step 8: Add contact pages and direct alternatives**

Provide email and LinkedIn links beside the form. Read `NEXT_PUBLIC_FORMSPREE_ENDPOINT` at the route boundary and pass it into the client form.

- [ ] **Step 9: Run contact tests and verify GREEN**

Run:

```bash
npm test -- tests/contact.test.ts tests/contact-form.test.tsx
npm run typecheck
npm run build
```

Expected: PASS. A missing endpoint produces an actionable configuration error, never a false success.

- [ ] **Step 10: Commit contact flow**

```bash
git add src/lib/contact.ts src/components/contact src/components/pages/contact-page.tsx src/app/'(en)'/contact src/app/fr/contact tests/contact.test.ts tests/contact-form.test.tsx
git commit -m "feat: add reliable bilingual contact flow"
```

---

### Task 10: Add SEO, remove legacy duplication and run full browser verification

**Files:**
- Create: `src/app/sitemap.ts`
- Create: `src/components/layout/person-json-ld.tsx`
- Create: `tests/seo.test.tsx`
- Create: `tests/portfolio.spec.ts`
- Modify: locale route metadata files
- Delete after migration: `src/data/*.json`
- Delete after migration: `src/components/Section.tsx`
- Delete after migration: `src/components/Card.tsx`
- Delete after migration: `src/components/ArticleCard.tsx`
- Delete after migration: `src/components/NavBar.tsx`
- Delete after migration: `src/components/Footer.tsx`
- Delete after migration: `src/components/Notification.tsx`
- Delete after migration: `src/components/TestimonialCard.tsx`
- Delete after migration: `src/app/projects/page.tsx`
- Delete after migration: `src/app/education/page.tsx`
- Delete after migration: `src/app/contact/page.tsx`

**Interfaces:**
- Produces: canonical/alternate metadata, sitemap entries and `PersonJsonLd({ locale, profile })`.

- [ ] **Step 1: Write failing SEO and legacy-safety tests**

Assert JSON-LD includes Nasrallah's name, role, profile URLs and languages; sitemap includes every EN/FR route; route metadata contains locale alternates. Add a source scan assertion that no file below `src` contains `dangerouslySetInnerHTML`, `mode: 'no-cors'`, unsupported `50+` statistics or emoji headings from the legacy homepage.

- [ ] **Step 2: Run tests and verify RED**

Run: `npm test -- tests/seo.test.tsx`

Expected: FAIL because SEO components and legacy cleanup are incomplete.

- [ ] **Step 3: Implement metadata, sitemap and JSON-LD**

Use Next Metadata APIs with the production URL `https://nmohammi.github.io/portfolio`. Centralise canonical and language-alternate construction so the `/portfolio` base path is applied once.

- [ ] **Step 4: Remove superseded routes, data and components**

Delete only files whose migrated replacement is covered by passing tests. Update imports and `rg` for every deleted symbol before continuing.

- [ ] **Step 5: Run unit, type, lint and production checks**

Run:

```bash
npm test
npm run typecheck
npm run lint
npm run build
rg -n "dangerouslySetInnerHTML|mode: 'no-cors'|50\+|🚀|🏦|🏥|🔬" src
```

Expected: all commands exit 0; `rg` returns no matches.

- [ ] **Step 6: Write Playwright smoke and responsive checks**

In `tests/portfolio.spec.ts`, cover all 12 routes, one-H1-per-page, language switching, mobile menu at 375 px, desktop navigation at 1440 px, theme toggle, Experience disclosure and contact validation. Add screenshots for `/`, `/fr`, `/work` and `/experience` at 375, 768, 1024 and 1440 px for manual visual review.

- [ ] **Step 7: Run Playwright and inspect every screenshot**

Run:

```bash
npx playwright install chromium
npm run test:e2e
```

Expected: all tests pass. Inspect screenshots for clipping, duplicate headers, weak contrast, accidental horizontal scroll, awkward bilingual line breaks and generic repeated-card composition.

- [ ] **Step 8: Run final fresh verification**

Run:

```bash
npm test
npm run typecheck
npm run lint
npm run build
npm run test:e2e
git diff --check
git status --short
```

Expected: zero test failures, successful static export, no whitespace errors and only intentional files in git status.

- [ ] **Step 9: Commit final integration**

```bash
git add src tests public package.json package-lock.json playwright.config.ts
git commit -m "feat: complete bilingual portfolio redesign"
```

---

## Plan Self-Review Results

- **Spec coverage:** Every information-architecture, bilingual-content, visual-system, contact, accessibility, metadata and verification requirement maps to Tasks 1–10.
- **Scope:** The work is broad but forms one integrated deliverable; each task leaves the static site buildable and independently reviewable.
- **Type consistency:** Locale, content, contact and page interfaces are defined before consumers use them.
- **No-placeholder scan:** All behaviour steps contain exact assertions, commands or implementation constraints; no deferred requirement remains.
- **Motion decision:** CSS is sufficient for the approved restrained motion, so GSAP is intentionally excluded unless implementation evidence reveals a coordinated-animation need.
