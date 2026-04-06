# CSS Parts

When Shadow DOM is active (default), `<browserux-lazy-img>` exposes three internal elements via the CSS `::part()` pseudo-element. This allows external stylesheets to style shadow internals without disabling encapsulation.

---

## Available parts

| Part name | Internal element | Description |
|---|---|---|
| `wrapper` | `.bux-lazy-images` | Outer container div, holds background color, overflow, and dimensions |
| `ratio` | `.ratio-wrapper` | Inner aspect-ratio container, holds the loader and image absolutely |
| `img` | `<img>` | The image element itself |

---

## Usage

```css
/* Round the image corners */
browserux-lazy-img::part(wrapper) {
  border-radius: 12px;
  overflow: hidden;
}

/* Change object-fit on the internal img */
browserux-lazy-img::part(img) {
  object-fit: contain;
}
```

---

## Notes

- `::part()` selectors are only available when Shadow DOM is enabled (default behavior).
- In `no-shadow` mode, use regular class selectors targeting `.bux-lazy-images`, `.ratio-wrapper`, and `img` instead.
- Parts are set via `setAttribute('part', ...)` in the render method, they are always present when Shadow DOM is active.
