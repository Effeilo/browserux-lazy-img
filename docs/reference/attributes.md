# Attributes

All configuration is done via HTML attributes. No JavaScript is required for basic usage.

---

## Image attributes

| Attribute | Type | Default | Description |
|---|---|---|---|
| `src` | string | — |   Image source URL. Set on the internal `<img>` when loading is triggered |
| `alt` | string | `''` | Alternative text. Set on the internal `<img>` and used as `aria-label` on the wrapper |
| `fetch-priority` | string | `auto` | Fetch priority hint. Values: `auto`, `high`, `low` |

---

## Layout attributes

| Attribute | Type | Default | Description |
|---|---|---|---|
| `width` | number | — |   Width in pixels for fixed layout; used with `height` to compute ratio for responsive layout |
| `height` | number | — |   Height in pixels for fixed layout; used with `width` to compute ratio for responsive layout |
| `responsive` | boolean | — |   Enables responsive aspect-ratio layout via `padding-bottom` percentage |

When neither `width` nor `height` is provided, the component falls back to a 16:9 ratio (56.25%) in both fixed and responsive modes.

---

## Loading attributes

| Attribute | Type | Default | Description |
|---|---|---|---|
| `load-trigger` | string | `auto` | Controls when loading is triggered. Values: `auto`, `visible`, or a numeric pixel string |

| Value | Behavior |
|---|---|
| `auto` | Loads when any pixel of the component enters the viewport |
| `visible` | Loads only when the component is fully visible (threshold: 1.0) |
| `300` (number) | Loads when the component is within 300px of the viewport |

---

## Loader attributes

| Attribute | Type | Default | Description |
|---|---|---|---|
| `background` | string | `transparent` | Background color shown while loading (and used in error fallback) |
| `loader-color` | string | — |   Color of the default SVG spinner and fallback icon. Any valid CSS color |
| `loader-delay` | number | `0` | Minimum time in ms before revealing the loaded image, to prevent spinner flash |

---

## Behavior attributes

| Attribute | Type | Default | Description |
|---|---|---|---|
| `no-shadow` | boolean | — |   Disables Shadow DOM, renders into light DOM instead |

`no-shadow` must be set before the element connects to the DOM.
