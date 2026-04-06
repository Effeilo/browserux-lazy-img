[EN](../README.md) | **FR**

<div>
  <img src="https://browserux.com/img/logos/logo-browserux-lazy-img-300.png" alt="BrowserUX Lazy Img logo"/>
</div>

# BrowserUX Lazy Img

**Un Web Component moderne pour le chargement progressif et optimisé des images, basé sur l'API IntersectionObserver, l'attribut `<img loading="lazy">` et un contrôle fin du rendu.**

BrowserUX Lazy Img facilite la mise en place d'un système de chargement différé des images élégant, efficace et entièrement autonome. Il combine les fonctionnalités natives du navigateur comme `loading="lazy"` avec l'API `IntersectionObserver` pour déclencher intelligemment le chargement des images dès qu'elles entrent dans le viewport.

- [Site du projet](https://browserux.com/fr/lazy-img/)
- [Démo](https://browserux.com/fr/lazy-img/demo/)
- [Documentation](./docs/index.md)
- [Changelog](./CHANGELOG.md)

<br>

[![npm version](https://img.shields.io/npm/v/browserux-lazy-img.svg)](https://www.npmjs.com/package/browserux-lazy-img)
[![unpkg](https://img.shields.io/badge/CDN-unpkg-brightgreen)](https://unpkg.com/browserux-lazy-img/dist/browserux-lazy-img.min.js)

## Fonctionnalités

- 🔭 Lazy loading des images via IntersectionObserver
- 🎚 Trois modes de déclenchement : `auto`, `visible`, ou décalage en pixels
- ⏳ Spinner SVG animé avec couleur configurable
- 🌅 Transition de fondu `opacity` au chargement (0,4s)
- ⚡ Détection des images en cache pour un affichage instantané
- 🖼 Fallback d'erreur avec UI "Image not found"
- 🎛 Spinner personnalisé via `<slot name="loader">`
- 🔧 Icône de fallback personnalisée via `<slot name="fallback">`
- 📐 Mise en page responsive avec ratio d'aspect, sans décalage de mise en page
- 🎨 Exposition CSS `::part()` : `wrapper`, `ratio`, `img`
- 🧩 Shadow DOM optionnel, désactivable avec `no-shadow`

## Installation

```bash
npm install browserux-lazy-img
```

Ou via CDN :

```html
<script type="module" src="https://unpkg.com/browserux-lazy-img/dist/browserux-lazy-img.esm.js"></script>
```

## Utilisation

```js
import 'browserux-lazy-img';
```

```html
<browserux-lazy-img
  src="/images/photo.jpg"
  alt="Un paysage"
  width="800"
  height="450"
  background="#e0e0e0"
></browserux-lazy-img>
```

Mise en page responsive :

```html
<browserux-lazy-img
  src="/images/photo.jpg"
  alt="Un paysage"
  width="16"
  height="9"
  responsive
></browserux-lazy-img>
```

## Paramètres

| Paramètre | Type | Défaut | Description |
|---|---|---|---|
| `src` | Attribut | — |   URL de l'image source |
| `alt` | Attribut | `''` | Texte alternatif, utilisé sur `<img>` et comme `aria-label` |
| `width` | Attribut | — |   Largeur en px (mise en page fixe) ou numérateur du ratio (responsive) |
| `height` | Attribut | — |   Hauteur en px (mise en page fixe) ou dénominateur du ratio (responsive) |
| `responsive` | Attribut | — |   Active la mise en page responsive avec ratio d'aspect |
| `background` | Attribut | `transparent` | Couleur de fond affichée pendant le chargement |
| `loader-color` | Attribut | — |   Couleur du spinner et de l'icône de fallback |
| `loader-delay` | Attribut | `0` | Temps d'affichage minimum du spinner en ms |
| `load-trigger` | Attribut | `auto` | Déclenchement du chargement : `auto`, `visible`, ou un nombre en px (ex. `300`) |
| `fetch-priority` | Attribut | `auto` | Hint de priorité de récupération : `auto`, `high`, `low` |
| `no-shadow` | Attribut | — |   Désactive l'encapsulation Shadow DOM |
| `loader` | Slot | — |   Loader personnalisé affiché pendant le chargement de l'image |
| `fallback` | Slot | — |   Icône personnalisée affichée en cas d'erreur de chargement |
| `wrapper` | Part | — |   Conteneur externe, cibler avec `::part(wrapper)` |
| `ratio` | Part | — |   Wrapper interne avec ratio d'aspect, cibler avec `::part(ratio)` |
| `img` | Part | — |   L'élément `<img>`, cibler avec `::part(img)` |

## Documentation

Pour la documentation complète, voir [docs/index.md](docs/index.md).

### Guide

- [Introduction](docs/guide/introduction.md) : ce que fait le composant, quand l'utiliser, fonctionnalités
- [Démarrage](docs/guide/getting-started.md) : installation via npm ou CDN, usage de base
- [Fonctionnement](docs/guide/how-it-works.md) : IntersectionObserver, flux de chargement, modes de mise en page
- [Utilisation avec les frameworks](docs/guide/framework-usage.md) : React, Vue, Angular, Svelte, Next.js, Nuxt
- [Personnalisation](docs/guide/customization.md) : couleur du spinner, fond, slots, `::part()`, `no-shadow`

### Référence

- [Attributs](docs/reference/attributes.md) : tous les attributs HTML avec types et valeurs par défaut
- [Slots](docs/reference/slots.md) : slots nommés `loader` et `fallback`
- [Parts](docs/reference/parts.md) : sélecteurs CSS `::part()` pour styliser le Shadow DOM
- [Utilitaires](docs/reference/utils.md) : `parseOptionalInt`, `parseDelay`, `isNumeric`

### Référence complémentaire

- [Compatibilité](docs/compatibility.md) : support navigateur, compatibilité frameworks, formats de build
- [Contribuer](docs/contributing.md) : signaler un bug, suggérer une amélioration, soumettre une PR

## Licence

MIT © 2026 [Effeilo](https://github.com/Effeilo)
