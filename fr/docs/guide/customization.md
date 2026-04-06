# Personnalisation

## Couleur de fond du placeholder

Définissez une couleur de fond qui remplit la zone de l'image pendant le chargement :

```html
<browserux-lazy-img src="..." background="#e0e0e0"></browserux-lazy-img>
<browserux-lazy-img src="..." background="rgba(0,0,0,0.05)"></browserux-lazy-img>
```

La même couleur est utilisée comme fond du fallback si l'image échoue à charger.

---

## Couleur du spinner

Contrôlez la couleur du spinner SVG par défaut avec `loader-color` :

```html
<browserux-lazy-img src="..." loader-color="#3498db"></browserux-lazy-img>
```

La même couleur est utilisée pour l'icône de fallback image cassée.

---

## Délai du loader

Définissez un temps minimum en millisecondes pendant lequel le spinner reste visible avant que l'image soit révélée :

```html
<browserux-lazy-img src="..." loader-delay="800"></browserux-lazy-img>
```

Défaut : `0` (pas de délai imposé). Utile pour éviter un flash du spinner quand les images se chargent quasi-instantanément ou depuis le cache.

---

## Slot loader personnalisé

Remplacez le spinner par défaut avec n'importe quel élément via `<slot name="loader">` :

```html
<browserux-lazy-img src="/images/photo.jpg" alt="...">
  <img slot="loader" src="/spinner.gif" alt="" width="40" height="40" />
</browserux-lazy-img>
```

```html
<browserux-lazy-img src="/images/photo.jpg" alt="...">
  <svg slot="loader" width="48" height="48" viewBox="0 0 24 24">
    <!-- votre spinner SVG personnalisé -->
  </svg>
</browserux-lazy-img>
```

---

## Slot fallback personnalisé

Remplacez l'icône image cassée par défaut avec `<slot name="fallback">` :

```html
<browserux-lazy-img src="/url-cassee.jpg" alt="...">
  <img slot="fallback" src="/icons/broken.svg" alt="" width="64" height="64" />
</browserux-lazy-img>
```

Le slot fallback est rendu dans le conteneur de l'état d'erreur. Le texte "Image not found" est toujours affiché en dessous.

---

## Sélecteurs CSS `::part()` (Shadow DOM)

Quand le Shadow DOM est actif (défaut), utilisez `::part()` pour styliser les éléments internes depuis l'extérieur :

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

Parts disponibles :

| Part | Élément | Description |
|---|---|---|
| `wrapper` | `.bux-lazy-images` | Div conteneur externe |
| `ratio` | `.ratio-wrapper` | Wrapper interne avec ratio d'aspect |
| `img` | `<img>` | L'élément image |

---

## Mode no-shadow

Désactivez le Shadow DOM pour permettre aux feuilles de style globales de cibler les éléments internes directement :

```html
<browserux-lazy-img src="..." no-shadow></browserux-lazy-img>
```

```css
/* CSS global ciblant les éléments internes du light DOM */
.bux-lazy-images {
  border-radius: 8px;
}

.bux-lazy-images img.loaded {
  object-fit: contain;
}
```

Doit être défini avant que l'élément ne se connecte au DOM. Les sélecteurs `::part()` ne sont pas disponibles dans ce mode.
