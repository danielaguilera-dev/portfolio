---
name: Syntactic Precision
colors:
  surface: '#101415'
  surface-dim: '#101415'
  surface-bright: '#363a3b'
  surface-container-lowest: '#0b0f10'
  surface-container-low: '#191c1e'
  surface-container: '#1d2022'
  surface-container-high: '#272a2c'
  surface-container-highest: '#323537'
  on-surface: '#e0e3e5'
  on-surface-variant: '#c7c4d7'
  inverse-surface: '#e0e3e5'
  inverse-on-surface: '#2d3133'
  outline: '#908fa0'
  outline-variant: '#464554'
  surface-tint: '#c0c1ff'
  primary: '#c0c1ff'
  on-primary: '#1000a9'
  primary-container: '#8083ff'
  on-primary-container: '#0d0096'
  inverse-primary: '#494bd6'
  secondary: '#bec6e0'
  on-secondary: '#283044'
  secondary-container: '#3f465c'
  on-secondary-container: '#adb4ce'
  tertiary: '#b9c8de'
  on-tertiary: '#233143'
  tertiary-container: '#8392a6'
  on-tertiary-container: '#1c2b3c'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e1e0ff'
  primary-fixed-dim: '#c0c1ff'
  on-primary-fixed: '#07006c'
  on-primary-fixed-variant: '#2f2ebe'
  secondary-fixed: '#dae2fd'
  secondary-fixed-dim: '#bec6e0'
  on-secondary-fixed: '#131b2e'
  on-secondary-fixed-variant: '#3f465c'
  tertiary-fixed: '#d4e4fa'
  tertiary-fixed-dim: '#b9c8de'
  on-tertiary-fixed: '#0d1c2d'
  on-tertiary-fixed-variant: '#39485a'
  background: '#101415'
  on-background: '#e0e3e5'
  surface-variant: '#323537'
typography:
  display-lg:
    fontFamily: Hanken Grotesk
    fontSize: 64px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Hanken Grotesk
    fontSize: 40px
    fontWeight: '800'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Hanken Grotesk
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Geist
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Geist
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  code-sm:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
  label-caps:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1.0'
    letterSpacing: 0.1em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 4px
  xs: 8px
  sm: 16px
  md: 24px
  lg: 48px
  xl: 80px
  container-max: 1200px
  gutter: 24px
---

## Brand & Style

The design system is engineered to project technical authority, precision, and architectural clarity. It targets a high-end technical audience—engineering managers and recruiters—who value efficiency and structural integrity. 

The aesthetic is a fusion of **Modern Corporate** and **Minimalist Developer-Centric** design. It prioritizes a "code-first" philosophy through rigorous alignment and intentional whitespace, ensuring that project complexity is met with visual simplicity. The emotional response is one of trust and reliability, achieved through a structured UI that feels as stable and performant as the software it showcases.

## Colors

The palette is anchored in a sophisticated "Midnight" spectrum. The primary color is **Electric Indigo**, used sparingly for critical actions and highlight states to maintain its high-energy impact. 

- **Primary:** Electric Indigo (#6366F1) for focus states and brand identifiers.
- **Secondary:** Deep Slate (#0F172A) for containers and secondary surfaces.
- **Neutral:** A range from Slate-400 (Tertiary) for meta-data to Slate-50 (Neutral) for high-contrast body text.

**Dark Mode (Primary):** Backgrounds use a true-black or near-black slate (#020617) to provide an infinite depth for code snippets and project images to pop.
**Light Mode:** Surfaces flip to high-key white and light gray, while retaining the Indigo accent for brand consistency.

## Typography

This design system utilizes a three-tier typographic hierarchy to distinguish between marketing narrative, technical content, and system metadata.

1.  **Hanken Grotesk (Headlines):** A sharp, contemporary grotesque for impactful titling. Use heavy weights (700+) for a "built" look.
2.  **Geist (Body):** A highly legible, technical sans-serif for long-form project descriptions. It provides a clean, neutral feel that mimics modern developer tools.
3.  **JetBrains Mono (Labels/UI):** Used for tags, technology stacks, and UI labels. This reinforces the engineering focus and provides an immediate visual link to the development environment.

## Layout & Spacing

The layout follows a **Fixed-Fluid Hybrid Grid**. Content is housed in a centered 12-column container for desktop, ensuring readability isn't compromised on ultra-wide monitors.

- **Desktop (1200px+):** 12 columns, 24px gutters, 80px vertical section spacing.
- **Tablet (768px - 1199px):** 8 columns, 24px gutters, 48px vertical section spacing.
- **Mobile (Up to 767px):** 4 columns, 16px gutters, 16px margins.

Spacing increments are strictly based on a 4px/8px baseline to ensure mathematical harmony across the UI. Use "lg" (48px) for separating major conceptual blocks and "sm" (16px) for internal component spacing.

## Elevation & Depth

Visual hierarchy is established through **Tonal Layering** and **Low-Contrast Outlines** rather than traditional shadows. This maintains a clean, "flat but deep" technical aesthetic.

- **Level 0 (Base):** Background color (#020617).
- **Level 1 (Cards/Sections):** Surface color (#0F172A) with a 1px solid border (#1E293B).
- **Level 2 (Hover/Active):** Slightly lighter surface (#1E293B) with a subtle indigo glow (0px 0px 15px rgba(99, 102, 241, 0.15)).

Avoid heavy drop shadows. Instead, use thin, 1px borders to define containment, mimicking the UI of high-end IDEs or cloud consoles.

## Shapes

The design system employs a **Soft** shape language. While the overall aesthetic is rigorous and geometric, slight rounding (4px - 8px) is applied to mitigate the harshness of the dark palette, making the interface feel modern and accessible.

- **Default (4px):** Used for small components like tags, inputs, and checkboxes.
- **Large (8px):** Used for cards and primary buttons.
- **Full (Pill):** Used exclusively for status indicators or specific "New" badges.

## Components

### Buttons
- **Primary:** Solid Electric Indigo with white text. High-contrast, 8px radius.
- **Secondary:** Ghost style. 1px border (#1E293B) with transparent background. Indigo text on hover.

### Cards
- Used for project showcases. Features a Level 1 surface with a 1px border. On hover, the border transitions to the primary Indigo color. Use `code-sm` typography for technical specs at the bottom of the card.

### Chips/Tags
- Small, `label-caps` text. Dark background (#1E293B) with Slate-300 text. No borders. These represent languages or frameworks (e.g., REACT, RUST).

### Input Fields
- Dark backgrounds, 1px Slate border. On focus, the border turns Indigo with a 2px offset ring.

### Code Blocks
- Integrated syntax highlighting using the system's indigo and slate palette. Features a "Copy" button in the top-right corner using a Ghost button style.

### Progress Indicators
- Linear, thin (4px) bars for showing skill proficiency or project completion. Background: #1E293B, Fill: Electric Indigo.