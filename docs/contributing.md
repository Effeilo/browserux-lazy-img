# Contributing

Contributions are welcome. Whether you want to report a bug, suggest an improvement, or submit a pull request, feel free to participate.

---

## Reporting an issue

Open an issue on the GitHub repository to:

- Report a bug or unexpected behavior.
- Suggest an improvement or new feature.
- Discuss an idea before submitting a pull request.

When reporting a bug, include:

- Your browser and version
- Your Node.js version (`node -v`) if applicable
- The framework or environment used (React, Vue, vanilla HTML, etc.)
- Whether you are using `no-shadow` mode
- The `load-trigger` value used (`auto`, `visible`, or pixel offset)
- The error message and console output if applicable
- A minimal reproduction (CodePen, StackBlitz, or a minimal HTML file)

---

## Submitting a pull request

1. Fork the repository.
2. Create a dedicated branch:

```bash
git checkout -b my-change
```

3. Make your changes.
4. Build the package to verify output:

```bash
npm run build
```

5. Commit with a clear message:

```bash
git commit -m "Fix: description of the change"
```

6. Push the branch and open a pull request on GitHub.

---

## Running locally

```bash
# Install dependencies
npm install

# Build all output formats (ESM, UMD, minified, .d.ts)
npm run build
```

---

## Good practices

- Stay within the focused scope of the component: lazy-loading images with IntersectionObserver.
- Only change what is necessary. Targeted changes are easier to review.
- Test in Chrome, Firefox, and Safari, IntersectionObserver behavior can differ slightly.
- Verify the loading flow for all three `load-trigger` modes: `auto`, `visible`, and pixel offset.
- Verify that the error fallback displays correctly in both Shadow DOM and `no-shadow` modes.
- Confirm that the IntersectionObserver is disconnected on `disconnectedCallback`.
- Confirm that cached images are detected and displayed immediately without the fade delay.
- Consult the [changelog](../CHANGELOG.md) to understand the history of past decisions.

---

## Project structure

```
├── dist/                       compiled output
│   ├── browserux-lazy-img.esm.js
│   ├── browserux-lazy-img.umd.js
│   ├── browserux-lazy-img.min.js
│   └── browserux-lazy-img.d.ts
├── src/
│   ├── index.ts                package entry point, defines the custom element
│   └── browserux-lazy-images/
│       ├── BrowserUXLazyImages.ts   main Web Component class
│       ├── types.ts                 ImageAttributes interface, LoadTrigger type
│       └── utils.ts                 parseOptionalInt, parseDelay, isNumeric
├── docs/                       English documentation
├── fr/docs/                    French documentation
├── rollup.config.mjs
├── tsconfig.json
└── package.json
```

---

## Acknowledgements

`browserux-lazy-img` is built with:

- [TypeScript](https://www.typescriptlang.org/), typed language and compiler
- [Rollup](https://rollupjs.org/), module bundler
- The [Web Components](https://developer.mozilla.org/en-US/docs/Web/API/Web_components) standard, Custom Elements and Shadow DOM
- The [IntersectionObserver API](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API), viewport-based lazy loading
