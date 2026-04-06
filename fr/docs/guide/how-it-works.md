# Fonctionnement

## Rendu

Quand le composant se connecte au DOM (`connectedCallback`), il rend sa structure interne :

1. Un wrapper externe `.bux-lazy-images` avec `role="img"` et `aria-label` défini depuis l'attribut `alt`.
2. Un div interne `.ratio-wrapper` qui contient soit des dimensions fixes en pixels, soit un `padding-bottom` en pourcentage pour la mise en page responsive.
3. Un div `.loader` (`role="status"`, `aria-live="polite"`) contenant soit le spinner SVG par défaut, soit le contenu de `<slot name="loader">`.
4. Un élément `<img>` avec `opacity: 0`, `decoding="async"`, `loading="lazy"`, et `fetchpriority` défini depuis `fetch-priority`.

Le `<img>` n'a pas de `src` à ce stade, il est défini plus tard quand le chargement est déclenché.

---

## IntersectionObserver

Après le rendu, `requestAnimationFrame` planifie la configuration de l'observer. Un `IntersectionObserver` est créé avec des paramètres dérivés de `load-trigger` :

| Valeur de `load-trigger` | Config de l'observer | Effet |
|---|---|---|
| `auto` (défaut) | `threshold: 0`, `rootMargin: '0px'` | Charge quand un pixel entre dans le viewport |
| `visible` | `threshold: 1.0`, `rootMargin: '0px'` | Charge quand l'image est entièrement visible |
| Nombre (ex. `300`) | `threshold: 0`, `rootMargin: '300px'` | Charge quand l'image est à 300px du viewport |

Une fois l'élément intersecté, l'observer se déconnecte et `loadImage()` est appelée.

---

## Flux de chargement

1. L'attribut `src` est défini sur le `<img>` interne.
2. **Image en cache**, si `img.complete && naturalHeight !== 0`, l'image est déjà dans le cache navigateur. `finish()` est appelé immédiatement.
3. **Nouveau chargement**, les callbacks `onload` et `onerror` sont enregistrés.

### `finish()`

- Calcule le temps écoulé depuis le début du chargement.
- Si `loader-delay` est supérieur au temps écoulé, attend la durée restante.
- Ajoute la classe `.loaded` au `<img>`, déclenchant la transition `opacity: 0 → 1`.
- Masque l'élément loader.

### `onerror`

- Masque le loader.
- Masque le `<img>`.
- Ajoute un div `.fallback` contenant une icône SVG image cassée et le texte "Image not found".
- Le `<slot name="fallback">` dans le div de fallback permet des icônes personnalisées.

---

## Modes de mise en page

### Mise en page fixe

Quand `width` et `height` sont fournis sans `responsive`, le wrapper externe est dimensionné exactement à `width × height` pixels.

### Mise en page responsive

Quand `responsive` est présent, le wrapper externe est `width: 100%`. Le ratio wrapper utilise `padding-bottom: (height / width) * 100%` pour maintenir le ratio d'aspect. C'est la technique CSS standard, le conteneur réserve un espace vertical proportionnel à sa largeur.

**Ratio par défaut :** si ni `width` ni `height` n'est fourni, `56.25%` (16:9) est utilisé.

---

## Shadow DOM

Par défaut, le composant utilise le Shadow DOM. Le `<img>` interne, le wrapper externe et le ratio wrapper sont exposés via les sélecteurs `::part()` pour un stylage externe :

- `::part(wrapper)`, le div externe `.bux-lazy-images`
- `::part(ratio)`, le div interne `.ratio-wrapper`
- `::part(img)`, l'élément `<img>`

### Mode no-shadow

L'ajout de `no-shadow` rend le composant dans le light DOM. Vos feuilles de style globales peuvent cibler directement `.bux-lazy-images`, `.loader` et `img`. Doit être défini avant que l'élément ne se connecte au DOM.

---

## Nettoyage

Quand le composant se déconnecte du DOM (`disconnectedCallback`), l'IntersectionObserver est déconnecté pour éviter les fuites mémoire.
