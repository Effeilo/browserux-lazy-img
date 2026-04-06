# browserux-lazy-img

`<browserux-lazy-img>` est un Web Component sans dépendance qui charge les images en lazy loading via l'API IntersectionObserver. Il gère l'état de chargement avec un spinner, un fondu doux à l'affichage, un fallback en cas d'erreur, une mise en page responsive avec ratio d'aspect, et une distance de déclenchement configurable, sans JavaScript requis côté consommateur.

---

## Documentation

### Guide

- [Introduction](guide/introduction.md), ce que fait le composant, quand l'utiliser, fonctionnalités
- [Démarrage](guide/getting-started.md), installation via npm ou CDN, usage de base
- [Fonctionnement](guide/how-it-works.md), IntersectionObserver, flux de chargement, gestion des erreurs
- [Utilisation avec les frameworks](guide/framework-usage.md), React, Vue, Angular, Svelte, Next.js, Nuxt
- [Personnalisation](guide/customization.md), couleur du spinner, fond, mise en page, `::part()`, slots

### Référence

- [Attributs](reference/attributes.md), tous les attributs HTML avec types et valeurs par défaut
- [Slots](reference/slots.md), slots nommés `loader` et `fallback`
- [Parts](reference/parts.md), sélecteurs CSS `::part()` pour styliser le Shadow DOM
- [Utilitaires](reference/utils.md), fonctions utilitaires exportées

### Autres

- [Compatibilité](compatibility.md), matrice de support navigateurs et frameworks
- [Contribuer](contributing.md), signaler des problèmes et soumettre des pull requests
- [Changelog](../../CHANGELOG.md)

---

## Exemple rapide

```html
<script type="module" src="browserux-lazy-img.esm.js"></script>

<browserux-lazy-img
  src="/images/photo.jpg"
  alt="Un paysage"
  width="800"
  height="450"
  background="#e0e0e0"
></browserux-lazy-img>
```
