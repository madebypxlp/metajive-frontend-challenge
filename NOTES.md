# NOTES.md

## Time-box

There may have been some room for interpretation in the timing guidance, and looking back, I should have clarified whether the 3–4 hours were meant as a strict time-box or as an estimate for the core scope. The main deliverables were completed within that window, but I continued into polish, code-quality improvements, and the optional animation bonus because I wanted to deliver something more refined.

In a real engagement, I would be more explicit about scope: ship the core deliverables first, document the remaining refinements as follow-up work, and align before spending extra time on nice-to-have improvements.



---

## AI tool usage

I used **Cursor** (Claude Sonnet) as an active pair-programmer throughout this
challenge. The workflow was collaborative: I directed decisions, reviewed every
diff, and course-corrected when the output didn't match the Figma or my intent.

Areas where AI was most useful:

- **Boilerplate scaffolding** — generating the initial `.tsx` / `.module.scss` /
  `.interface.ts` file trios for each block.
- **SCSS refactoring** — bulk conversion of `rem` → `px`, extracting design
  tokens into `_variables.scss`, and switching `@use` to `as *`.
- **Swiper debugging** — the AI helped me read the Swiper source to diagnose
  the minimum-slide-count constraint for `loop` + `centeredSlides` (see below).
- **Animation implementation** — CSS keyframe wiring and the
  `useSectionReveal` hook.

Areas where I overrode AI suggestions or had to push back:

- The `BlockShell` restructuring (panel wrapping container, not the other way
  around) — the AI's first two attempts kept the wrong nesting order, which
  broke the full-width panel at mobile/tablet.
- Button equal-width alignment — several approaches were proposed before
  settling on CSS Grid `max-content` columns instead of hard-coded `px` widths.
- Slider configuration — multiple iterations were required because the AI's
  initial Swiper config didn't account for the loop clone behaviour.

I can explain and walk through every line submitted.

---

## Architecture decisions

### Generic components

I created three reusable generic components:

- **`BlockShell`** — wraps every block in a `<section>` and handles two layout
  variants: `plain` (content in the grid container) and `panel` (a full-width
  rounded card that contains the grid container inside it). The panel variant
  spans the full viewport width at mobile/tablet and gains `margin-inline` only
  at 1440px for the floating-card effect from Figma.
- **`Button`** — renders either a `<button>` or an `<a>` depending on whether
  `href` is provided. Handles `disabled` correctly for both: `<button>` gets
  the `disabled` attribute; `<a>` gets `href={undefined}` and `aria-disabled`
  so it is not navigable.
- **`ResponsiveImage`** — a thin wrapper around `next/image` for consistent
  `width: 100%` / `object-fit: cover` sizing.

### Styling

- **SCSS modules** for component-scoped styles, coexisting with Tailwind utility
  classes for global resets and the `container` utility.
- **`styles/_variables.scss`** for all design tokens (colours, gradients).
  Imported with `@use ... as *` so variables are available without a namespace
  prefix (`$color-bg` not `variables.$color-bg`).
- **Mobile-first** media queries throughout.

### TypeScript

Strict interfaces for every component and every data shape. The `Post`
interface was extended with a `url` field so post cards could be wrapped in
proper `<a>` links.

---

## Technical difficulties

### Swiper loop mode minimum-slide constraint

Swiper's `loop` + `centeredSlides` + `slidesPerView="auto"` combination requires
`total_slides >= slidesPerView + slidesPerGroup + 1` to generate enough clone
nodes internally. With only 3 slides Swiper silently broke (no next-slide
visible, infinite loop failed). The fix was to programmatically duplicate the
`slides` array until it met the threshold (`MIN_LOOP_SLIDES = 4`), without
changing the Swiper configuration:

```ts
const copies = Math.ceil(MIN_LOOP_SLIDES / slides.length)
const displaySlides = copies > 1
  ? Array.from({ length: copies }).flatMap(() => slides)
  : slides
```

### `BlockShell` full-width panel

The initial implementation had `.container` wrapping `.panel`, which meant the
panel background was constrained to the grid width. Reversing the nesting
(`.panel` wraps `.container`) let the background span the full viewport while
keeping content aligned to the grid columns.

### `text_image` image at 768px

At the 768px breakpoint the image column is shorter than the text column because
the image has a fixed `1:1` aspect ratio. The fix was to apply
`align-items: stretch` on the grid and `aspect-ratio: unset` on the image
container exclusively for the `768px–1023px` range, so the image stretches to
fill the content height. Above 1024px the image is naturally taller than the
text, so no override is needed.

---

## Trade-offs

| Decision | Why |
| --- | --- |
| Slide duplication at data level | Simpler than patching Swiper internals; acceptable because the dataset is small and static. |
| Silent `catch` in `loadMore` | Keeps the button available for retry without needing a dedicated error UI. In production I'd show a toast or inline error. |
| Fixed `url` slugs in mock data | The API route doesn't return real URLs; I added a `url` field to the `Post` interface and used placeholder paths (`/posts/:id`). A real CMS would provide these. |
| `next/image` `width`/`height` as hints | The image component uses `width: 100%` in CSS so the layout dimensions are controlled by the stylesheet, not the props. The props satisfy Next.js's required attributes and set the intrinsic size for `srcset` generation. |
| No Vitest tests written | The load-more logic was the highest-value test target (per the README). Given the time already spent I chose not to add tests; see "What I'd do next". |

---

## Animation approach

The README lists GSAP, Motion, and Framer Motion as options. I chose **none of
them** deliberately:

- The animations implemented (scroll reveal, shimmer skeleton, image zoom, button
  hover, slider arrow nudge, post card entrance) are all achievable with CSS
  keyframes, CSS transitions, and the native `IntersectionObserver` API.
- Adding a library like GSAP for this scope would have been over-engineering —
  an additional ~70 kB (GSAP core) for effects that ship in ~30 lines of CSS.
- The native approach also has zero hydration overhead and works even before
  React finishes mounting.

All animations respect `prefers-reduced-motion`. Where motion is the primary
effect (scroll reveal, post entrance, shimmer, image zoom) they are gated inside
`@media (prefers-reduced-motion: no-preference)`. Static fallbacks (skeleton
placeholder background, immediate element visibility) are always present.

The shared `useSectionReveal` hook (a one-file `IntersectionObserver` wrapper)
applies scroll-triggered entrances to all three blocks without duplicating logic.

---

## Accessibility notes

- Semantic HTML throughout: `<section>`, `<header>`, `<h2>`, `<article>`,
  `<figure>`, `<ul role="list">`, `<hr>`.
- Slider controls have `aria-label="Next slide"` / `"Previous slide"`.
- Skeleton cards have `aria-hidden="true"` so screen readers skip them.
- `Button` with `href` and `disabled` sets `aria-disabled` and removes `href`
  so it is not focusable or navigable.
- Post cards are wrapped in `<a>` links; the image `alt` text and heading
  provide the accessible label for the link.

---

## What I'd do next

- **Tests** — unit tests for the `loadMore` logic (mock `fetch`, assert state
  transitions for loading / appending / `hasMore: false`).
- **Error state** — surface a user-facing message when the `loadMore` fetch
  fails instead of silently swallowing the error.
- **Image optimisation** — configure `next/image` `sizes` prop per breakpoint
  so the browser fetches appropriately sized images rather than the full
  resolution at every viewport.
- **Skeleton dimensions** — the skeleton cards approximate the real card
  dimensions; a more precise implementation would derive heights from computed
  layout values to eliminate any layout shift on replacement.
- **Real post URLs** — the `url` field currently points to non-existent routes.
  Connecting to a real CMS (or adding stub pages) would complete the link flow.
- **Keyboard navigation for the slider** — the custom arrow buttons are
  keyboard-accessible, but adding left/right arrow key support on the Swiper
  element itself would improve the experience.
