# Utilitaires

`browserux-lazy-img` exporte trois fonctions utilitaires utilisées en interne par le composant. Elles sont disponibles pour un usage externe si nécessaire.

---

## `parseOptionalInt()`

**Fichier :** `src/browserux-lazy-images/utils.ts`

Parse une valeur d'attribut string en entier, ou retourne `null` si la valeur est absente ou n'est pas un nombre valide.

### Signature

```ts
function parseOptionalInt(value: string | null): number | null
```

### Exemple

```js
import { parseOptionalInt } from 'browserux-lazy-img';

parseOptionalInt('800');   // → 800
parseOptionalInt(null);    // → null
parseOptionalInt('');      // → null
parseOptionalInt('abc');   // → null
```

---

## `parseDelay()`

**Fichier :** `src/browserux-lazy-images/utils.ts`

Parse une valeur d'attribut string en délai en millisecondes. Retourne `0` si la valeur est invalide.

### Signature

```ts
function parseDelay(value: string | null): number
```

### Exemple

```js
import { parseDelay } from 'browserux-lazy-img';

parseDelay('500');   // → 500
parseDelay(null);    // → 0
parseDelay('abc');   // → 0
```

---

## `isNumeric()`

**Fichier :** `src/browserux-lazy-images/utils.ts`

Vérifie si une chaîne représente un entier valide. Utilisé en interne pour détecter les valeurs numériques de `load-trigger` (décalages en pixels).

### Signature

```ts
function isNumeric(val: string | null): boolean
```

### Exemple

```js
import { isNumeric } from 'browserux-lazy-img';

isNumeric('300');    // → true
isNumeric('-100');   // → true
isNumeric('auto');   // → false
isNumeric(null);     // → false
```
