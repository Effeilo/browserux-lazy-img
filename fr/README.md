[EN](../README.md) | **FR**

<div>
  <img src="https://browserux.com/img/logos/logo-browserux-lazy-img-300.png" alt="BrowserUX Lazy Img logo"/>
</div>

# BrowserUX Lazy Img

Un Web Component léger pour le chargement différé d'images avec loader intégré, fallback d'erreur et support de mise en page responsive, indépendant de tout framework ou bundler.

Il gère l'intégralité du cycle de vie du chargement d'image : fond de remplacement, spinner animé, fondu d'apparition au chargement, et fallback élégant en cas d'erreur, le tout encapsulé dans un seul élément personnalisé.

[![npm version](https://img.shields.io/npm/v/browserux-lazy-img.svg)](https://www.npmjs.com/package/browserux-lazy-img)

## Table des matières

- [Fonctionnalités](#fonctionnalités)
- [Fonctionnement](#fonctionnement)
- [Installation](#installation)
- [Utilisation](#utilisation)
- [Paramètres](#paramètres-de-browserux-lazy-img)
- [Slots](#slots)
- [CSS Parts](#css-parts)
- [Build & Développement](#build--développement)
- [Licence](#licence)

## Fonctionnalités

- 🖼️ Chargement différé des images via l'API native `IntersectionObserver`
- 🎯 Trois modes de déclenchement : immédiat, pleinement visible, ou décalage en pixels depuis le viewport
- ⏳ Spinner animé intégré avec couleur configurable
- 🔁 Transition en fondu au chargement de l'image
- 🧩 Loader personnalisé via `<slot name="loader">`
- ❌ Interface de fallback en cas d'erreur avec icône personnalisable via `<slot name="fallback">`
- 📐 Mise en page responsive par ratio d'aspect (attribut `responsive`)
- 🎨 Couleur de fond pendant le chargement (attribut `background`)
- 🌑 Encapsulation Shadow DOM (désactivable via `no-shadow`)
- ♿ Accessible : `role="img"`, `aria-label`, `role="status"` sur le loader
- ⚡ Hints `fetchpriority` et `decoding="async"` transmis à la balise `<img>` native
- 🧱 Agnostique de framework : fonctionne en HTML pur, React, Vue, Angular, etc.

## Fonctionnement

### Cycle de vie du chargement

1. Le composant s'affiche immédiatement avec un fond de remplacement et un spinner animé.
2. Un `IntersectionObserver` surveille la position de l'élément par rapport au viewport.
3. Lorsque la condition de déclenchement est remplie, le `src` de l'image est défini et le chargement commence.
4. Au chargement réussi, le spinner est masqué et l'image apparaît en fondu.
5. En cas d'erreur, l'image est masquée et une interface de fallback s'affiche.

### Modes de déclenchement

L'attribut `load-trigger` contrôle le moment où le chargement commence :

| Valeur      | Comportement                                                               |
| ----------- | -------------------------------------------------------------------------- |
| `auto`      | Charge dès que le composant est connecté au DOM (défaut)                   |
| `visible`   | Charge uniquement quand le composant est **entièrement** visible           |
| `200`       | Charge quand le composant passe à moins de **200px** du bord du viewport   |

### Mise en page responsive

Lorsque l'attribut `responsive` est présent, le composant utilise la technique `padding-bottom` pour maintenir le ratio d'aspect défini par `width` et `height`. Si aucune dimension n'est fournie, il utilise un ratio 16:9 (56,25 %) par défaut.

### Shadow DOM

Par défaut, les styles sont encapsulés dans un Shadow DOM. Ajoutez `no-shadow` pour rendre le composant dans le light DOM et lui appliquer du CSS global.

## Installation

```bash
npm install browserux-lazy-img
```

Ou via CDN :

```html
<script type="module" src="https://unpkg.com/browserux-lazy-img/dist/browserux-lazy-img.min.js"></script>
```

> Utilisez la version `.esm.js` pour une intégration via bundler (React, Vue, etc.), et la version `.min.js` pour une intégration directe en HTML via CDN.

## Utilisation

### Projet moderne avec bundler (Vite, Webpack, etc.)

1. Importez le composant dans votre fichier d'entrée :

```js
import 'browserux-lazy-img';
```

2. Utilisez-le dans votre HTML :

```html
<browserux-lazy-img
  src="/img/photo.jpg"
  alt="Un beau paysage"
  width="1200"
  height="630"
  responsive
></browserux-lazy-img>
```

### React / Next.js

1. Chargez le composant dynamiquement dans un `useEffect` :

```jsx
import { useEffect } from 'react';

useEffect(() => {
  import('browserux-lazy-img');
}, []);
```

2. Utilisez-le dans votre JSX :

```jsx
<browserux-lazy-img
  src="/img/photo.jpg"
  alt="Un beau paysage"
  width="1200"
  height="630"
  responsive
></browserux-lazy-img>
```

### Vue 3

1. Dans `main.js` ou `main.ts` :

```js
import 'browserux-lazy-img';
```

2. Utilisez-le comme une balise HTML native :

```html
<browserux-lazy-img
  src="/img/photo.jpg"
  alt="Un beau paysage"
  width="1200"
  height="630"
  responsive
></browserux-lazy-img>
```

### Angular

1. Dans `main.ts` :

```ts
import 'browserux-lazy-img';
```

2. Ajoutez `CUSTOM_ELEMENTS_SCHEMA` à votre `AppModule` :

```ts
import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

@NgModule({
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AppModule {}
```

### Intégration sans bundler / script global

1. Incluez directement le composant via CDN :

```html
<script type="module" src="https://unpkg.com/browserux-lazy-img/dist/browserux-lazy-img.min.js"></script>
```

2. Ajoutez la balise :

```html
<browserux-lazy-img
  src="/img/photo.jpg"
  alt="Un beau paysage"
  width="1200"
  height="630"
></browserux-lazy-img>
```

## Paramètres de `<browserux-lazy-img>`

### Attributs

| Attribut         | Type      | Défaut        | Description                                                                   |
| ---------------- | --------- | ------------- | ----------------------------------------------------------------------------- |
| `src`            | `string`  | —             | URL source de l'image                                                         |
| `alt`            | `string`  | `""`          | Texte alternatif de l'image (accessibilité)                                   |
| `width`          | `number`  | —             | Largeur de l'image en pixels (utilisée pour le calcul du ratio)               |
| `height`         | `number`  | —             | Hauteur de l'image en pixels (utilisée pour le calcul du ratio)               |
| `responsive`     | `boolean` | `false`       | Active la mise en page responsive par ratio d'aspect (nécessite `width` et `height`) |
| `background`     | `string`  | `transparent` | Couleur de fond pendant le chargement (ex. `#f0f0f0`)                         |
| `loader-color`   | `string`  | —             | Couleur du spinner SVG par défaut (ex. `#ffffff`)                             |
| `loader-delay`   | `number`  | `0`           | Durée minimale en ms d'affichage du loader avant de révéler l'image           |
| `load-trigger`   | `string`  | `auto`        | Déclencheur de chargement : `auto`, `visible`, ou un décalage en pixels (ex. `200`) |
| `fetch-priority` | `string`  | `auto`        | Hint `fetchpriority` natif : `auto`, `high` ou `low`                          |
| `no-shadow`      | `boolean` | `false`       | Désactive l'encapsulation Shadow DOM (rendu dans le light DOM)                |

#### Exemple

```html
<browserux-lazy-img
  src="/img/hero.jpg"
  alt="Image hero"
  width="1600"
  height="900"
  responsive
  background="#1a1a1a"
  loader-color="#ffffff"
  loader-delay="500"
  load-trigger="200"
  fetch-priority="high"
></browserux-lazy-img>
```

### Déclencheur de chargement (`load-trigger`)

L'attribut `load-trigger` accepte trois types de valeur :

#### `auto` (défaut)

L'image charge immédiatement dès que le composant est connecté au DOM, quelle que soit sa position dans le viewport.

```html
<browserux-lazy-img src="/img/photo.jpg" alt="Photo" load-trigger="auto"></browserux-lazy-img>
```

#### `visible`

L'image charge uniquement quand le composant est **entièrement visible** dans le viewport (seuil IntersectionObserver à `1.0`).

```html
<browserux-lazy-img src="/img/photo.jpg" alt="Photo" load-trigger="visible"></browserux-lazy-img>
```

#### Décalage en pixels (ex. `200`)

L'image commence à charger lorsque le composant passe à moins du nombre de pixels spécifié du bord du viewport. Accepte des valeurs positives (pré-chargement avant d'être visible) ou négatives (chargement après être partiellement visible).

```html
<browserux-lazy-img src="/img/photo.jpg" alt="Photo" load-trigger="200"></browserux-lazy-img>
```

### Délai du loader (`loader-delay`)

Par défaut, le spinner disparaît dès que l'image est prête. Si l'image charge très vite (ex. depuis le cache), le spinner peut clignoter brièvement de façon désagréable. `loader-delay` définit une **durée minimale d'affichage** du loader en millisecondes.

```html
<browserux-lazy-img
  src="/img/photo.jpg"
  alt="Photo"
  loader-delay="800"
></browserux-lazy-img>
```

Dans cet exemple, même si l'image charge en 50ms, le spinner restera visible pendant au moins 800ms avant de révéler l'image.

### Mise en page responsive (`responsive`)

Ajoutez l'attribut `responsive` pour que le composant occupe toute la largeur de son conteneur tout en maintenant le ratio d'aspect correct. Le ratio est calculé depuis `width` et `height`. Sans ces dimensions, un ratio 16:9 est utilisé par défaut.

```html
<browserux-lazy-img
  src="/img/banniere.jpg"
  alt="Bannière"
  width="1200"
  height="400"
  responsive
></browserux-lazy-img>
```

Sans `responsive`, le composant s'affiche aux dimensions fixes en pixels définies par `width` et `height`.

## Slots

### `loader`

Remplacez le spinner SVG animé par défaut par votre propre contenu de chargement.

```html
<browserux-lazy-img src="/img/photo.jpg" alt="Photo" width="800" height="600">
  <div slot="loader">Chargement…</div>
</browserux-lazy-img>
```

Ou avec un SVG personnalisé :

```html
<browserux-lazy-img src="/img/photo.jpg" alt="Photo" width="800" height="600">
  <svg slot="loader" viewBox="0 0 24 24" width="32" height="32">
    <circle cx="12" cy="12" r="10" stroke="orange" stroke-width="2" fill="none"/>
  </svg>
</browserux-lazy-img>
```

### `fallback`

Remplacez le fallback "Image not found" affiché par défaut quand l'image ne peut pas être chargée.

```html
<browserux-lazy-img src="/img/manquante.jpg" alt="Photo" width="800" height="600">
  <svg slot="fallback" viewBox="0 0 24 24" width="48" height="48">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/>
  </svg>
</browserux-lazy-img>
```

## CSS Parts

Lorsque le Shadow DOM est activé (par défaut), vous pouvez styliser les éléments internes depuis l'extérieur via `::part()`.

| Nom du part | Élément                     |
| ----------- | --------------------------- |
| `wrapper`   | Div conteneur externe       |
| `ratio`     | Div interne du ratio        |
| `img`       | L'élément `<img>`           |

#### Exemple

```css
browserux-lazy-img::part(img) {
  border-radius: 12px;
}

browserux-lazy-img::part(wrapper) {
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.15);
}
```

> `::part()` n'est pas disponible avec `no-shadow`. Dans ce cas, ciblez directement les classes internes : `.bux-lazy-images`, `.ratio-wrapper`, `.loader`, `.fallback`.

## Build & Développement

```bash
npm install
npm run build
```

Utilise TypeScript + Rollup pour générer :
- `dist/browserux-lazy-img.esm.js`
- `dist/browserux-lazy-img.umd.js`
- `dist/browserux-lazy-img.min.js`
- `dist/browserux-lazy-img.d.ts`

## Licence

Licence MIT. Libre d'utilisation, de modification et de distribution.
