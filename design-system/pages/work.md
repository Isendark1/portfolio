# Selected work — UX override

Overrides `design-system/MASTER.md` for `/work` only.

## Page job

Curated proof of production work — **scannable in under 30 seconds**, deep-readable on demand.
Only high-signal engagements appear here: **Opteamis**, **Freelance**, and **ETIS Lab** (research).
Full career history lives on `/experience` (Société Générale, Taza, etc.).

## Information hierarchy (3 levels)

1. **Timeline sidebar** — sticky vertical rail (desktop) or horizontal scroll (mobile):
   period · organisation · project title. Scroll-spy highlights the active entry.
2. **Organisation strip** — period, logo, name, one summary line. Typographic band only.
3. **Case study scan → expand** — title, teaser, inline KPIs visible; narrative opens on demand.

## Density

- Target density **7/10** on scan layer; **5/10** when expanded.
- Collapsed case study ≈ **4–6 lines**. Expanded ≈ one reading unit.
- Multi-project orgs (e.g. Opteamis): org evidence uses **compact** thumbnail only.

## Components

| Element | Treatment |
| --- | --- |
| Work index | Timeline sidebar with one link per case study (date, org, title) |
| Org header | Border-left accent; no boxed card |
| Org evidence | `layout="feature"` when one project; `layout="compact"` when 2+ |
| Case study scan | Period/title left · impact summary + inline KPIs right (like Experience roles) |
| Case study detail | Accordion closed by default; opens on hash deep-link from Experience |
| Expanded body | Overview → What I built → Scope; KPI cards omitted (already inline on scan) |

## Anti-patterns (this page)

- Ten fully expanded case studies on one page
- Full-bleed product screenshot before five collapsed studies
- Repeating KPI cards in scan and expanded layers
- No way to jump between projects without endless scroll

## Accessibility

- Timeline `nav` with descriptive link text (period, organisation, title)
- `aria-current="location"` on the active timeline entry during scroll
