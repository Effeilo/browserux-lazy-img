**EN** | [FR](./fr/README.md)

<div>
  <img src="https://browserux.com/img/logos/logo-browserux-lazy-img-300.png" alt="BrowserUX Lazy Img logo"/>
</div>

# BrowserUX Lazy Img

**A modern Web Component for progressive and optimized image loading, built on the IntersectionObserver API, the `<img loading="lazy">` attribute, and fine-tuned rendering control.**

BrowserUX Lazy Img makes it easy to implement a sleek, efficient, and fully autonomous lazy-loading system for images. It combines native browser features like `loading="lazy"` with the `IntersectionObserver` API to intelligently trigger image loading as soon as they enter the viewport.

- [Project website](https://browserux.com/lazy-img/)
- [Demo](https://browseruxcss.com/lazy-img/demo/)
- [Documentation](./docs/index.md)
- [Changelog](./CHANGELOG.md)

<br>

[![npm version](https://img.shields.io/npm/v/browserux-lazy-img.svg)](https://www.npmjs.com/package/browserux-lazy-img)
[![unpkg](https://img.shields.io/badge/CDN-unpkg-brightgreen)](https://unpkg.com/browserux-lazy-img/dist/browserux-lazy-img.min.js)

## Features

- 🔭 Lazy-loads images via IntersectionObserver
- 🎚 Three loading trigger modes: `auto`, `visible`, or pixel offset
- ⏳ Animated SVG spinner with configurable color
- 🌅 Smooth `opacity` fade-in transition on load (0.4s)
- ⚡ Cached image detection for instant display
- 🖼 Error fallback with "Image not found" UI
- 🎛 Custom spinner via `<slot name="loader">`
- 🔧 Custom fallback icon via `<slot name="fallback">`
- 📐 Responsive aspect-ratio layout, no layout shift
- 🎨 CSS `::part()` exposure: `wrapper`, `ratio`, `img`
- 🧩 Optional Shadow DOM, disable with `no-shadow`

## Installation

```bash
npm install browserux-lazy-img
```

Or via CDN:

```html
<script type="module" src="https://unpkg.com/browserux-lazy-img/dist/browserux-lazy-img.esm.js"></script>
```

## Usage

```js
import 'browserux-lazy-img';
```

```html
<browserux-lazy-img
  src="/images/photo.jpg"
  alt="A landscape"
  width="800"
  height="450"
  background="#e0e0e0"
></browserux-lazy-img>
```

Responsive layout:

```html
<browserux-lazy-img
  src="/images/photo.jpg"
  alt="A landscape"
  width="16"
  height="9"
  responsive
></browserux-lazy-img>
```

## Parameters

| Parameter | Type | Default | Description |
|---|---|---|---|
| `src` | Attribute | — |   Image source URL |
| `alt` | Attribute | `''` | Alternative text, used on `<img>` and as `aria-label` |
| `width` | Attribute | — |   Width in px (fixed layout) or ratio numerator (responsive) |
| `height` | Attribute | — |   Height in px (fixed layout) or ratio denominator (responsive) |
| `responsive` | Attribute | — |   Enable responsive aspect-ratio layout |
| `background` | Attribute | `transparent` | Background color shown while loading |
| `loader-color` | Attribute | — |   Spinner and fallback icon color |
| `loader-delay` | Attribute | `0` | Minimum spinner display time in ms |
| `load-trigger` | Attribute | `auto` | Loading trigger: `auto`, `visible`, or a px number (e.g. `300`) |
| `fetch-priority` | Attribute | `auto` | Fetch priority hint: `auto`, `high`, `low` |
| `no-shadow` | Attribute | — |   Disable Shadow DOM encapsulation |
| `loader` | Slot | — |   Custom loader shown while the image loads |
| `fallback` | Slot | — |   Custom icon shown on image load error |
| `wrapper` | Part | — |   Outer container, target with `::part(wrapper)` |
| `ratio` | Part | — |   Aspect-ratio inner wrapper, target with `::part(ratio)` |
| `img` | Part | — |   The `<img>` element, target with `::part(img)` |

## Documentation

For detailed documentation, see [docs/index.md](docs/index.md).

### Guide

- [Introduction](docs/guide/introduction.md) : what it does, when to use it, features overview
- [Getting started](docs/guide/getting-started.md) : installation via npm or CDN, basic usage
- [How it works](docs/guide/how-it-works.md) : IntersectionObserver, loading flow, layout modes
- [Framework usage](docs/guide/framework-usage.md) : React, Vue, Angular, Svelte, Next.js, Nuxt
- [Customization](docs/guide/customization.md) : spinner color, background, slots, `::part()`, `no-shadow`

### Reference

- [Attributes](docs/reference/attributes.md) : all HTML attributes with types and defaults
- [Slots](docs/reference/slots.md) : `loader` and `fallback` named slots
- [Parts](docs/reference/parts.md) : CSS `::part()` selectors for Shadow DOM styling
- [Utilities](docs/reference/utils.md) : `parseOptionalInt`, `parseDelay`, `isNumeric`

### Additional reference

- [Compatibility](docs/compatibility.md) : browser support, framework compatibility, build formats
- [Contributing](docs/contributing.md) : report a bug, suggest an improvement, submit a PR

## License

MIT © 2026 [Effeilo](https://github.com/Effeilo)
