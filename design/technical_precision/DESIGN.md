---
name: Technical Precision
colors:
  surface: '#fcf9f1'
  surface-dim: '#dddad2'
  surface-bright: '#fcf9f1'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3eb'
  surface-container: '#f1eee6'
  surface-container-high: '#ebe8e0'
  surface-container-highest: '#e5e2da'
  on-surface: '#1c1c17'
  on-surface-variant: '#42474f'
  inverse-surface: '#31312b'
  inverse-on-surface: '#f4f1e8'
  outline: '#727781'
  outline-variant: '#c2c7d1'
  surface-tint: '#2a6198'
  primary: '#115086'
  on-primary: '#ffffff'
  primary-container: '#3368a0'
  on-primary-container: '#d5e5ff'
  inverse-primary: '#a0c9ff'
  secondary: '#22657f'
  on-secondary: '#ffffff'
  secondary-container: '#a2e0fe'
  on-secondary-container: '#20647e'
  tertiary: '#3d524f'
  on-tertiary: '#ffffff'
  tertiary-container: '#556a67'
  on-tertiary-container: '#d2e9e5'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d2e4ff'
  primary-fixed-dim: '#a0c9ff'
  on-primary-fixed: '#001c37'
  on-primary-fixed-variant: '#01497f'
  secondary-fixed: '#bee9ff'
  secondary-fixed-dim: '#92cfec'
  on-secondary-fixed: '#001f2a'
  on-secondary-fixed-variant: '#004d64'
  tertiary-fixed: '#d0e7e3'
  tertiary-fixed-dim: '#b4cbc7'
  on-tertiary-fixed: '#0a1f1d'
  on-tertiary-fixed-variant: '#364b48'
  background: '#fcf9f1'
  on-background: '#1c1c17'
  surface-variant: '#e5e2da'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  title-lg:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.05em
  code-md:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 18px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  gutter: 16px
  margin-mobile: 16px
  margin-desktop: 32px
---

## Brand & Style
The design system is anchored in **Corporate / Modern** principles with a focus on high-utility technical environments. It aims to evoke a sense of reliability and organized efficiency, essential for workshop management where data accuracy is paramount. 

The aesthetic is clean and structured, utilizing a neutral, warm background to reduce eye strain during long shifts. It balances professional rigor with approachable clarity, ensuring that complex vehicle diagnostics and scheduling data remain legible and actionable.

## Colors
The palette is built on a foundation of "Deep Blue" to establish institutional trust. "Steel Blue" provides a softer secondary layer for interactive elements, while "Minty Grey" acts as a sophisticated accent for subtle UI divisions and inactive states.

- **Primary:** Used for main actions, active navigation states, and primary branding.
- **Secondary:** Applied to secondary buttons, icons, and progress indicators.
- **Background:** The off-white base (#F2EFE7) provides a warm, non-clinical environment that differentiates the workspace from standard white-label SaaS products.
- **Functional Colors:** Explicit semantic colors are defined for status badges (Ready, In Progress, Waiting) to ensure immediate cognitive recognition of vehicle status.

## Typography
This design system utilizes **Inter** exclusively for its exceptional legibility in data-dense environments. 

- **Headlines:** Use Semi-Bold weights with slight negative letter-spacing to maintain a compact, authoritative feel.
- **Data Display:** Numerical data in tables should use `body-md` or `code-md` for clarity.
- **Labels:** Small caps or medium weights are used for form labels and table headers to create clear visual hierarchy against user-inputted data.
- **Scale:** On mobile devices, large headlines scale down to ensure the technical data remains the focal point without excessive scrolling.

## Layout & Spacing
The layout follows a **Fluid Grid** model to maximize the utility of wide-screen monitors often found in workshop offices. 

- **Grid:** A 12-column grid is standard for desktop, collapsing to 4 columns on mobile.
- **Spacing Rhythm:** Based on a 4px baseline. Use `md` (16px) for standard padding within cards and `lg` (24px) for spacing between major sections.
- **Data Density:** In vehicle entry forms and data tables, vertical spacing can be compressed to `sm` (8px) to allow more information to be visible above the fold.

## Elevation & Depth
To maintain a professional and "flat" technical look, this design system uses **Tonal Layers** and **Low-contrast outlines** instead of heavy shadows.

- **Level 0 (Base):** The #F2EFE7 background.
- **Level 1 (Cards):** Pure white surfaces with a 1px border using #C8DFDB. This creates a "sheet" effect that feels physical and organized.
- **Level 2 (Modals/Popovers):** Subtle, highly diffused shadows (0px 4px 20px rgba(0,0,0,0.05)) are reserved only for elements that temporarily float above the workspace.
- **Interactive States:** Elements should lift slightly on hover using a subtle shift in border-color (moving from Minty Grey to Steel Blue).

## Shapes
The shape language is **Soft**, utilizing small radii to maintain a geometric, technical feel while avoiding the harshness of sharp corners.

- **Standard Elements:** 0.25rem (4px) corner radius for buttons and input fields.
- **Containers:** 0.5rem (8px) for dashboard cards and vehicle data modules.
- **Badges:** Pill-shaped (fully rounded) to distinguish status indicators from clickable buttons.

## Components
Consistent implementation of these components ensures the technical efficiency of the workshop system:

- **Data Tables:** Use white backgrounds with #C8DFDB horizontal dividers. Row hovering should trigger a subtle tint change to the secondary color at 5% opacity.
- **Status Badges:** 
  - *Ready:* Green text on light green background.
  - *In Progress:* Primary Blue text on #C8DFDB background.
  - *Waiting:* Warning Orange text on light orange background.
- **Dashboard Cards:** High-level metrics (e.g., "Vehicles in Bay") should use `headline-lg` for the primary figure.
- **Scheduling Calendars:** Use a clean grid with the #F2EFE7 background for "off-hours" and white for active workshop hours. Current time indicator should be `primary_color_hex`.
- **Forms:** Input fields use a 1px border of #66A3BF when focused. Labels must always be visible above the input field, never as placeholder text alone.
- **Vehicle Entry:** Multi-step forms should include a progress stepper at the top using the secondary color for completed steps.