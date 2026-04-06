# Attributs

Toute la configuration se fait via des attributs HTML. Aucun JavaScript n'est requis pour une utilisation basique.

---

## Attributs de l'image

| Attribut | Type | Défaut | Description |
|---|---|---|---|
| `src` | string | — |   URL de l'image source. Définie sur le `<img>` interne quand le chargement est déclenché |
| `alt` | string | `''` | Texte alternatif. Défini sur le `<img>` interne et utilisé comme `aria-label` sur le wrapper |
| `fetch-priority` | string | `auto` | Hint de priorité de récupération. Valeurs : `auto`, `high`, `low` |

---

## Attributs de mise en page

| Attribut | Type | Défaut | Description |
|---|---|---|---|
| `width` | nombre | — |   Largeur en pixels pour la mise en page fixe ; utilisé avec `height` pour calculer le ratio en mode responsive |
| `height` | nombre | — |   Hauteur en pixels pour la mise en page fixe ; utilisé avec `width` pour calculer le ratio en mode responsive |
| `responsive` | booléen | — |   Active la mise en page responsive avec ratio d'aspect via `padding-bottom` en pourcentage |

Quand ni `width` ni `height` n'est fourni, le composant utilise un ratio 16:9 (56,25%) dans les deux modes.

---

## Attributs de chargement

| Attribut | Type | Défaut | Description |
|---|---|---|---|
| `load-trigger` | string | `auto` | Contrôle quand le chargement est déclenché. Valeurs : `auto`, `visible`, ou une chaîne numérique en pixels |

| Valeur | Comportement |
|---|---|
| `auto` | Charge quand un pixel du composant entre dans le viewport |
| `visible` | Charge uniquement quand le composant est entièrement visible (threshold: 1.0) |
| `300` (nombre) | Charge quand le composant est à moins de 300px du viewport |

---

## Attributs du loader

| Attribut | Type | Défaut | Description |
|---|---|---|---|
| `background` | string | `transparent` | Couleur de fond affichée pendant le chargement (et utilisée dans le fallback d'erreur) |
| `loader-color` | string | — |   Couleur du spinner SVG par défaut et de l'icône de fallback. Toute valeur CSS valide |
| `loader-delay` | nombre | `0` | Temps minimum en ms avant de révéler l'image chargée, pour éviter le flash du spinner |

---

## Attributs de comportement

| Attribut | Type | Défaut | Description |
|---|---|---|---|
| `no-shadow` | booléen | — |   Désactive le Shadow DOM, rend dans le light DOM à la place |

`no-shadow` doit être défini avant que l'élément ne se connecte au DOM.
