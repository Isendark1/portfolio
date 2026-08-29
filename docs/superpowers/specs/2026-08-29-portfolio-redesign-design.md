# Portfolio UI/UX Redesign — Design Specification

## Purpose

Redesign Nasrallah Mohammi's portfolio into a bilingual, high-trust professional website that serves two audiences equally:

- recruiters and hiring managers considering Nasrallah for permanent Data & AI leadership roles;
- organisations and decision-makers considering Nasrallah for freelance Data & AI engagements.

The site must present Nasrallah as a hands-on Data & AI Lead who can define a roadmap, build production systems and connect technical delivery to measurable business outcomes.

## Sources of truth

Professional titles, dates, biography and mission descriptions must be derived from the two CVs in the repository:

- `CV_NASRALLAH_Anglais.pdf` is the source of truth for English titles and copy;
- `CV_NASRALLAH_FRANCAIS.pdf` is the source of truth for French titles and copy.

The existing portfolio is a complementary source for material that a concise CV does not normally contain: client and manager testimonials, detailed education coursework, certification credentials and links, article metadata, project links and approved media. Public LinkedIn, certification providers, GitHub, Medium and Malt may corroborate or enrich that supplementary material.

When sources disagree about a role, date or professional mission, the CVs take precedence. Supplementary content must retain its source and must be omitted when it cannot be reasonably verified. Metrics may be shown when they appear in a CV, in an approved testimonial or project record, or are explicitly approved by Nasrallah.

## Success criteria

The redesign succeeds when a first-time visitor can understand within the opening viewport:

1. Nasrallah's current role and positioning;
2. the type and scale of systems he builds;
3. how to contact him for either a permanent role or a freelance project.

The finished site must also:

- remove duplicate page and section headings;
- stop repeating entire sections between the homepage and detail pages;
- prioritise production work over academic demonstrations;
- support English and French without duplicating component code;
- remain statically exportable to GitHub Pages;
- work with keyboard navigation, reduced motion, light mode and dark mode;
- meet WCAG AA text-contrast requirements;
- remain usable from 375 px through large desktop screens.

## Positioning and voice

### Primary title

- English: `Data & AI Lead`
- French: `Data & AI Lead`

### Hero proposition

- English: `I turn Data & AI roadmaps into production systems.`
- French: `Je transforme les roadmaps Data & IA en systèmes de production.`

The supporting introduction will adapt the corresponding CV summary into concise web copy. It will communicate three ideas: roadmap ownership, hands-on production delivery and measurable business impact. It must state availability for both permanent opportunities and freelance assignments without privileging either path.

The voice should be direct, precise and evidence-led. Avoid inflated claims, generic passion statements, long autobiographical introductions and unexplained technical jargon.

## Information architecture

### Global navigation

- Home
- Work
- Experience
- About
- Writing
- Contact
- EN/FR language selector
- light/dark/system theme control

English is the default language on the existing root routes. French equivalents live under `/fr`. Switching language preserves the visitor's current page whenever the equivalent route exists. The explicit choice is persisted locally; it does not force an automatic redirect on the first visit.

### Homepage

The homepage is a focused introduction, not a duplicate of every internal page.

1. **Hero** — role, proposition, concise introduction, portrait and two equal-weight conversion paths: `Hire me` and `Discuss a project`.
2. **Evidence strip** — only CV-backed metrics: 6 AI products, 200,000+ CVs, 170+ MCP tools and 300+ industrialised tables.
3. **Selected impact** — three featured case studies: AI staffing platform, Talent Search and matching, and MCP assistant.
4. **Testimonials** — two sourced recommendations already present in the portfolio, presented with author, role and source.
5. **Career snapshot** — progression from Data & AI Engineer to Data & AI Lead, with a link to the complete experience page.
6. **Capabilities** — AI Products, Data Platforms and Technical Leadership.
7. **Writing** — selected Medium articles.
8. **Final conversion section** — two clearly labelled contact paths for permanent roles and freelance projects.

### Work

Work presents professional outcomes as case studies rather than a generic project grid. Each case study follows the same structure:

- context;
- problem;
- Nasrallah's role;
- system or product designed;
- implementation highlights;
- measurable result;
- technologies.

The first case studies will be built from CV-backed work:

1. AI platform and six-product portfolio at Opteamis;
2. semantic Talent Search and profile-to-assignment matching;
3. FastMCP assistant with more than 170 tools;
4. cloud data platform and dbt/Airbyte pipelines;
5. LLM CV Parser and OCR/document extraction.

Older public GitHub projects remain available in a secondary `Labs` section. They must not compete visually with production case studies.

### Experience

Experience uses a chronological timeline. Opteamis is represented as two distinct roles:

- Data & AI Lead — January 2026 to present;
- Data & AI Engineer — March 2025 to December 2025.

The remaining entries follow the CVs: Freelance AI Engineer for Metz University Hospital and MAIF Insurance, Data Analytics Engineer at Société Générale, AI Engineer at ETIS Lab and Data Analytics Engineer at the Prefecture of Taza.

Each entry initially exposes four or five high-value achievements. Further CV-backed details are available through an accessible disclosure component. Dates, companies and role titles remain visible without expanding anything.

### About

About combines the concise professional biography, working approach, education, certifications, languages and a curated skills matrix. It replaces the current oversized certification and education pages without discarding their useful detail. Education entries may expose relevant coursework through progressive disclosure. Certification entries retain verified issuer, date, credential identifier and credential link when those details exist in the current portfolio or provider source. Skills are grouped by capability rather than shown as an undifferentiated cloud of tools.

The English page links to the English CV; the French page links to the French CV.

### Writing

Writing presents available Medium articles with topic, description, publication date and external link. Newsletter or subscription UI must not appear unless a real subscription service is configured.

### Contact

Contact offers two intent paths:

- permanent role;
- freelance project.

Both lead into the same concise form with an intent field already selected. Email and LinkedIn remain available as direct alternatives. A success state is displayed only when the provider confirms submission. Failure states provide a clear retry path and direct email fallback.

## Visual system

### Art direction

The chosen direction is **Editorial Data Systems**, implemented through a Swiss Modernism 2.0 design language: rational grid, asymmetric composition, precise typography, restrained colour and visible information structure.

The design should feel like the portfolio of someone who builds reliable systems, not a simulated AI dashboard. Avoid neon HUD effects, terminal clichés, gratuitous glassmorphism, excessive gradients, heavy shadows and decorative charts without real data.

### Design-system generation

Before application code is changed, run `ui-ux-pro-max` with `--design-system --persist` for the approved direction. The generated `design-system/MASTER.md` becomes the token source of truth. It must reflect these approved constraints even if an automatic recommendation conflicts with them:

- Swiss Modernism 2.0;
- balanced/modern variance around 7/10;
- restrained motion around 4/10;
- spacious-to-standard density around 4/10;
- monochrome neutral foundation with cobalt accent;
- complete light and dark themes;
- accessible contrast.

`frontend-design` owns composition within the generated system. `shadcn` owns component implementation. GSAP skills are used only if coordinated motion cannot be implemented cleanly with CSS.

### Colour direction

Approved light-theme anchors:

- background: `#FAFAFA`;
- foreground: `#09090B`;
- primary dark surface: `#18181B`;
- accent and CTA: `#2563EB`;
- border: `#E4E4E7`;
- muted surface: `#E8ECF0`.

Dark-theme values will be generated as semantic counterparts with a blue-black background, elevated neutral surfaces and preserved contrast. Colour values must be mapped to semantic tokens rather than embedded throughout components.

### Typography

- Space Grotesk for display and section headings;
- DM Sans for body and interface copy;
- JetBrains Mono for dates, metrics, technical labels and small annotations only.

Body text must retain a readable measure. Long paragraphs are left-aligned and never justified.

### Composition

Desktop layouts use a 12-column grid. Mobile layouts collapse to a single readable flow, with two-column evidence metrics where space permits. Cards use restrained radii, visible borders and little or no shadow.

The signature hero is split asymmetrically:

- left: proposition, introduction and dual CTA;
- right: a modular system map connecting AI Products, Data Platform and Business Impact.

The system map represents real CV-backed capabilities and products. It is not an invented analytics dashboard.

## Interaction and motion

Motion is limited to communicating hierarchy and state:

- progressive hero and evidence entrance;
- subtle scroll reveal for groups of cards;
- clear hover and focus feedback;
- disclosure and navigation transitions;
- durations generally between 180 and 350 ms;
- no bouncy overshoot, parallax overload or layout-shifting hover effects.

All content remains immediately available when `prefers-reduced-motion` is enabled. The theme and locale choices are persisted. Interactive controls have at least a 44 by 44 px target and visible keyboard focus.

## Responsive behaviour

The site must be checked at 375, 768, 1024 and 1440 px.

- Navigation never covers page content.
- The hero stacks vertically on narrow screens.
- Evidence metrics remain scannable.
- Case-study content has a comfortable reading width.
- No horizontal scrolling is introduced by diagrams, badges or code-like labels.
- Fixed controls account for mobile viewport edges.
- Heading sizes and line breaks remain coherent in both languages.

## Technical architecture

The project remains a Next.js App Router application with static export for GitHub Pages.

### Content model

Localised TypeScript content modules hold profile, navigation, experience, case studies, skills, education, certifications, writing and contact copy. English and French implement the same typed schema. Components receive content as data and contain no language-specific branches beyond locale-aware routing.

Raw HTML is not stored in content. `dangerouslySetInnerHTML` is removed. Rich descriptions use structured arrays and typed sections.

### Route model

Existing English root routes remain stable. French routes mirror them under `/fr`. Shared page compositions receive the selected locale and content bundle. Static generation must enumerate every supported route; middleware-dependent localisation is excluded because the deployment target is a static GitHub Pages export.

### Rendering boundaries

Pages and static content remain server components where possible. Client components are limited to functionality that needs browser state or events: navigation drawer, locale control, theme control, disclosures when necessary and contact submission.

### Components

Initialise shadcn only after inspecting the current project and choosing a compatible preset and primitive base. Map design-system colours to semantic Tailwind variables. Prefer reusable primitives for Button, Badge, Card, Accordion, Separator, form fields and notifications.

Icons must come from the project's configured icon library. The existing Lucide dependency may remain if selected by project configuration. Emoji must not serve as structural icons.

### Metadata and discoverability

Each route has localised title and description metadata. Add canonical and alternate-language links, an accurate sitemap and JSON-LD `Person` data. GitHub Pages base-path handling must be centralised rather than repeated in page components.

## Error handling

- Missing optional content hides the relevant block without leaving empty wrappers.
- Testimonials retain their source attribution and are never rewritten into stronger claims than the original recommendation.
- Missing images use a consistent fallback and retain meaningful alternative text.
- Contact submission exposes pending, confirmed success and confirmed failure states.
- A network error never produces a success message.
- External links open safely and remain understandable without icons.
- Language switching falls back to the corresponding locale homepage only when no equivalent page exists.

## Testing and verification

Implementation follows test-driven development for new behaviour. Verification includes:

- TypeScript compilation;
- linting;
- production build and static export;
- automated smoke tests for every English and French route;
- locale switching and persistence;
- theme selection and persistence;
- navigation keyboard behaviour;
- experience disclosures;
- contact form pending, success and failure states;
- semantic heading order and landmark presence;
- absence of `dangerouslySetInnerHTML` in portfolio content;
- responsive checks at 375, 768, 1024 and 1440 px;
- light, dark and reduced-motion checks;
- review of contrast, focus visibility and touch-target size;
- content comparison against both CVs and the approved supplementary portfolio sources;
- confirmation that unsupported legacy metrics and duplicate headers have been removed.

## Out of scope

- a CMS or database;
- authentication or an admin interface;
- automatic machine translation;
- blog hosting inside the portfolio;
- invented client testimonials or metrics;
- server-only features incompatible with GitHub Pages;
- complex WebGL, 3D or decorative dashboard visualisations.

## Delivery sequence

1. Persist the approved design system.
2. Establish typed bilingual content and route foundations.
3. Implement shared shell, navigation, locale and theme controls.
4. Build the homepage and reusable editorial components.
5. Build Work, Experience, About, Writing and Contact.
6. Replace legacy content and remove duplicated structures.
7. Add metadata and structured data.
8. Complete automated and responsive verification.
