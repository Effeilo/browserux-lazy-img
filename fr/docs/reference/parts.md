# Parts CSS

Quand le Shadow DOM est actif (défaut), `<browserux-lazy-img>` expose trois éléments internes via le pseudo-élément CSS `::part()`. Cela permet aux feuilles de style externes de styliser les éléments internes du shadow sans désactiver l'encapsulation.

---

## Parts disponibles

| Nom du part | Élément interne | Description |
|---|---|---|
| `wrapper` | `.bux-lazy-images` | Div conteneur externe, contient la couleur de fond, l'overflow et les dimensions |
| `ratio` | `.ratio-wrapper` | Conteneur interne avec ratio d'aspect, contient le loader et l'image en position absolue |
| `img` | `<img>` | L'élément image lui-même |

---

## Utilisation

```css
/* Arrondir les coins de l'image */
browserux-lazy-img::part(wrapper) {
  border-radius: 12px;
  overflow: hidden;
}

/* Modifier l'object-fit du <img> interne */
browserux-lazy-img::part(img) {
  object-fit: contain;
}
```

---

## Notes

- Les sélecteurs `::part()` ne sont disponibles que quand le Shadow DOM est actif (comportement par défaut).
- En mode `no-shadow`, utilisez des sélecteurs de classe classiques ciblant `.bux-lazy-images`, `.ratio-wrapper` et `img` à la place.
- Les parts sont définis via `setAttribute('part', ...)` dans la méthode de rendu, ils sont toujours présents quand le Shadow DOM est actif.
