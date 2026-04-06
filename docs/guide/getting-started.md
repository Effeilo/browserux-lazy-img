# Getting started

## Installation

```bash
npm install browserux-lazy-img
```

---

## Register the component

### Option 1, ES module import

```js
import 'browserux-lazy-img';
```

### Option 2, CDN (no build step)

```html
<script type="module" src="https://unpkg.com/browserux-lazy-img/dist/browserux-lazy-img.esm.js"></script>
```

---

## Minimal usage

```html
<browserux-lazy-img src="/images/photo.jpg" alt="Description"></browserux-lazy-img>
```

The component loads the image when it enters the viewport. No dimensions are required, a 16:9 ratio is used as default.

---

## Fixed dimensions

```html
<browserux-lazy-img
  src="/images/photo.jpg"
  alt="A landscape photo"
  width="800"
  height="450"
  background="#e0e0e0"
></browserux-lazy-img>
```

The component reserves exactly `800×450px` during loading, preventing layout shift.

---

## Responsive layout

```html
<browserux-lazy-img
  src="/images/photo.jpg"
  alt="A landscape photo"
  width="16"
  height="9"
  responsive
></browserux-lazy-img>
```

With `responsive`, the component uses `padding-bottom` to maintain the aspect ratio calculated from `width` and `height`. The image fills 100% of its container width.

---

## Controlling the loading trigger

```html
<!-- Load when any pixel of the image enters the viewport (default) -->
<browserux-lazy-img src="..." load-trigger="auto"></browserux-lazy-img>

<!-- Load only when the image is fully visible -->
<browserux-lazy-img src="..." load-trigger="visible"></browserux-lazy-img>

<!-- Load when the image is within 300px of the viewport -->
<browserux-lazy-img src="..." load-trigger="300"></browserux-lazy-img>
```

---

## Custom spinner color

```html
<browserux-lazy-img
  src="/images/photo.jpg"
  loader-color="#3498db"
  loader-delay="500"
></browserux-lazy-img>
```

`loader-delay` ensures the spinner stays visible for at least 500ms, preventing a flash when images are cached or load fast.
