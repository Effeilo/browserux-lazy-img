# Démarrage

## Installation

```bash
npm install browserux-lazy-img
```

---

## Enregistrer le composant

### Option 1, Import ES module

```js
import 'browserux-lazy-img';
```

### Option 2, CDN (sans étape de build)

```html
<script type="module" src="https://unpkg.com/browserux-lazy-img/dist/browserux-lazy-img.esm.js"></script>
```

---

## Utilisation minimale

```html
<browserux-lazy-img src="/images/photo.jpg" alt="Description"></browserux-lazy-img>
```

Le composant charge l'image quand elle entre dans le viewport. Aucune dimension n'est requise, un ratio 16:9 est utilisé par défaut.

---

## Dimensions fixes

```html
<browserux-lazy-img
  src="/images/photo.jpg"
  alt="Un paysage"
  width="800"
  height="450"
  background="#e0e0e0"
></browserux-lazy-img>
```

Le composant réserve exactement `800×450px` pendant le chargement, évitant les décalages de mise en page.

---

## Mise en page responsive

```html
<browserux-lazy-img
  src="/images/photo.jpg"
  alt="Un paysage"
  width="16"
  height="9"
  responsive
></browserux-lazy-img>
```

Avec `responsive`, le composant utilise `padding-bottom` pour maintenir le ratio d'aspect calculé à partir de `width` et `height`. L'image occupe 100% de la largeur de son conteneur.

---

## Contrôler le déclenchement du chargement

```html
<!-- Chargement dès qu'un pixel entre dans le viewport (défaut) -->
<browserux-lazy-img src="..." load-trigger="auto"></browserux-lazy-img>

<!-- Chargement uniquement quand l'image est entièrement visible -->
<browserux-lazy-img src="..." load-trigger="visible"></browserux-lazy-img>

<!-- Chargement quand l'image est à moins de 300px du viewport -->
<browserux-lazy-img src="..." load-trigger="300"></browserux-lazy-img>
```

---

## Couleur du spinner personnalisée

```html
<browserux-lazy-img
  src="/images/photo.jpg"
  loader-color="#3498db"
  loader-delay="500"
></browserux-lazy-img>
```

`loader-delay` garantit que le spinner reste visible au moins 500ms, évitant un flash quand les images sont en cache ou se chargent très rapidement.
