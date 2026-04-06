# Introduction

## Ce que fait le composant

`<browserux-lazy-img>` est un Web Component qui encapsule un élément `<img>` natif et diffère son chargement jusqu'à ce qu'il s'approche du viewport. Pendant le chargement de l'image, un spinner est affiché. Quand l'image est chargée, elle apparaît avec un fondu doux. En cas d'échec de chargement, une interface de fallback est affichée.

Tout le comportement est piloté par des attributs HTML, aucune configuration JavaScript n'est requise.

---

## Quand l'utiliser

- Vous avez des pages avec de nombreuses images et souhaitez éviter de les charger toutes d'emblée.
- Vous voulez un lazy loader clé en main qui gère automatiquement l'état de chargement et les erreurs.
- Vous souhaitez contrôler la distance de déclenchement du chargement par image.
- Vous avez besoin de placeholders responsive avec ratio d'aspect pour éviter les décalages de mise en page.

---

## Ce qu'il ne fait pas

- Il ne gère pas les srcsets d'images ni les éléments `<picture>`.
- Il ne dispatche pas d'événements personnalisés.
- Il ne gère pas l'optimisation ou la conversion de formats d'images, utilisez un outil de build pour cela.

---

## Fonctionnalités

- Lazy loading des images via IntersectionObserver
- Trois modes de déclenchement : `auto`, `visible`, ou décalage en pixels
- Spinner SVG animé avec couleur configurable
- Transition de fondu `opacity` (0,4s)
- Temps de chargement minimum via `loader-delay` pour éviter le flash du spinner
- Fallback d'erreur avec UI "Image not found"
- Spinner personnalisé via `<slot name="loader">`
- Icône de fallback personnalisée via `<slot name="fallback">`
- Mise en page responsive avec ratio d'aspect (sans décalage de mise en page)
- Mise en page fixe en pixels
- Ratio 16:9 par défaut si aucune dimension n'est fournie
- Support du hint `fetchpriority`
- `decoding="async"` et `loading="lazy"` sur le `<img>` interne
- Shadow DOM avec exposition `::part()` pour le stylage profond
- Mode `no-shadow` pour l'accès aux feuilles de style globales
- Détection des images en cache pour un affichage instantané
- Nettoyage de l'IntersectionObserver à la déconnexion
- Aucune dépendance à l'exécution
