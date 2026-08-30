# Portfolio Evidence and Presentation Redesign

## Objective

Refine the bilingual portfolio so recruiters and Data & AI leaders can understand Nasrallah Mohammi's career progression, delivery breadth and strongest evidence without reading a wall of tasks. Preserve the detailed, CV-backed Opteamis work while restoring the visual identity provided by organisation and school logos, improving portrait framing, making dark mode the first-visit default and correcting cramped homepage compositions.

The English and French CVs in `public/cv/` are the factual authority. Existing portfolio details that Nasrallah explicitly confirmed, including CPGE Moulay Idriss and relevant coursework, remain valid supplementary content.

## Audience and editorial priority

The primary visitor is a recruiter, Head of Data, Head of AI or technical decision-maker assessing level, progression and production scope. Prospective freelance clients remain a first-class secondary audience through the freelance engagements, professional case studies and contact path.

The voice remains direct, evidence-led and technically credible. The interface must distinguish roles, professional contexts, case studies, responsibilities and proof points instead of presenting all of them as interchangeable tasks.

The canonical vocabulary is recorded in `CONTEXT.md`.

## Information architecture

### Work

Work is a curated evidence library, not a second career timeline. It is grouped by Professional Context.

The first and most substantial context is Opteamis. It retains the substance of the five existing case studies:

1. AI platform and six-product portfolio;
2. Talent Search and profile-to-assignment matching;
3. MCP business assistant;
4. cloud data platform and semantic layer;
5. LLM CV Parser and document extraction.

These are presented as related Case Studies within one Opteamis chapter rather than as five unrelated experiences. The detailed context, challenge, role, solution, highlights, outcomes and technologies remain available; the redesign changes hierarchy and presentation, not the verified substance.

Work then demonstrates breadth through additional professional contexts:

- Freelance, with distinct CHU Metz and MAIF Client Engagements;
- Société Générale, centred on performance data products spanning seven business units and 21 service centres;
- ETIS Lab, centred on CNN deployment and CPU-versus-FPGA optimisation;
- the Prefecture of Taza appears as compact earlier impact rather than competing with the principal cases.

Each Professional Context displays its written name, Brand Mark when a suitable asset exists, period and relationship to Nasrallah. Each Case Study follows a consistent evidence order: context, problem, contribution, system delivered, proof points and technologies.

### Experience

Experience is the complete chronological career record. It groups Roles by Organisation so career progression is visible.

Opteamis appears once as an organisation with one brand header and two Roles:

- Data & AI Lead — January 2026 to present;
- Data & AI Engineer — March 2025 to December 2025.

The presentation explicitly communicates that the first role is a progression from the second, without merging their dates or responsibilities.

Freelance appears as one Freelance Role covering September 2024 to February 2025. CHU Metz and MAIF are represented as separate Client Engagements, not as a joint employer. The remaining organisations follow the CV chronology: Société Générale, ETIS Lab and the Prefecture of Taza.

Every Role exposes, before interaction:

- title, dates, organisation and location;
- a concise narrative description;
- two or three CV-backed Proof Points;
- up to four representative technologies, with an overflow count when required.

Detailed responsibilities remain in one accessible disclosure. Its internal groups use meaningful labels such as Scope, Key outcomes, Product leadership or Platform ownership. The disclosure must not repeat the visible introduction verbatim.

## Homepage composition

### Portrait

The existing `pdp.jpg` remains the source image. The desktop defect comes from combining an aspect-ratio container with a conflicting maximum height, which creates a wide crop and centres the suit instead of the face.

The redesigned portrait uses a square bounded frame with no conflicting maximum height. The focal position is centred horizontally at approximately 20% vertically so the composition shows the face and shoulders. Mobile and desktop use the same intentional focal point unless viewport testing demonstrates that a small breakpoint-specific adjustment is necessary to preserve the face.

### Selected impact

Selected impact uses an asymmetric editorial composition:

- the AI staffing platform and product portfolio is the full-width flagship card;
- Talent Search and MCP appear as two secondary cards beneath it;
- all three stack in reading order on mobile.

Cards use a real Tailwind v3-compatible spacing implementation. Titles have a controlled measure, content never touches the border, long technical language wraps safely and card height follows content rather than forcing text into an undersized surface.

The root spacing defect in the current shared Card component must be corrected: its Tailwind v4 custom-property syntax is not compiled by this Tailwind v3 project.

### Data-to-impact system map

The map becomes a vertical causal flow within the hero's right column:

1. Data Platform;
2. AI Products;
3. Business Impact.

Each stage receives the full available width. Directional separators communicate flow without decorative charting. Business metrics use a responsive grid that never nests two narrow columns inside an already narrow third column. At small widths the reading order and heading hierarchy remain identical.

## Visual identity and typography

The existing Editorial Data Systems / Swiss Modernism 2.0 design system remains authoritative. Space Grotesk, DM Sans, JetBrains Mono, the semantic neutral palette and cobalt accent do not change.

The improvement comes from composition and hierarchy:

- Brand Marks provide provenance and scanning anchors;
- dates remain mono annotations;
- organisation names are compact display labels;
- Role titles use a stronger 28–32px desktop scale where space allows;
- body descriptions target 16–17px with a readable measure of approximately 62 characters;
- Proof Points use restrained numeric emphasis rather than badge noise;
- technology badges are secondary metadata and may not dominate the Role.

Logos retain their original colour inside neutral, fixed visual fields. `object-contain` preserves each mark's proportions, including horizontal education wordmarks. Written organisation and school names remain present for accessibility and when an asset fails.

Existing usable assets include Opteamis, Société Générale, ETIS, ENSEIRB, IREF and Moulay Idriss. The Société Générale asset must be cleaned or replaced because the current bitmap contains an opaque checkerboard artefact. The generic freelance illustration is not treated as a CHU Metz or MAIF logo. Missing organisation marks should be sourced from official or authoritative assets and stored locally with meaningful alternative text.

## About, education and certifications

Education rows regain Brand Marks with a visual field suited to wordmarks, followed by degree, institution, dates, summary and accessible coursework disclosure.

The following supplementary content is retained because Nasrallah confirmed it as accurate:

- CPGE Moulay Idriss, 2019–2021;
- current relevant-coursework lists;
- the association between the IREF mark and the Master ERDS entry.

Certifications remain grouped by category or issuer. A date is rendered only when a real date is known; repeated “Date not listed” copy is removed. Credential actions appear only for personal, verifiable credential URLs. Generic Hugging Face course pages are not presented as personal credentials. The certification label is restored to “Model Context Protocol (MCP) for Multi-Agent AI Integration”.

## Theme behaviour

Dark is the default theme on a first visit. The control becomes a predictable dark/light toggle rather than a three-state cycle. An explicit user choice is persisted and takes precedence on later visits.

The document's initial colour-scheme metadata and CSS must agree with the default to avoid a light flash before hydration. Both themes retain the current semantic tokens, WCAG AA contrast, visible borders and keyboard focus.

## Content model

Typed locale content remains the single source used by shared English and French compositions. The model is extended to express relationships directly rather than infer them from strings:

- Professional Context with organisation identity, Brand Mark, period and Case Studies;
- Organisation grouping one or more Roles;
- Freelance Role grouping separate Client Engagements;
- Proof Points associated with a Role or Case Study;
- Brand Mark metadata with source path, alternative text and a shape hint for square marks versus wordmarks.

English and French must preserve identical IDs and relationship structures. CV-backed values remain equivalent across locales.

## Responsive and accessibility requirements

- Validate at 375, 768, 1024 and 1440 pixels.
- No heading, metric, logo, badge or body text may overflow its container.
- Long words and technical names wrap without horizontal scrolling.
- Logos are never the only source of organisation identity.
- Heading levels remain sequential.
- Disclosures are keyboard operable and expose their state to assistive technology.
- Interactive targets remain at least 44px.
- Motion remains subtle and respects reduced-motion preferences.
- Dark and light modes are tested independently.

## Verification strategy

Unit and component tests cover:

- grouping the two Opteamis Roles under one Organisation;
- separating CHU Metz and MAIF as Client Engagements;
- retaining all five Opteamis Case Studies;
- parity of English and French IDs;
- visible Proof Points and hidden detailed responsibilities before disclosure;
- education and Brand Mark rendering with accessible fallback text;
- omission of unknown certification dates and generic credential actions;
- dark first-visit default, light toggle and persistence;
- Tailwind v3-compatible Card spacing classes.

Playwright covers:

- Work, Experience, About and homepage at the four target widths;
- portrait focal framing;
- selected-impact card containment;
- system-map containment;
- organisation progression and freelance engagement structure;
- dark initial theme and persisted light choice;
- keyboard operation of disclosures and theme toggle.

Visual screenshots are inspected in both themes at representative mobile and desktop sizes. Lint, type checking, the complete Vitest suite, static production build, Playwright suite and diff whitespace checks must pass before completion.

## Out of scope

- changing the established colour palette or font families;
- removing verified Opteamis detail;
- presenting Work as a complete duplicate of Experience;
- adding unsupported metrics, dates or credential claims;
- introducing GSAP or decorative motion;
- reintroducing the legacy gradient/card visual system;
- publishing or deploying the site as part of this redesign.
