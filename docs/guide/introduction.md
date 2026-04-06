# Introduction

## What it does

`<browserux-lazy-img>` is a Web Component that wraps a native `<img>` element and defers loading it until it approaches the viewport. While the image is loading, a spinner is shown. When the image loads, it fades in smoothly. If loading fails, a fallback UI is displayed.

All behaviour is driven by HTML attributes, no JavaScript setup is required.

---

## When to use it

- You have pages with multiple images and want to avoid loading them all upfront.
- You want a plug-and-play lazy loader that handles loading state and error state automatically.
- You want to control loading trigger distance per image.
- You need responsive aspect-ratio placeholders that prevent layout shift.

---

## What it does not do

- It does not manage image srcsets or `<picture>` elements.
- It does not dispatch custom events.
- It does not manage image optimization or format conversion, use a build tool for that.

---

## Features

- Lazy-loads images via IntersectionObserver
- Three loading trigger modes: `auto`, `visible`, or pixel offset
- Animated SVG spinner with configurable color
- Smooth `opacity` fade-in transition (0.4s)
- Minimum loader display time via `loader-delay` to prevent spinner flash
- Error fallback with "Image not found" UI
- Custom spinner via `<slot name="loader">`
- Custom fallback icon via `<slot name="fallback">`
- Responsive aspect-ratio layout (no layout shift)
- Fixed pixel layout
- Default 16:9 ratio when no dimensions are provided
- `fetchpriority` hint support
- `decoding="async"` and `loading="lazy"` on the internal `<img>`
- Shadow DOM with `::part()` exposure for deep styling
- `no-shadow` mode for global stylesheet access
- Cached image detection for instant display
- IntersectionObserver cleanup on disconnect
- No runtime dependencies
