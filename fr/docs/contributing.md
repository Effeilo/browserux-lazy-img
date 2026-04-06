# Contribuer

Les contributions sont les bienvenues. Que vous souhaitiez signaler un bug, suggérer une amélioration ou soumettre une pull request, n'hésitez pas à participer.

---

## Signaler un problème

Ouvrez une issue sur le dépôt GitHub pour :

- Signaler un bug ou un comportement inattendu.
- Suggérer une amélioration ou une nouvelle fonctionnalité.
- Discuter d'une idée avant de soumettre une pull request.

Lors du signalement d'un bug, précisez :

- Votre navigateur et sa version
- Votre version de Node.js (`node -v`) si applicable
- Le framework ou l'environnement utilisé (React, Vue, HTML vanilla, etc.)
- Si vous utilisez le mode `no-shadow`
- La valeur de `load-trigger` utilisée (`auto`, `visible`, ou décalage en pixels)
- Le message d'erreur et la sortie console si applicable
- Une reproduction minimale (CodePen, StackBlitz ou un fichier HTML minimal)

---

## Soumettre une pull request

1. Forkez le dépôt.
2. Créez une branche dédiée :

```bash
git checkout -b ma-proposition
```

3. Effectuez vos modifications.
4. Compilez le package pour vérifier la sortie :

```bash
npm run build
```

5. Committez avec un message clair :

```bash
git commit -m "Fix: description de la modification"
```

6. Poussez la branche et ouvrez une pull request sur GitHub.

---

## Exécuter en local

```bash
# Installer les dépendances
npm install

# Compiler tous les formats de sortie (ESM, UMD, minifié, .d.ts)
npm run build
```

---

## Bonnes pratiques

- Restez fidèle au périmètre focalisé du composant : lazy loading d'images via IntersectionObserver.
- Ne modifiez que ce qui est nécessaire. Les changements ciblés sont plus faciles à relire.
- Testez dans Chrome, Firefox et Safari, le comportement d'IntersectionObserver peut légèrement différer.
- Vérifiez le flux de chargement pour les trois modes de `load-trigger` : `auto`, `visible` et décalage en pixels.
- Vérifiez que le fallback d'erreur s'affiche correctement en mode Shadow DOM et en mode `no-shadow`.
- Confirmez que l'IntersectionObserver est déconnecté dans `disconnectedCallback`.
- Confirmez que les images en cache sont détectées et affichées immédiatement sans délai de fondu.
- Consultez le [changelog](../../CHANGELOG.md) pour comprendre l'historique des décisions.

---

## Structure du projet

```
├── dist/                       sortie compilée
│   ├── browserux-lazy-img.esm.js
│   ├── browserux-lazy-img.umd.js
│   ├── browserux-lazy-img.min.js
│   └── browserux-lazy-img.d.ts
├── src/
│   ├── index.ts                point d'entrée, définit l'élément personnalisé
│   └── browserux-lazy-images/
│       ├── BrowserUXLazyImages.ts   classe principale du Web Component
│       ├── types.ts                 interface ImageAttributes, type LoadTrigger
│       └── utils.ts                 parseOptionalInt, parseDelay, isNumeric
├── docs/                       documentation en anglais
├── fr/docs/                    documentation en français
├── rollup.config.mjs
├── tsconfig.json
└── package.json
```

---

## Remerciements

`browserux-lazy-img` est construit avec :

- [TypeScript](https://www.typescriptlang.org/), langage typé et compilateur
- [Rollup](https://rollupjs.org/), bundler de modules
- Le standard [Web Components](https://developer.mozilla.org/fr/docs/Web/API/Web_components), Custom Elements et Shadow DOM
- L'[API IntersectionObserver](https://developer.mozilla.org/fr/docs/Web/API/Intersection_Observer_API), lazy loading basé sur le viewport
