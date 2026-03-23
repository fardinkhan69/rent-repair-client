# Design System Document: CarRentRepair Marketplace

## 1. Overview & Creative North Star
The Creative North Star for this design system is **"Trustworthy SaaS & Premium Marketplace".**

This design system aims to be crisp, modern, and accessible, catering to car owners, renters, and repair shops alike. The visual language bridges the gap between high-end automotive trust and consumer-friendly usability. We seek to build an environment that feels solid, well-engineered, and extremely clean.

Key pillars of this experience include:
*   **Structured Clarity:** Clean layouts with plenty of whitespace and obvious data hierarchies.
*   **Approachable Professionalism:** Using soft geometric roundedness alongside a distinct, vibrant warm orange accent color to invoke trust and energy.
*   **Adaptive Theme:** The application seamlessly shifts between a bright, airy light mode and a deep, sophisticated dark mode.

## 2. Colors
Our palette avoids standard shades in favor of distinctly tinted neutrals and a standout brand color.

### Core Palette
*   **Primary (Brand):** Warm Orange (`oklch(0.637 0.215 42)` in light / `oklch(0.70 0.19 45)` in dark). This is used for all primary actions, active states, and accents.
*   **Light Mode Surfaces:** 
    *   **Background:** Clean Off-White (`oklch(0.975 0.002 265)`).
    *   **Cards/Containers:** Pure White (`oklch(0.995 0 0)`). 
    *   **Text:** Deep Charcoal-Navy (`oklch(0.145 0.014 265)`).
*   **Dark Mode Surfaces:** 
    *   **Background:** Deep Blue-Charcoal (`oklch(0.095 0.008 260)`).
    *   **Cards/Containers:** Lifted Surface (`oklch(0.13 0.008 260)`).
    *   **Text:** Soft White (`oklch(0.95 0.005 260)`).

### Subtle Neutrals
*   Secondary layers and disabled interactions should utilize the defined muted grays (`oklch(0.95 0.004 265)` in light).
*   Errors or destructive actions use a consistent red (`oklch(0.577 0.245 27.325)`).

## 3. Typography
The typography system uses a modern pairing prioritizing character and digital readability.

*   **Display & Headlines (Satoshi):** A modern, geometric sans-serif full of character for all structural titles. Use `font-weight: 700` and `500` to establish dominant hierarchy.
*   **Body & Utility (DM Sans):** A highly legible, approachable sans-serif ideal for forms, dense data, and detailed reading.
*   **Implementation:** The contrast between Satoshi's structured geometry and DM Sans' easy reading creates the enterprise SaaS standard we seek.

## 4. Elevation & Depth

*   **Corners & Geometry:** The global radius is `10px` (`0.625rem`). Do not use sharp edges, nor fully circular pills (except for maybe badges). The UI should feel soft but precise.
*   **Depth:** Layers should distinct themselves by background color shifts (e.g., placing pure white cards over off-white backgrounds). Moderate, soft drop shadows are permissible for dropdowns, modals, and highly interactive floating elements.
*   **Outlines:** Inputs and active components utilize a `ring` mechanism tied to the Primary Warm Orange `oklch(0.637 0.215 42)` on focus or interaction.

## 5. Components

### Buttons
*   **Primary:** Solid Primary borderless background using the Warm Orange brand color, with white text. Slightly rounded (`10px`).
*   **Secondary/Outline:** A subtle border utilizing the `border` token, transparent background, and standard text color.
*   **Destructive:** Red background utilizing the destructive token.

### Cards & Dashboards
*   **Structure:** Heavily rely on the Shadcn UI styled Card component. A clean white/dark box with a subtle `1px` border using the system `border` token (`oklch(0.905 0.006 265)`).
*   **Data Density:** When displaying vehicle metrics or repair workflows, use generous padding (`padding: 1.5rem` or `2rem`) inside cards.

### Forms & Inputs
*   Inputs are boxed, not underlined. They utilize the global border radius (`10px`) and shift border color to Primary Orange when active.

## 6. Do's and Don'ts

### Do:
*   **Do** respect the `10px` rounding rule for consistency across all interactive elements.
*   **Do** use spacing effectively inside dashboard containers; avoid cluttering data into small boxes.
*   **Do** leverage the Warm Orange to guide the user's eye towards main business objectives (like "Book Now" or "Approve Repair").

### Don't:
*   **Don't** use standard Tailwind blue or indigo; strictly stick to the Primary Orange token for branding.
*   **Don't** use heavily stylized gradients. Keep surfaces flat, utilizing tonal shifts and subtle 1px strokes.
*   **Don't** mix typefaces arbitrarily—Satoshi is strictly for headings, DM Sans for data and body.
