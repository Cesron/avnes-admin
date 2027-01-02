---
name: "AVNES"
description: "Existing visual system and shipped admin/coordinator weekly dashboard."
colors:
  primary: "oklch(0.51 0.111 237.323)"
  primary-foreground: "oklch(1 0 0)"
  background: "oklch(1 0 0)"
  foreground: "oklch(0.145 0 0)"
  card: "oklch(1 0 0)"
  card-foreground: "oklch(0.145 0 0)"
  muted: "oklch(0.97 0 0)"
  muted-foreground: "oklch(0.54 0 0)"
  accent: "oklch(0.97 0 0)"
  accent-foreground: "oklch(0.205 0 0)"
  border: "oklch(0.922 0 0)"
  input: "oklch(0.65 0 0)"
  ring: "oklch(0.62 0.14 237.323)"
  destructive: "oklch(0.53 0.195 25)"
  amber-subtle: "oklch(0.96 0.027 72)"
  amber-subtle-foreground: "oklch(0.44 0.084 72)"
  blue-subtle: "oklch(0.96 0.019 237.323)"
  blue-subtle-foreground: "oklch(0.44 0.085 237.323)"
  sidebar: "oklch(0.985 0 0)"
  sidebar-foreground: "oklch(0.145 0 0)"
  sidebar-accent: "oklch(0.97 0 0)"
  sidebar-accent-foreground: "oklch(0.205 0 0)"
  dark-primary: "oklch(0.55 0.12 237.323)"
  dark-background: "oklch(0.145 0 0)"
  dark-foreground: "oklch(0.985 0 0)"
  dark-card: "oklch(0.205 0 0)"
  dark-card-foreground: "oklch(0.985 0 0)"
  dark-muted: "oklch(0.269 0 0)"
  dark-muted-foreground: "oklch(0.708 0 0)"
  dark-accent: "oklch(0.269 0 0)"
  dark-accent-foreground: "oklch(0.985 0 0)"
  dark-border: "oklch(1 0 0 / 10%)"
  dark-input: "oklch(0.52 0 0)"
  dark-destructive: "oklch(0.72 0.15 25)"
  dark-amber-subtle: "oklch(0.27 0.035 72)"
  dark-amber-subtle-foreground: "oklch(0.84 0.085 72)"
  dark-blue-subtle: "oklch(0.27 0.036 237.323)"
  dark-blue-subtle-foreground: "oklch(0.84 0.077 237.323)"
  dark-sidebar: "oklch(0.205 0 0)"
  dark-sidebar-foreground: "oklch(0.985 0 0)"
  dark-sidebar-accent: "oklch(0.269 0 0)"
  dark-sidebar-accent-foreground: "oklch(0.985 0 0)"
typography:
  headline:
    fontFamily: "Geist, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 600
    lineHeight: "2.25rem"
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Geist, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: "1.75rem"
  body:
    fontFamily: "Geist, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: "1.25rem"
  label:
    fontFamily: "Geist, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: "1.25rem"
  caption:
    fontFamily: "Geist, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: "1rem"
rounded:
  sm: "6px"
  md: "8px"
  lg: "10px"
  xl: "14px"
  full: "9999px"
spacing:
  1: "4px"
  2: "8px"
  3: "12px"
  4: "16px"
  5: "20px"
  6: "24px"
  7: "28px"
  8: "32px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    rounded: "{rounded.md}"
    padding: "8px 16px"
  button-outline:
    backgroundColor: "{colors.background}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.md}"
  button-ghost:
    textColor: "{colors.foreground}"
    rounded: "{rounded.md}"
  input:
    rounded: "{rounded.md}"
    padding: "4px 12px"
  navigation-item:
    rounded: "{rounded.md}"
    padding: "8px"
  badge:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    rounded: "{rounded.full}"
    padding: "2px 8px"
  card:
    backgroundColor: "{colors.card}"
    rounded: "{rounded.xl}"
    padding: "20px"
---

# Design System: AVNES

## Overview

**Creative North Star: "Clear operational reading"**

AVNES uses its existing blue accent, neutral surfaces and Geist typography for a restrained Spanish-language administration interface. Borders establish structure; color and weight distinguish actions, measures and state. The user retained the palette and delegated dashboard composition.

This record captures existing global tokens and the shipped admin/coordinator dashboard only. Operate is the mode of the dashboard surface brief, not a new identity imposed on every screen. The mentor dashboard and other screens were not redesigned by this work. No image composition was approved and no new imagery was introduced.

The north-star wording describes the shipped interface; it is not a new brand commitment.

**Key Characteristics:**

- Existing blue identity in light and dark themes.
- Compact labelled controls and explicit state text.
- Dashboard comparisons with aligned measures and tabular numbers.

## Colors

The established blue sits on neutral light or dark surfaces. Frontmatter preserves the canonical OKLCH values from src/app/globals.css. The dark-prefixed entries document .dark overrides; unchanged tokens retain the same value in both themes. Runtime components use original semantic custom properties, not the documentation's dark-prefixed names.

### Primary

AVNES blue supplies actions, focus and attendance measures. Its foreground is always white, so primary stays dark enough for 4.5:1 at rest and on hover: lightness 0.51 in light and 0.55 in dark, where bars and checkboxes also need 3:1 against dark surfaces. Blue text and icons use the blue subtle foreground, because primary on dark surfaces falls below 4.5:1; the ring is a lighter step of the same hue. Blue subtle tokens support quieter semantic emphasis.

### Neutral

Background is the page canvas; card and sidebar distinguish contained surfaces. Foreground supplies primary text, muted foreground supplies supporting text and registration bars. Border and input are separate strokes: input reaches 3:1 against the page and cards because it identifies a control, while border only separates surfaces. Accent supplies interactive hover and selection backgrounds.

### Status

Six hues (blue, green, purple, pink, red, amber) share one four-step recipe per theme: subtle fills a surface, subtle-border draws its hairline, subtle-foreground carries text and icons, and solid paints dots and bars at 3:1 or more. Every hue uses the same lightness per step, so no color outweighs another, and all values stay inside sRGB.

Color carries meaning, never decoration. Blue is the brand and the default for metric icons; green, amber and red report status; purple and pink identify clubs, alongside blue and green. Attributes such as gender, role and activity type stay neutral, except Administrador and Recurrente in blue. Amber also marks incomplete registration. Destructive retains its error role. Sidecar tonal ramps are panel visualization samples, not additional application palette tokens.

**The Semantic Theme Rule.** Use existing semantic CSS variables so light and dark treatments switch together.

## Typography

Geist is loaded through next/font/google and exposed as --font-geist-sans. Frontmatter roles describe the observed dashboard: headline for the page title and summary values, title for sections, body and label for data and controls, caption for supporting counts and explanations. Entity names use the inherited base size and semibold weight. Input text is 16px below the medium breakpoint and 14px above it. Headings balance text; explanatory copy uses pretty wrapping and measured widths where implemented.

**The Comparable Figures Rule.** Keep dashboard percentages and counts tabular and pair measures with their denominators.

## Layout

The existing authenticated shell centers content at a maximum of 72rem, with horizontal padding of 16px / 24px / 32px at base / medium / large sizes. The inset sidebar uses 16rem expanded and 3rem collapsed. Safe-area padding, plus the height of the mobile bottom bar, remains on the stable app wrapper.

Dashboard-specific composition: title and activity action, one filter row, summary card, comparison, pending work, then calculation disclosure. The section rhythm is 32px; the filters sit 24px above their results. The filter row holds the period stepper, the week/month segment, the club select and, away from the current period, a return action; it stays mounted while only the results reload. The summary card becomes three columns at a 576px container. Comparison rows use a 1 : 1.2 : 1 grid from a 672px container with 32px gaps; below that each entity becomes a labelled stacked record. Every bar ends in its figure at the trailing edge. A period without expected records replaces summary and comparison with one empty state. This composition is scoped to .impeccable/surfaces/dashboard.md.

Implementation evidence: .impeccable/review/dashboard/desktop-dark.png, mobile-dark.png and desktop-light.png. These are implementation captures, not an approved image composition.

## Elevation & Depth

Tonal layers and fine borders carry most structure. Dashboard comparison and filter containers are flat at rest. Shared cards, the inset shell and the selected comparison segment retain the existing small shadow; outline buttons and inputs use the extra-small shadow. Focus rings communicate keyboard state. Exact shadows and motion are captured in the sidecar.

## Shapes

The existing radius base is 0.625rem. Frontmatter resolves its small, medium, large and extra-large derivatives at the default 16px root size. Controls use medium corners; panels use extra-large corners. Badges and measure bars use full rounding. Dividers separate list records without floating each record in a separate card.

## Components

### Buttons

Shared primary, outline and ghost variants retain medium corners, medium-weight labels and color-state transitions. Default controls are at least 44px tall on small screens and 36px at medium sizes; default icon controls follow the same dimensions. Outline actions dominate the dashboard. Disabled controls reduce opacity and prevent interaction. Focus uses an opaque 2px semantic ring, because a translucent one falls below 3:1. A busy button stays focusable through aria-disabled.

### Inputs / Fields

Fields use the input stroke, muted placeholder, medium corners and extra-small shadow. Heights change from 44px to 36px at the medium breakpoint. Dark fields use input color at 12% opacity. Focus changes the border and adds the shared ring; invalid fields use destructive styling. Dashboard filters show their scope inside the control ("Club · Todos") and keep a full accessible name.

### Navigation

The existing role-aware sidebar retains the AVNES logo, labelled links, active accent background and blue active icon. Its sections are Dashboard (no visible heading), Programa infantil, Educación superior and Configuración, and the mobile panel reuses them. It collapses to icons from 768px up; below that it is not rendered and its toggle is hidden.

Phones use a fixed 64px bottom bar plus the bottom safe area. Dashboard, Familias and Niños hold the same place for every role; the fourth place is Universitarios for administrators and Asistencia for coordinators and mentors, who cannot open the university module. Tab widths follow their labels. The fifth button opens a bottom panel. It reads "Más" when the role has further sections and "Cuenta" when it only holds the account. The panel leads with the logo, which links to Inicio, and ends with profile, theme, installation and sign-out. The current tab pairs a blue subtle pill with a heavier icon and label; pages reached from the panel mark its button. Sections live in src/components/layout/navigation.ts, and a test checks that phones and sidebar offer the same ones per role. Anything that must clear the bar reads --mobile-nav-height, which is 0 where there is no bar.

### Chips

The existing badge is compact, fully rounded and medium-weight, with primary and subtle semantic variants. Subtle badges carry a same-hue hairline; club and status badges add a solid dot, always beside their label. Clubes/Grupos and Semana/Mes are pressed-button groups rather than badge filters: the selected control is raised within a muted track, 8px outside and 6px inside.

### Cards / Containers

Shared cards use semantic card colors, extra-large corners, a border, 20px vertical padding and small shadow. The dashboard comparison uses a flat bordered container. Pending work uses divided rows and outline completion actions.

### Weekly comparison

Attendance bars are blue and registration bars muted foreground; both are 8px tall with full-width tracks. Explicit percentages, counts and pending labels communicate meaning independently of color. Missing results display Sin datos. Counts of present, absent and excused sit under each bar. Club links preserve the period, and a club selection opens on its groups. Search appears only above six rows. Bars have no entrance animation; controls retain state transitions.

## Do's and Don'ts

### Do:

- Do reuse semantic theme variables and the existing Geist family.
- Do keep attendance and recording coverage visibly distinct in the weekly dashboard.
- Do preserve visible labels, keyboard focus and readable mobile controls.

### Don't:

- Don't display missing attendance data as a 0% result.
- Don't promote the dashboard composition into a requirement for every screen.
- Don't invent trends, targets or new imagery for this report.
