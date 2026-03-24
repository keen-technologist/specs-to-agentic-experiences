# Design System Strategy: Editorial Engineering

## 1. Overview & Creative North Star
**Creative North Star: The Living Manuscript**

This design system is engineered to feel less like a "web application" and more like a high-end technical journal. It is a digital presentation of rigorous thought, where the UI steps back to allow the narrative of "Specs to Agentic Experiences" to take center stage.

The aesthetic identity is rooted in **Dramatic Minimalism**. We break the generic SaaS template by employing intentional asymmetry, vast oceans of whitespace (negative space), and a typography scale that demands attention. The experience is structured as a "three-act story," necessitating a layout that flows vertically with rhythmic precision, transitioning between deep technical specifications and airy, visionary outcomes.

---

## 2. Colors
Our palette is a sophisticated interplay of slate and cool grays, punctuated by a singular, electric Indigo.

### Palette Application
- **Base Foundation:** `surface` (#FAF8FF) acts as our paper. It is intentionally off-white to reduce eye strain and provide a premium, "gallery" feel.
- **The Accent:** `primary` (#494BD6) is reserved exclusively for interactive triggers and high-priority status badges (e.g., "Act" markers).
- **Text & Content:** `on-surface` (#113069) provides high-contrast legibility for body text, while `on-surface-variant` (#445D99) handles meta-data and secondary captions.

### The "No-Line" Rule
To maintain the editorial feel, **standard 1px borders are strictly prohibited for sectioning.** Boundaries must be defined through tonal shifts. For example, a "Technical Spec" block should sit in a `surface-container-low` (#F2F3FF) box against a `surface` background. Use space, not lines, to create edge.

### Surface Hierarchy & Nesting
Treat the UI as a physical stack of paper:
- **Level 0 (Foundation):** `surface` (#FAF8FF)
- **Level 1 (Section Blocks):** `surface-container-low` (#F2F3FF)
- **Level 2 (Active Cards):** `surface-container` (#EAEDFF)
- **Level 3 (Floating Overlays):** `surface-container-highest` (#D9E2FF)

### Signature Textures
Apply a subtle gradient from `primary` (#494BD6) to `primary-dim` (#3C3DCA) for large call-to-action buttons. This adds a "weighted" feel that flat color lacks, suggesting professional depth.

---

## 3. Typography
The system relies on "Inter" to provide a neutral, clean-room environment for technical data. The "Editorial" feel is achieved through **Dramatic Scale Contrast.**

- **Display-LG (3.5rem):** Used for Act titles and major headers. These should feel massive and authoritative.
- **Headline-MD (1.75rem):** Used for sub-narratives. High contrast against the massive display type.
- **Body-MD (0.875rem):** The workhorse. Generous line-height (1.6) is required to maintain the "journal" aesthetic.
- **Label-SM (0.6875rem):** All-caps with increased letter-spacing for "Act" badges and "Foundation" labels.

---

## 4. Elevation & Depth
In this system, depth is a function of light and tone, not shadow.

### The Layering Principle
Avoid "drop shadows" on standard cards. Instead, use the **Tonal Layering** method. A card using `surface-container-lowest` (#FFFFFF) placed on a `surface-container-low` (#F2F3FF) background creates a crisp, natural lift.

### Glassmorphism & Depth
For floating technical panels or navigation bars, use **Glassmorphism**:
- Background: `surface` at 80% opacity.
- Backdrop-blur: `12px`.
- This creates an "acetate" effect, allowing the content below to bleed through, ensuring the UI feels like a single cohesive document rather than disconnected layers.

### Ambient Shadows
If a "floating" effect is mandatory (e.g., a modal), use a **Tinted Ambient Shadow**:
- Blur: `24px` to `48px`.
- Opacity: `6%`.
- Color: Use `on-surface` (#113069) rather than pure black to keep the shadow feeling integrated with the slate palette.

---

## 5. Components

### Act Badges & Chips
- **Style:** Small, rectangular, with `roundedness-sm` (0.125rem).
- **Colors:** Use `primary-container` (#E1E0FF) with `on-primary-container` (#3B3CC9) text for high visibility.
- **Layout:** Always placed above the headline to establish hierarchy.

### Primary Buttons
- **Shape:** `roundedness-md` (0.375rem).
- **Style:** Solid `primary` color. No border. Subtle vertical gradient to `primary-dim`.
- **States:** On hover, shift to `primary-fixed-variant` (#4647D3).

### Editorial Cards
- **Construction:** Use `surface-container-lowest` (#FFFFFF) with no border.
- **Spacing:** Use `spacing-8` (2.75rem) internal padding to ensure content "breathes."
- **Separation:** Forbid the use of divider lines. Separate card items using `spacing-4` (1.4rem) of vertical white space.

### Technical Inputs
- **Style:** Underline-only or ghost-border (`outline-variant` at 20% opacity).
- **Focus:** When active, the border-bottom transitions to `primary` (#494BD6) at 2px thickness.

---

## 6. Do's and Don'ts

### Do
- **Do** use `spacing-20` (7rem) between major "Acts" to create a sense of progression and importance.
- **Do** align technical metadata (labels) to a secondary vertical axis to create asymmetrical interest.
- **Do** use `on-surface-variant` for captions to ensure the primary narrative (in `on-surface`) stands out.

### Don't
- **Don't** use 100% black (#000000). Use the `on-surface` palette for all "dark" elements to maintain the slate-blue sophisticated tone.
- **Don't** crowd the screen. If a section feels "full," increase the `surface` area. This system succeeds on the luxury of space.
- **Don't** use standard "drop shadow" presets. Every elevation must be a tonal shift first, and a tinted ambient blur second.
- **Don't** use rounded corners larger than `roundedness-lg` (0.5rem). High-end editorial design favors sharper, more architectural edges over "bubbly" mobile-first shapes.
