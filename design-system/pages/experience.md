# Experience page — UX override

Overrides `design-system/MASTER.md` for `/experience` only.

## Page job

Career scan in under 15 seconds per organisation. The user should grasp
**who → when → what → proof** without scrolling a full viewport per role.

Selected work (`/work`) owns case-study depth. Experience may show a **compact**
org thumbnail when a product or research visual exists; avoid full-bleed heroes.

## Information hierarchy (3 levels only)

1. **Organisation strip** — logo, name, context line, location. One horizontal band.
2. **Role scan** — period, title, one-line summary, inline metrics, compact stack.
3. **Details (progressive disclosure)** — full description, complete stack, outcomes,
   responsibility groups. Closed by default.

## Density

- Target density **7/10** (standard): tighter than marketing intro, looser than a dashboard.
- Vertical rhythm tiers: `16px` within role, `24px` between roles, `32px` between orgs.
- Body measure: `max-w-prose` (~65ch) inside details only; scan layer stays single-line where possible.

## Components

| Element | Treatment |
| --- | --- |
| Timeline sidebar | Sticky left rail; one node per role (period, org, title) |
| KPIs (scan) | Inline typographic strip (`6 · €30k · 50+`), not cards |
| KPIs (work) | Cards remain on `/work` Impact sections |
| Product screenshots | Compact thumbnail in org band (`layout="compact"`), not full-bleed hero |
| Labels | Mono uppercase for section labels only; max 3 label types visible when collapsed |
| Accordion | Full-width trigger bar; content inset with `max-w-4xl` |

## Anti-patterns (this page)

- Stacking summary + description + KPI cards + open accordion in the first viewport
- Hero product images in the org header
- More than two columns of text above the fold

## Accessibility

- Sequential headings: `h1` page → `h2` org → `h3` role → `h4` detail sections
- Accordion trigger min height 44px; entire bar clickable
- `prefers-reduced-motion`: accordion opens without animation dependency
