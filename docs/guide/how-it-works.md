# How it works

## Rendering

When the component connects to the DOM (`connectedCallback`), it renders its internal structure:

1. A `.bux-lazy-images` outer wrapper with `role="img"` and `aria-label` set from the `alt` attribute.
2. A `.ratio-wrapper` inner div that either holds fixed pixel dimensions or a `padding-bottom` percentage for responsive layout.
3. A `.loader` div (`role="status"`, `aria-live="polite"`) containing either the default SVG spinner or the `<slot name="loader">` content.
4. An `<img>` element with `opacity: 0`, `decoding="async"`, `loading="lazy"`, and `fetchpriority` set from `fetch-priority`.

The `<img>` has no `src` at this point, it is set later when loading is triggered.

---

## IntersectionObserver

After rendering, `requestAnimationFrame` schedules the observer setup. An `IntersectionObserver` is created with parameters derived from `load-trigger`:

| `load-trigger` value | Observer config | Effect |
|---|---|---|
| `auto` (default) | `threshold: 0`, `rootMargin: '0px'` | Loads when any pixel enters the viewport |
| `visible` | `threshold: 1.0`, `rootMargin: '0px'` | Loads when the image is fully visible |
| Number (e.g. `300`) | `threshold: 0`, `rootMargin: '300px'` | Loads when within 300px of the viewport |

Once the element intersects, the observer disconnects and `loadImage()` is called.

---

## Loading flow

1. The `src` attribute is set on the internal `<img>`.
2. **Cached image**, if `img.complete && naturalHeight !== 0`, the image is already in the browser cache. `finish()` is called immediately.
3. **Fresh load**, `onload` and `onerror` callbacks are registered.

### `finish()`

- Calculates elapsed time since load start.
- If `loader-delay` is longer than elapsed, waits the remaining time.
- Adds the `.loaded` class to the `<img>`, triggering the `opacity: 0 → 1` fade-in transition.
- Hides the loader element.

### `onerror`

- Hides the loader.
- Hides the `<img>`.
- Appends a `.fallback` div containing a broken-image SVG icon and "Image not found" text.
- The `<slot name="fallback">` inside the fallback div allows custom fallback icons.

---

## Layout modes

### Fixed layout

When `width` and `height` are provided without `responsive`, the outer wrapper is sized to exactly `width × height` pixels.

### Responsive layout

When `responsive` is present, the outer wrapper is `width: 100%`. The ratio wrapper uses `padding-bottom: (height / width) * 100%` to enforce the aspect ratio. This is the standard CSS aspect-ratio trick, the container reserves vertical space proportional to its width.

**Default ratio:** if no `width` or `height` is provided, `56.25%` (16:9) is used.

---

## Shadow DOM

By default, the component uses Shadow DOM. The internal `<img>`, outer wrapper, and ratio wrapper are exposed via `::part()` selectors for external styling:

- `::part(wrapper)`, the `.bux-lazy-images` outer div
- `::part(ratio)`, the `.ratio-wrapper` inner div
- `::part(img)`, the `<img>` element

### no-shadow mode

Adding `no-shadow` renders the component into the light DOM. Your global stylesheets can target `.bux-lazy-images`, `.loader`, and `img` directly. Must be set before the element connects to the DOM.

---

## Cleanup

When the component disconnects from the DOM (`disconnectedCallback`), the IntersectionObserver is disconnected to prevent memory leaks.
