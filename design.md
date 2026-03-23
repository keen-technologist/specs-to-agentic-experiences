# Design System Specification: The Engineering Editorial

## 1. Overview & Creative North Star
### Creative North Star: "The Technical Curator"
This design system rejects the "boxed-in" aesthetic of traditional dashboards in favor of a high-end, editorial approach to technical data. We are moving beyond a "Developer-First" tool into a "Developer-Elite" experience.

The system operates on the principle of **Organic Modularity**. While the underlying engine is a strict, mathematical grid, the visual layer is airy, sophisticated, and intentional. We achieve this by breaking the "template" look through:
*   **Intentional Asymmetry:** Using varying column widths to guide the eye.
*   **Tonal Architecture:** Defining structure through color shifts rather than physical lines.
*   **Typographic Authority:** Leveraging dramatic scale contrasts to create an information hierarchy that feels like a premium technical journal.

---

## 2. Color & Surface Philosophy
The palette is rooted in a professional, neutral foundation with a high-energy `primary` blue to denote action and intelligence.

### The "No-Line" Rule
To achieve a signature, premium feel, **1px solid borders for sectioning are strictly prohibited.** Structural boundaries must be defined solely through:
1.  **Background Shifts:** Placing a `surface-container-low` section against a `surface` background.
2.  **Tonal Transitions:** Using subtle shifts between `surface-bright` and `surface-dim`.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers—like stacked sheets of fine technical paper.
*   **Base:** `surface` (#f9f9fd)
*   **Layout Sections:** `surface-container-low` (#f3f3f7)
*   **Primary Cards:** `surface-container-lowest` (#ffffff) to create "pop" without shadows.
*   **Embedded Utilities:** `surface-container-high` (#e8e8ec) for sidebars or property panels.

### The "Glass & Gradient" Rule
Standard flat colors feel static. To inject "soul" into the technical framework:
*   **Signature CTAs:** Use a subtle linear gradient from `primary` (#003ec7) to `primary_container` (#0052ff) at a 135-degree angle.
*   **Floating Elements:** Overlays and dropdowns must use `surface-container-lowest` at 80% opacity with a `24px` backdrop-blur to create a "frosted glass" effect, allowing underlying data to bleed through softly.

---

## 3. Typography: The Narrative Scale
We use **Inter** as our primary sans-serif for its neutral, high-legibility character. The hierarchy is designed to provide "The Technical Curator" with a clear editorial voice.

*   **Display (lg/md/sm):** Used for high-level dashboard stats or hero headers. These should be set with tight letter-spacing (-0.02em) to feel authoritative.
*   **Headline & Title:** Use `headline-lg` (2rem) for major module titles. Ensure there is significant `16` (3.5rem) spacing above headlines to let the content breathe.
*   **Body:** `body-md` (0.875rem) is our workhorse. Use `on_surface_variant` (#434656) for secondary body text to reduce visual noise.
*   **Label:** `label-sm` (0.6875rem) should always be Uppercase with +0.05em tracking when used for metadata or category tags.

*Director's Note: Always pair a `display-lg` metric with a `label-md` descriptor. The extreme contrast in scale is what creates the "Editorial" feel.*

---

## 4. Elevation & Depth
We eschew "Material" style heavy shadows for **Tonal Layering**.

### The Layering Principle
Depth is achieved by stacking. Place a `surface-container-lowest` component (the "Paper") on top of a `surface-container` background (the "Desk"). This creates a natural lift that feels systematic and clean.

### Ambient Shadows
If a floating state is required (e.g., a dragged component):
*   **Shadow:** `0px 12px 32px rgba(26, 28, 31, 0.06)`.
*   The color is a tinted version of `on_surface` (#1a1c1f) at a very low opacity to mimic natural light.

### The "Ghost Border" Fallback
Where accessibility requires a container boundary:
*   **Rule:** Use `outline_variant` (#c3c5d9) at **15% opacity**. It should be felt, not seen. 100% opaque borders are forbidden as they "trap" the data.

---

## 5. Components

### Buttons & Actions
*   **Primary:** Gradient fill (`primary` to `primary_container`). Radius: `md` (0.375rem). Text: `on_primary` (#ffffff).
*   **Secondary:** Ghost style. No background. Use `primary` (#003ec7) for text. On hover, apply a `primary_fixed` (#dde1ff) background at 30% opacity.
*   **Tertiary:** `surface-container-high` background with `on_surface` text.

### Cards & Modular Containers
*   **Forbid Dividers:** Do not use lines to separate header from body. Use a `2.5` (0.5rem) spacing jump or a subtle background shift to `surface_container_low`.
*   **Corner Radius:** Use `lg` (0.5rem) for outer containers and `md` (0.375rem) for nested elements to create "nested curvature" harmony.

### Input Fields
*   **Default:** `surface_container_lowest` background with a `Ghost Border` (outline-variant at 20%).
*   **Focus:** Border opacity increases to 100% using the `primary` color. Add a `4px` outer glow using `primary_fixed` at 50% opacity.

### Lists & Data Tables
*   **Separation:** Use vertical white space `spacing-3` (0.6rem) instead of lines.
*   **Striping:** Use `surface_container_low` for even rows to maintain the "No-Line" rule.

---

## 6. Do's and Don'ts

### Do
*   **DO** use whitespace as a functional tool. If a module feels crowded, increase the padding to `8` (1.75rem) rather than adding a border.
*   **DO** use the `tertiary` (#952200) palette for high-attention technical warnings—it's more sophisticated than a standard red.
*   **DO** align all elements to the 0.2rem/0.4rem incremental scale to ensure mathematical harmony.

### Don't
*   **DON'T** use pure black (#000000) for text. Use `on_surface` (#1a1c1f) to maintain a premium, "ink-on-paper" look.
*   **DON'T** use the `full` (9999px) pill shape for buttons unless they are "Floating Action Buttons." Use the `md` or `lg` scale for standard modular components.
*   **DON'T** stack more than three layers of surface containers. If you need a fourth level of hierarchy, use a "Ghost Border" or a typographic change instead.
