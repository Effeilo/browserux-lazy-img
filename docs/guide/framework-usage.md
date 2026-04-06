# Framework usage

`<browserux-lazy-img>` is a standard Web Component and works in any framework environment.

---

## HTML (vanilla)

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

---

## React

```jsx
import 'browserux-lazy-img';

export function LazyImage({ src, alt }) {
  return (
    <browserux-lazy-img
      src={src}
      alt={alt}
      width="800"
      height="450"
      background="#e0e0e0"
      responsive
    />
  );
}
```

---

## Next.js 13+ (App Router)

```jsx
'use client';

import { useEffect } from 'react';

export default function LazyImage({ src, alt }) {
  useEffect(() => {
    import('browserux-lazy-img');
  }, []);

  return (
    <browserux-lazy-img src={src} alt={alt} width="800" height="450" responsive />
  );
}
```

Or with dynamic import in the Pages Router:

```js
import dynamic from 'next/dynamic';
const LazyImage = dynamic(() => import('./LazyImage'), { ssr: false });
```

---

## Vue 3

```js
// vite.config.ts
export default defineConfig({
  plugins: [
    vue({
      template: {
        compilerOptions: {
          isCustomElement: (tag) => tag === 'browserux-lazy-img',
        },
      },
    }),
  ],
});
```

```vue
<script setup>
import 'browserux-lazy-img';
</script>

<template>
  <browserux-lazy-img
    src="/images/photo.jpg"
    alt="A landscape"
    width="800"
    height="450"
    responsive
  />
</template>
```

---

## Nuxt 3

```vue
<template>
  <ClientOnly>
    <browserux-lazy-img src="/images/photo.jpg" alt="A landscape" responsive />
  </ClientOnly>
</template>

<script setup>
import 'browserux-lazy-img';
</script>
```

---

## Angular

```ts
import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';

@NgModule({
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class AppModule {}
```

```ts
import 'browserux-lazy-img';
```

```html
<browserux-lazy-img src="/images/photo.jpg" alt="A landscape" width="800" height="450"></browserux-lazy-img>
```

---

## Svelte

```svelte
<script>
  import 'browserux-lazy-img';
</script>

<browserux-lazy-img src="/images/photo.jpg" alt="A landscape" responsive />
```

---

## SvelteKit

```svelte
<script>
  import { onMount } from 'svelte';
  onMount(() => { import('browserux-lazy-img'); });
</script>

<browserux-lazy-img src="/images/photo.jpg" alt="A landscape" responsive />
```
