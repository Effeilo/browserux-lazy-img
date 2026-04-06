# Compatibility

---

## Environment requirements

| Environment | Minimum version | Reason |
|---|---|---|
| Node.js | 18+ | Required for npm-based projects |
| Browser | See table below | Custom Elements v1, Shadow DOM, IntersectionObserver |

---

## Browser support

`<browserux-lazy-img>` uses standard Web Components APIs and the IntersectionObserver API. All are broadly supported in modern browsers.

| Feature | Chrome | Firefox | Safari | Edge |
|---|---|---|---|---|
| Custom Elements v1 | 67+ | 63+ | 10.1+ | 79+ |
| Shadow DOM v1 | 53+ | 63+ | 10+ | 79+ |
| IntersectionObserver | 58+ | 55+ | 12.1+ | 16+ |
| `::part()` selectors | 73+ | 72+ | 13.1+ | 79+ |
| `fetchpriority` on `<img>` | 102+ | 132+ | 17.2+ | 102+ |

### Notes on IntersectionObserver

- All `load-trigger` modes (`auto`, `visible`, pixel offset) rely on IntersectionObserver.
- IntersectionObserver is supported in all modern browsers. No polyfill is needed for current browser targets.

### Notes on `fetchpriority`

- The `fetch-priority` attribute maps to the native `fetchpriority` hint on `<img>`.
- In browsers that do not support it, the attribute is silently ignored, it has no effect on functionality.

---

## Framework compatibility

| Framework | Status | Notes |
|---|---|---|
| HTML vanilla | Supported | Direct `<script type="module">` or CDN |
| React 17+ | Supported | Import in client components only |
| Next.js 13+ | Supported | Use `'use client'` or dynamic import with `ssr: false` |
| Vue 3 | Supported | Add to `isCustomElement` in Vite config |
| Nuxt 3 | Supported | Use `<ClientOnly>` or client-side plugin |
| Angular 14+ | Supported | Add `CUSTOM_ELEMENTS_SCHEMA` to module |
| Svelte | Supported | Import in component script |
| SvelteKit | Supported | Import in `onMount` only |

See [Framework usage](guide/framework-usage.md) for implementation details.

---

## Build output formats

| File | Format | Use case |
|---|---|---|
| `browserux-lazy-img.esm.js` | ES Module | Bundler projects (Vite, Webpack, Rollup) |
| `browserux-lazy-img.umd.js` | UMD | Legacy script tags, CommonJS environments |
| `browserux-lazy-img.min.js` | UMD minified | CDN usage, production without bundler |
| `browserux-lazy-img.d.ts` | TypeScript | Type-checked projects |

The ESM bundle is the default export (the `"module"` field in `package.json`).

---

## Dependencies

`browserux-lazy-img` has no runtime dependencies. It is a self-contained Web Component compiled from TypeScript with Rollup.

Build dependencies:

| Package | Role |
|---|---|
| [rollup](https://rollupjs.org/) | Module bundler |
| [typescript](https://www.typescriptlang.org/) | TypeScript compiler |
| [@rollup/plugin-typescript](https://github.com/rollup/plugins) | TypeScript plugin for Rollup |
| [@rollup/plugin-node-resolve](https://github.com/rollup/plugins) | Node module resolution |
| [@rollup/plugin-terser](https://github.com/rollup/plugins) | Minification |
| [rollup-plugin-dts](https://github.com/Swatinem/rollup-plugin-dts) | TypeScript declaration bundling |
