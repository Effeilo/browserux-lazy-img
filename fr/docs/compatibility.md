# Compatibilité

---

## Prérequis d'environnement

| Environnement | Version minimale | Raison |
|---|---|---|
| Node.js | 18+ | Requis pour les projets basés sur npm |
| Navigateur | Voir tableau ci-dessous | Custom Elements v1, Shadow DOM, IntersectionObserver |

---

## Support navigateur

`<browserux-lazy-img>` utilise les APIs Web Components standards et l'API IntersectionObserver. Toutes sont largement supportées dans les navigateurs modernes.

| Fonctionnalité | Chrome | Firefox | Safari | Edge |
|---|---|---|---|---|
| Custom Elements v1 | 67+ | 63+ | 10.1+ | 79+ |
| Shadow DOM v1 | 53+ | 63+ | 10+ | 79+ |
| IntersectionObserver | 58+ | 55+ | 12.1+ | 16+ |
| Sélecteurs `::part()` | 73+ | 72+ | 13.1+ | 79+ |
| `fetchpriority` sur `<img>` | 102+ | 132+ | 17.2+ | 102+ |

### Notes sur IntersectionObserver

- Tous les modes de `load-trigger` (`auto`, `visible`, décalage en pixels) reposent sur IntersectionObserver.
- IntersectionObserver est supporté dans tous les navigateurs modernes. Aucun polyfill n'est nécessaire pour les cibles navigateurs actuelles.

### Notes sur `fetchpriority`

- L'attribut `fetch-priority` correspond au hint natif `fetchpriority` sur `<img>`.
- Dans les navigateurs qui ne le supportent pas, l'attribut est silencieusement ignoré, cela n'a aucun effet sur les fonctionnalités.

---

## Compatibilité frameworks

| Framework | Statut | Notes |
|---|---|---|
| HTML vanilla | Supporté | `<script type="module">` direct ou CDN |
| React 17+ | Supporté | Importer dans les composants client uniquement |
| Next.js 13+ | Supporté | Utiliser `'use client'` ou import dynamique avec `ssr: false` |
| Vue 3 | Supporté | Ajouter à `isCustomElement` dans la config Vite |
| Nuxt 3 | Supporté | Utiliser `<ClientOnly>` ou plugin côté client |
| Angular 14+ | Supporté | Ajouter `CUSTOM_ELEMENTS_SCHEMA` au module |
| Svelte | Supporté | Importer dans le script du composant |
| SvelteKit | Supporté | Importer dans `onMount` uniquement |

Voir [Utilisation avec les frameworks](guide/framework-usage.md) pour les détails d'implémentation.

---

## Formats de build disponibles

| Fichier | Format | Cas d'usage |
|---|---|---|
| `browserux-lazy-img.esm.js` | ES Module | Projets avec bundler (Vite, Webpack, Rollup) |
| `browserux-lazy-img.umd.js` | UMD | Balises script legacy, environnements CommonJS |
| `browserux-lazy-img.min.js` | UMD minifié | Usage CDN, production sans bundler |
| `browserux-lazy-img.d.ts` | TypeScript | Projets avec vérification de types |

Le bundle ESM est l'export par défaut (champ `"module"` dans `package.json`).

---

## Dépendances

`browserux-lazy-img` n'a aucune dépendance à l'exécution. C'est un Web Component autonome compilé depuis TypeScript avec Rollup.

Dépendances de compilation :

| Package | Rôle |
|---|---|
| [rollup](https://rollupjs.org/) | Bundler de modules |
| [typescript](https://www.typescriptlang.org/) | Compilateur TypeScript |
| [@rollup/plugin-typescript](https://github.com/rollup/plugins) | Plugin TypeScript pour Rollup |
| [@rollup/plugin-node-resolve](https://github.com/rollup/plugins) | Résolution des modules Node |
| [@rollup/plugin-terser](https://github.com/rollup/plugins) | Minification |
| [rollup-plugin-dts](https://github.com/Swatinem/rollup-plugin-dts) | Bundling des déclarations TypeScript |
