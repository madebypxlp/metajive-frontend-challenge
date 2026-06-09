# Development Notes

## Feature Requests Log

### Request #1 - Service Pattern & GSAP Animations

**Date:** June 8, 2026  
**Category:** Implementation  
**Status:** ✅ Completed

**Requirements:**

- Implement a service pattern for API management
- Add GSAP for scroll animations
- Create a reusable animation hook that:
  - Accepts multiple element refs
  - Applies fade-in animations
  - Uses timeline with stagger
  - Can be reused across the 3 block components (slider, text_image, three_up)
  - Pass headings and other elements to the hook

**Implementation:**

- Created `/services/posts.service.ts` - Service pattern for posts API
  - Singleton pattern
  - Type-safe with interfaces
  - Error handling
  - Clean API for fetching paginated posts
- Created `/hooks/useScrollFadeIn.ts` - Reusable scroll animation hook
  - Accepts array of refs
  - Configurable options (stagger, duration, yOffset, start, once)
  - Uses GSAP Timeline with ScrollTrigger
  - Simple fade-in with Y-axis movement
  - Proper cleanup on unmount
  - SSR-safe (checks for window)

**Dependencies Added:**

- gsap@3.15.0

**Notes:**

- Hook is designed for maximum reusability
- Can pass multiple elements from any component
- Timeline stagger creates sequential animation effect
- Component development left to developer

---

### Request #2 - Modularize GSAP Hook Interfaces

**Date:** June 9, 2026  
**Category:** Refactoring  
**Status:** ✅ Completed

**Requirements:**

- Move interface definitions from hook file to interfaces folder
- Maintain type imports and exports
- Keep consistent with project structure

**Implementation:**

- Created `/interfaces/scroll-animation.ts` - Extracted `UseScrollFadeInOptions` interface
  - Moved all interface definitions and documentation
  - Centralized animation-related types
- Updated `/hooks/useScrollFadeIn.ts`
  - Added import from `@/interfaces/scroll-animation`
  - Removed inline interface definition
  - No functional changes to the hook

**Dependencies Added:**

- None

**Notes:**

- Better organization following project conventions
- Interfaces now grouped with other type definitions (asset.ts, post.ts)
- Makes types easier to find and reuse across the codebase

---

### Request #3 - Create Button Molecule Component

**Date:** June 9, 2026  
**Category:** Implementation  
**Status:** ✅ Completed

**Requirements:**

- Create reusable Button molecule component
- Use discriminated union types with `as="a" | "button"`
- Support appropriate props for each variant (href for anchor, onClick for button)
- Accept children for button content
- Follow same pattern as Typography component

**Implementation:**

- Created `/components/molecules/button.tsx` - Reusable Button component
  - Discriminated union types: `ButtonAsButton | ButtonAsAnchor`
  - `as="button"` (default): supports onClick, type, disabled
  - `as="a"`: supports href, target, rel (with automatic noopener noreferrer for \_blank)
  - Variant system: primary (solid red), secondary (gray), outline (red border)
  - Size system: small, medium (default), large
  - Proper TypeScript constraints (href required for anchor, never allowed for button)
  - Accessible: aria-disabled for anchors, native disabled for buttons
  - Tailwind-based styling with hover states and transitions

**Dependencies Added:**

- None

**Notes:**

- Uses discriminated unions to prevent invalid prop combinations
- TypeScript prevents `<Button as="button" href="...">` (type error)
- Automatically adds `rel="noopener noreferrer"` for security when target="\_blank"
- Supports className override for custom styling
- No type assertions needed - fully type-safe

---

### Request #4 - Apply Grid System to Block Components

**Date:** June 9, 2026  
**Category:** Implementation  
**Status:** ✅ Completed

**Requirements:**

- Apply grid system to all section/block components for easier element positioning
- Use same grid structure as DevGrid (4 cols mobile, 12 cols desktop)
- Document how to use column spans in Tailwind

**Implementation:**

- Documentation provided for grid system usage
- Grid structure: `grid grid-cols-4 md:grid-cols-12 gap-x-4 md:gap-x-6`
- Column span utilities explained with examples

**Dependencies Added:**

- None

**Notes:**

- Consistent with existing DevGrid implementation
- Mobile-first approach (4 columns → 12 columns)
- Gap spacing matches design system (4px mobile, 6px desktop)

---

### Request #5 - Global Padding System for Sections

**Date:** June 9, 2026  
**Category:** Implementation  
**Status:** ✅ Completed

**Requirements:**

- Create global padding utilities for sections and content divs
- Responsive padding system across all breakpoints (sm, md, lg)
- Eliminate need to manually apply padding at each breakpoint
- Specific values:
  - Mobile (sm): section x=0 y=40px, content x=28px y=24px
  - Tablet (md): section x=0 y=64px, content x=46px y=40px
  - Desktop (lg): section x=85px y=96px, content x=100px y=56px

**Implementation:**

- Created `@utility section-padding` in globals.css
  - Applies vertical-only padding to section elements
  - Responsive: 4rem → 6.4rem → 9.6rem
- Created `@utility content-padding` in globals.css
  - Applies both horizontal and vertical padding to content containers
  - Responsive x: 2.8rem → 4.6rem → 10rem
  - Responsive y: 2.4rem → 4rem → 5.6rem
- Created `@utility column-gap-responsive` in globals.css
  - Responsive column gap for grid layouts
  - Values: 6.5rem (65px) → 8.5rem (85px) → 12rem (120px)

**Dependencies Added:**

- None

**Notes:**

- Simple usage: `<section className="section-padding">` and `<div className="content-padding">`
- For grids with column gaps: `<div className="grid column-gap-responsive">`
- Maintains consistent spacing across all block components
- Values converted to rem for consistency with project's 1rem = 10px setup

---

- Discriminated union types: `ButtonAsButton | ButtonAsAnchor`
- `as="button"` (default): supports onClick, type, disabled
- `as="a"`: supports href, target, rel (with automatic noopener noreferrer for \_blank)
- Variant system: primary (solid red), secondary (gray), outline (red border)
- Size system: small, medium (default), large
- Proper TypeScript constraints (href required for anchor, never allowed for button)
- Accessible: aria-disabled for anchors, native disabled for buttons
- Tailwind-based styling with hover states and transitions

**Dependencies Added:**

- None

**Notes:**

- Uses discriminated unions to prevent invalid prop combinations
- TypeScript prevents `<Button as="button" href="...">` (type error)
- Automatically adds `rel="noopener noreferrer"` for security when target="\_blank"
- Supports className override for custom styling
- No type assertions needed - fully type-safe

---

### Request #6 - Responsive Typography Utilities

**Date:** June 9, 2026  
**Category:** Implementation  
**Status:** ✅ Completed

**Requirements:**

- Make font-size utilities responsive across breakpoints
- text-xlarge should scale from 3.2rem to 3.6rem at 1024px
- text-large should scale from 2rem to 2.4rem at 1024px
- Automatic scaling without manual breakpoint classes

**Implementation:**

- Updated `@utility text-xlarge` in globals.css
  - Base: 3.2rem (32px)
  - Desktop (1024px+): 3.6rem (36px)
- Updated `@utility text-large` in globals.css
  - Base: 2rem (20px)
  - Desktop (1024px+): 2.4rem (24px)
- text-medium and text-small remain static across breakpoints

**Dependencies Added:**

- None

**Notes:**

- Simple usage: `<h2 className="text-xlarge">` automatically scales on desktop
- No need for manual `lg:` breakpoint classes
- Consistent with project's responsive design system
- Other utilities (text-medium, text-small) don't need scaling per design requirements

---
