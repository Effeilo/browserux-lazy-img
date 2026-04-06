# Slots

`<browserux-lazy-img>` provides two named slots to replace default UI elements with custom content.

---

## Available slots

| Slot name | Location | Default content |
|---|---|---|
| `loader` | Loading state, shown while the image is being fetched | Built-in animated SVG spinner |
| `fallback` | Error state, shown inside the fallback when the image fails to load | Built-in broken-image SVG icon |

---

## `loader` slot

Replaces the default SVG spinner with custom content shown while the image loads:

```html
<browserux-lazy-img src="/images/photo.jpg" alt="...">
  <img slot="loader" src="/spinner.gif" alt="" width="40" height="40" />
</browserux-lazy-img>
```

```html
<browserux-lazy-img src="/images/photo.jpg" alt="...">
  <div slot="loader" class="my-spinner"></div>
</browserux-lazy-img>
```

The loader is hidden when the image finishes loading (or immediately after `loader-delay` if set).

---

## `fallback` slot

Replaces the default broken-image SVG icon inside the error state container:

```html
<browserux-lazy-img src="/broken-url.jpg" alt="...">
  <img slot="fallback" src="/icons/broken.svg" alt="" width="64" height="64" />
</browserux-lazy-img>
```

The "Image not found" text below the icon is always present and cannot be replaced via slot. The fallback background uses the `background` attribute color, or `#f0f0f0` if not set.

---

## Notes

- In `no-shadow` mode, slots are not used, the component renders a flat DOM tree directly.
- The `loader` slot is rendered inside the `.loader` container, which is centered in the image area.
- The `fallback` slot content is styled at `64×64px` by default via `::slotted(svg)`.
