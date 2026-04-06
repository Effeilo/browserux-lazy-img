# Customization

## Background placeholder color

Set a background color that fills the image area while loading:

```html
<browserux-lazy-img src="..." background="#e0e0e0"></browserux-lazy-img>
<browserux-lazy-img src="..." background="rgba(0,0,0,0.05)"></browserux-lazy-img>
```

The same color is used as the fallback background if the image fails to load.

---

## Spinner color

Control the color of the default SVG spinner with `loader-color`:

```html
<browserux-lazy-img src="..." loader-color="#3498db"></browserux-lazy-img>
```

The same color is used for the fallback broken-image icon.

---

## Loader delay

Set a minimum time in milliseconds that the spinner remains visible before the image is revealed:

```html
<browserux-lazy-img src="..." loader-delay="800"></browserux-lazy-img>
```

Default: `0` (no enforced delay). Useful to avoid a spinner flash when images load near-instantly or from cache.

---

## Custom loader slot

Replace the default spinner with any element using `<slot name="loader">`:

```html
<browserux-lazy-img src="/images/photo.jpg" alt="...">
  <img slot="loader" src="/spinner.gif" alt="" width="40" height="40" />
</browserux-lazy-img>
```

```html
<browserux-lazy-img src="/images/photo.jpg" alt="...">
  <svg slot="loader" width="48" height="48" viewBox="0 0 24 24">
    <!-- your custom spinner SVG -->
  </svg>
</browserux-lazy-img>
```

---

## Custom fallback slot

Replace the default broken-image icon with `<slot name="fallback">`:

```html
<browserux-lazy-img src="/broken-url.jpg" alt="...">
  <img slot="fallback" src="/icons/broken.svg" alt="" width="64" height="64" />
</browserux-lazy-img>
```

The fallback slot is rendered inside the error state container. The "Image not found" text is always shown below it.

---

## CSS `::part()` selectors (Shadow DOM)

When Shadow DOM is active (default), use `::part()` to style internal elements from outside:

```css
/* Style the outer wrapper */
browserux-lazy-img::part(wrapper) {
  border-radius: 8px;
  overflow: hidden;
}

/* Style the inner ratio container */
browserux-lazy-img::part(ratio) {
  /* custom ratio wrapper styles */
}

/* Style the internal <img> after it loads */
browserux-lazy-img::part(img) {
  object-fit: contain;
}
```

Available parts:

| Part | Element | Description |
|---|---|---|
| `wrapper` | `.bux-lazy-images` | Outer container div |
| `ratio` | `.ratio-wrapper` | Aspect-ratio inner wrapper |
| `img` | `<img>` | The image element |

---

## No-shadow mode

Disable Shadow DOM to allow global stylesheets to target internal elements directly:

```html
<browserux-lazy-img src="..." no-shadow></browserux-lazy-img>
```

```css
/* Global CSS targeting the light DOM internals */
.bux-lazy-images {
  border-radius: 8px;
}

.bux-lazy-images img.loaded {
  object-fit: contain;
}
```

Must be set before the element connects to the DOM. `::part()` selectors are not available in this mode.
