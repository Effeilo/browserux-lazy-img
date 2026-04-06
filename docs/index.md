# browserux-lazy-img

`<browserux-lazy-img>` is a zero-dependency Web Component that lazy-loads images using the IntersectionObserver API. It handles loading state with a spinner, smooth fade-in on reveal, error fallback, responsive aspect-ratio layout, and configurable trigger distance, with no JavaScript required from the consumer.

---

## Documentation

### Guide

- [Introduction](guide/introduction.md), what the component does, when to use it, features overview
- [Getting started](guide/getting-started.md), installation via npm or CDN, basic usage
- [How it works](guide/how-it-works.md), IntersectionObserver, loading flow, error handling
- [Framework usage](guide/framework-usage.md), React, Vue, Angular, Svelte, Next.js, Nuxt
- [Customization](guide/customization.md), spinner color, background, layout, CSS `::part()`, slots

### Reference

- [Attributes](reference/attributes.md), all HTML attributes with types and defaults
- [Slots](reference/slots.md), `loader` and `fallback` named slots
- [Parts](reference/parts.md), CSS `::part()` selectors for Shadow DOM styling
- [Utilities](reference/utils.md), exported utility functions

### Other

- [Compatibility](compatibility.md), browser and framework support matrix
- [Contributing](contributing.md), how to report issues and submit pull requests
- [Changelog](../CHANGELOG.md)

---

## Quick example

```html
<script type="module" src="browserux-lazy-img.esm.js"></script>

<browserux-lazy-img
  src="/images/photo.jpg"
  alt="A landscape"
  width="800"
  height="450"
  background="#e0e0e0"
></browserux-lazy-img>
```
