# Nasrallah Mohammi Portfolio — Design System

This file is the design-token source of truth for the portfolio. It reconciles
the generated Swiss Modernism recommendations with the approved redesign spec.

## Direction

- **Art direction:** Editorial Data Systems / Swiss Modernism 2.0.
- **Character:** rational grid, asymmetric editorial composition, visible
  information structure, restrained surfaces.
- **Avoid:** neon or purple/pink palettes, HUD and terminal motifs, simulated
  dashboards, heavy glass effects, decorative charts, gradients, and heavy
  shadows.
- **Grid:** 12 columns on desktop; one readable flow on mobile.
- **Density:** spacious-to-standard; use the spacing scale below rather than
  arbitrary values.

## Semantic colours

| Token | Light | Dark | Purpose |
| --- | --- | --- | --- |
| `--background` | `0 0% 98%` (`#FAFAFA`) | `222 47% 5%` | Page canvas |
| `--foreground` | `240 6% 4%` (`#09090B`) | `210 40% 98%` | Primary text |
| `--card` | `0 0% 100%` | `222 40% 8%` | Elevated surface |
| `--muted` | `210 17% 93%` (`#E8ECF0`) | `217 33% 17%` | Quiet surface |
| `--muted-foreground` | `240 4% 35%` | `215 20% 70%` | Secondary text |
| `--primary` | `240 5% 10%` (`#18181B`) | `210 40% 98%` | Dark surface / contrast action |
| `--accent` | `221 83% 53%` (`#2563EB`) | `217 91% 60%` | CTA and active state |
| `--border` | `240 6% 89%` (`#E4E4E7`) | `217 25% 22%` | Rules and boundaries |
| `--ring` | `221 83% 53%` (`#2563EB`) | `217 91% 60%` | Keyboard focus |
| `--destructive` | `0 72% 51%` | `0 63% 31%` | Destructive state |

All application colours must consume semantic Tailwind tokens such as
`bg-background`, `text-foreground`, and `border-border`; do not embed palette
hex values in components.

## Typography

- `--font-display`: Space Grotesk for display and section headings.
- `--font-body`: DM Sans for body copy and interface text.
- `--font-mono`: JetBrains Mono for dates, metrics, technical labels, and
  annotations only.
- Body copy is left-aligned, has a readable measure, and is never justified.

## Spacing, shape, and depth

| Token | Value |
| --- | --- |
| `--space-xs` | `0.25rem` |
| `--space-sm` | `0.5rem` |
| `--space-md` | `1rem` |
| `--space-lg` | `1.5rem` |
| `--space-xl` | `2rem` |
| `--space-2xl` | `3rem` |
| `--space-3xl` | `4rem` |

Cards use restrained radii, visible one-pixel borders, and little or no
shadow. A shadow may clarify an overlay, but it must not become decoration.
The content container remains constrained to `80rem` with responsive gutters.

## Interaction and accessibility

- Motion communicates hierarchy or state only; typical duration is 180–350ms
  with a non-bouncy ease. Respect `prefers-reduced-motion` by making content
  immediately available.
- Interactive controls have a 44px minimum target and an obvious hover,
  pressed, and keyboard-focus state.
- Focus uses the semantic cobalt `--ring` token with an outer canvas-colour
  halo.
- Both themes must preserve WCAG AA text contrast and visible borders.
- Use Lucide icons consistently; emojis are never structural icons.
