[EN](../CHANGELOG.md) | **FR**

<div>
  <img src="https://browserux.com/img/logos/logo-browserux-lazy-img-300.png" alt="BrowserUX Lazy Img logo"/>
</div>

# 📦 CHANGELOG

Toutes les modifications notables apportées à ce projet sont documentées dans ce fichier.

Ce changelog suit les principes de [Keep a Changelog](https://keepachangelog.com/fr/1.0.0/)
et respecte le [Semantic Versioning (SemVer)](https://semver.org/).

---

<br>

## [1.1.0] – 2026-03-29

### ♿ Accessibilité

- Ajout de `role="img"` et `aria-label` sur l'élément wrapper externe
- Ajout de `role="status"`, `aria-label="Loading image"` et `aria-live="polite"` sur le conteneur du loader

### 🐛 Corrections de bugs

- Correction du fallback d'erreur qui ne s'affichait pas en mode `no-shadow` — la requête DOM dans `onerror` était codée en dur sur `this.shadowRoot`, elle utilise désormais correctement la référence `root` résolue (shadow ou light DOM)

### 🔧 Build

- Correction du script build dans `package.json` : `"build": "tsc"` remplacé par `"build": "rollup -c"` — les fichiers dist (ESM, UMD, minifié) sont générés par Rollup et non par le compilateur TypeScript seul
- Correction du nom de la variable globale UMD dans `rollup.config.mjs` : `BrowserUXPWAUI` remplacé par `BrowserUXLazyImg`
- Déplacement de tous les outils de build (`rollup`, `typescript`, plugins) de `dependencies` vers `devDependencies`

### 🏷️ Nommage

- Renommage de la balise custom element de `<browserux-lazy-images>` en `<browserux-lazy-img>` pour cohérence avec le nom du package npm

<br>

---

<br>

## [1.0.0] – 2026-03-01

### 🚀 Version stable initiale

#### ✨ Fonctionnalités principales

- Web Component universel pour le chargement différé d'images avec IntersectionObserver
- Trois modes de déclenchement via `load-trigger` : `auto`, `visible`, ou décalage en pixels
- Spinner SVG animé avec couleur configurable (`loader-color`)
- Transition en fondu lors du chargement de l'image
- Durée minimale d'affichage du loader via `loader-delay` pour éviter le clignotement
- Gestion des erreurs avec interface de fallback ("Image not found") en cas d'échec
- Détection du cache navigateur (`img.complete && naturalHeight !== 0`) pour un affichage instantané
- Encapsulation Shadow DOM (désactivable via `no-shadow`)
- Aucune dépendance externe

#### 🎨 Personnalisation

- Couleur de fond de remplacement via l'attribut `background`
- Loader personnalisé via `<slot name="loader">`
- Icône de fallback personnalisée via `<slot name="fallback">`
- Exposition CSS via `::part()` : `wrapper`, `ratio`, `img`

#### 📐 Mise en page

- Mise en page responsive par ratio d'aspect via l'attribut `responsive`
- Dimensions fixes en pixels via les attributs `width` et `height`
- Ratio 16:9 par défaut quand aucune dimension n'est fournie

#### ⚡ Performance

- Hint `fetchpriority` transmis à la balise `<img>` native via l'attribut `fetch-priority`
- `decoding="async"` et `loading="lazy"` définis sur l'élément `<img>` interne

<br>

---

<br>
