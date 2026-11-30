---
name: Monochromatic Legal Enterprise
colors:
  surface: '#f9f9f9'
  surface-dim: '#dadada'
  surface-bright: '#f9f9f9'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f3f4'
  surface-container: '#eeeeee'
  surface-container-high: '#e8e8e8'
  surface-container-highest: '#e2e2e2'
  on-surface: '#1a1c1c'
  on-surface-variant: '#444748'
  inverse-surface: '#2f3131'
  inverse-on-surface: '#f0f1f1'
  outline: '#747878'
  outline-variant: '#c4c7c7'
  surface-tint: '#5f5e5e'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#1c1b1b'
  on-primary-container: '#858383'
  inverse-primary: '#c9c6c5'
  secondary: '#585f6c'
  on-secondary: '#ffffff'
  secondary-container: '#dce2f3'
  on-secondary-container: '#5e6572'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#1d1b1a'
  on-tertiary-container: '#868381'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e5e2e1'
  primary-fixed-dim: '#c9c6c5'
  on-primary-fixed: '#1c1b1b'
  on-primary-fixed-variant: '#474646'
  secondary-fixed: '#dce2f3'
  secondary-fixed-dim: '#c0c7d6'
  on-secondary-fixed: '#151c27'
  on-secondary-fixed-variant: '#404754'
  tertiary-fixed: '#e6e1df'
  tertiary-fixed-dim: '#cac6c3'
  on-tertiary-fixed: '#1d1b1a'
  on-tertiary-fixed-variant: '#484645'
  background: '#f9f9f9'
  on-background: '#1a1c1c'
  surface-variant: '#e2e2e2'
  border-subtle: '#E5E5E5'
  surface-muted: '#F9FAFB'
  surface-hover: '#F3F4F6'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 36px
    fontWeight: '600'
    lineHeight: 44px
    letterSpacing: -0.025em
  display-lg-mobile:
    fontFamily: Inter
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: -0.015em
  headline-sm:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '600'
    lineHeight: 24px
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 26px
    letterSpacing: 0em
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 22px
    letterSpacing: 0em
  body-sm:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 20px
    letterSpacing: 0em
  label-lg:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0em
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.02em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 1rem
  margin: 1.5rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2rem
---

## Brand & Style

This design system establishes a strict, monochromatic enterprise SaaS aesthetic tailored for legal professionals and advocates in India. It is built for high-density information processing, legal research, document drafting, and case management where clarity, authority, and zero visual distraction are paramount.

The target audience—practicing advocates, senior counsel, and legal teams—requires an interface that feels as rigorous and dependable as a printed legal brief. The emotional response evoked is one of quiet confidence, precision, and intellectual focus.

The design style blends **Minimalism** with **Corporate / Modern** utilitarianism:
- **Strict Monochromatic Discipline:** Pure white surfaces, crisp near-black ink, and neutral grey structural dividers. No decorative gradients or chromatic distractions.
- **Editorial Precision:** Generous whitespace paired with high-density, scannable typography to support long-form reading and rapid legal citation scanning.
- **Utilitarian Restraint:** Functional, unobtrusive UI chrome that steps back so legal content, AI-generated analysis, and case documents remain the sole focal point.

## Colors

The palette is strictly monochromatic, operating in `light` mode with high-contrast black-on-white legibility.

- **Primary (`#0A0A0A`):** Used for primary typography, active navigation states, primary action buttons, and high-emphasis icons.
- **Secondary (`#6B7280`):** Muted slate grey reserved for secondary metadata, timestamps, citations, helper text, and inactive icons.
- **Neutral (`#FFFFFF`):** Pure white canvas for all primary reading surfaces, editors, and cards.
- **Named Tokens:**
  - `border-subtle` (`#E5E5E5`): 1px structural dividers, card outlines, and input borders.
  - `surface-muted` (`#F9FAFB`): Subtle background tint for sidebars, table headers, and code/citation blocks.
  - `surface-hover` (`#F3F4F6`): Interactive hover state for list items, table rows, and secondary buttons.

Semantic status (e.g., destructive actions or critical alerts) should be communicated primarily through typography weight, iconography, and high-contrast `#0A0A0A` badges rather than introducing bright, saturated colors.

## Typography

`Inter` is used exclusively across all levels to maintain a systematic, utilitarian, and unobtrusive typographic hierarchy.

- **Headlines & Display:** Tighter negative letter-spacing (`-0.01em` to `-0.025em`) with SemiBold (`600`) weight creates crisp, authoritative section headers without requiring oversized text. On mobile viewports, `display-lg-mobile` scales down to `28px` to preserve horizontal breathing room.
- **Body Copy:** `body-lg` (`16px` / `26px` line height) is optimized for long-form legal reading and AI-generated briefs, while `body-md` (`14px` / `22px` line height) serves as the standard density for dense data tables, case lists, and sidebars.
- **Labels & Metadata:** Medium (`500`) weight with slight positive tracking (`0.01em`–`0.02em`) ensures uppercase or small-caps section labels, case numbers, and timestamps remain legible at `11px`–`12px`.

## Layout & Spacing

The layout uses a **12-column fluid grid** on desktop with a `1rem` (`16px`) gutter and `1.5rem` (`24px`) outer canvas margins. This structure supports multi-pane legal workspaces—such as a collapsible navigation sidebar, a primary document/AI chat canvas, and a contextual citation drawer—without feeling cramped.

- **Desktop (`>= 1024px`):** Full 12-column fluid grid. Multi-pane layouts allocate 2–3 columns for navigation, 6–7 columns for the primary workspace, and 3–4 columns for reference/citation panels.
- **Tablet (`768px - 1023px`):** Collapses to an 8-column grid. Secondary drawers become slide-over panels to preserve primary reading width.
- **Mobile (`< 768px`):** Single-column stacked layout with `1rem` (`16px`) outer margins. Navigation moves to a compact top bar or bottom sheet.

Component spacing follows a strict 4px base rhythm (`space-xs` at `4px` through `space-xl` at `32px`). Generous internal padding (`space-md` to `space-lg`) inside cards and document containers balances the high density of legal text.

## Elevation & Depth

This design system relies on **Low-Contrast Outlines** rather than drop shadows or heavy tonal shifts.

- **Flat Hierarchy:** Primary surfaces sit on `#FFFFFF` and are separated from adjacent regions by crisp `1px solid #E5E5E5` hairline borders.
- **Zero Shadows:** Ambient or diffused shadows are avoided on standard cards, sidebars, and inputs to maintain a clean, editorial, paper-like flatness.
- **Floating Overlays:** Only transient overlays (dropdown menus, command palettes, and modal dialogs) may use a subtle, tight `1px solid #E5E5E5` border combined with a minimal, neutral shadow (`0 4px 12px rgba(10, 10, 10, 0.08)`) to separate them from the underlying document.

## Shapes

The shape language is **Soft** (`roundedness: 1`), using minimal `0.25rem` (`4px`) corner radii for standard UI elements such as buttons, inputs, badges, and small cards. Larger containers, modals, and drawers use `0.5rem` (`8px`).

Excessively rounded or pill-shaped cards are strictly avoided to preserve the sharp, structured, and serious tone of a legal workspace.

## Components

- **Buttons:**
  - *Primary:* Solid `#0A0A0A` background with `#FFFFFF` text, `4px` border radius, `14px` Medium (`500`) label. Hover state shifts to `#262626`.
  - *Secondary / Outline:* `#FFFFFF` background, `1px solid #E5E5E5` border, `#0A0A0A` text. Hover state shifts background to `#F3F4F6`.
  - *Ghost:* Transparent background, `#6B7280` text, shifting to `#0A0A0A` text on `#F3F4F6` background on hover.
- **Inputs & Textareas:** `#FFFFFF` background, `1px solid #E5E5E5` border, `4px` radius, `14px` body text. Focus state applies a crisp `1px solid #0A0A0A` border without thick colored focus rings.
- **Cards & Panels:** `#FFFFFF` background, `1px solid #E5E5E5` border, `4px` or `8px` radius, `1.5rem` (`24px`) internal padding. No drop shadows.
- **Chips & Badges:** Compact `4px` radius, `12px` Medium (`500`) text. Neutral badges use `#F3F4F6` background with `#0A0A0A` text; high-emphasis status tags use `#0A0A0A` background with `#FFFFFF` text.
- **Lists & Tables:** High-density rows separated by `1px solid #E5E5E5` horizontal dividers. Table headers use `#F9FAFB` background with `12px` Medium `#6B7280` labels.
- **Checkboxes & Radio Buttons:** `1px solid #E5E5E5` border on `#FFFFFF` background. Checked state fills with `#0A0A0A` and a crisp `#FFFFFF` checkmark or inner dot.
- **Citation & AI Response Blocks:** Left-aligned `2px solid #0A0A0A` accent bar or `#F9FAFB` container with `1px solid #E5E5E5` border, ensuring legal citations and AI-drafted clauses are clearly delineated from user prompts.