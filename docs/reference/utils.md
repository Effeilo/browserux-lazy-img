# Utilities

`browserux-lazy-img` exports three utility functions used internally by the component. They are available for external use if needed.

---

## `parseOptionalInt()`

**File:** `src/browserux-lazy-images/utils.ts`

Parses a string attribute value to an integer, or returns `null` if the value is absent or not a valid number.

### Signature

```ts
function parseOptionalInt(value: string | null): number | null
```

### Example

```js
import { parseOptionalInt } from 'browserux-lazy-img';

parseOptionalInt('800');   // → 800
parseOptionalInt(null);    // → null
parseOptionalInt('');      // → null
parseOptionalInt('abc');   // → null
```

---

## `parseDelay()`

**File:** `src/browserux-lazy-images/utils.ts`

Parses a string attribute value to a delay in milliseconds. Returns `0` if the value is invalid.

### Signature

```ts
function parseDelay(value: string | null): number
```

### Example

```js
import { parseDelay } from 'browserux-lazy-img';

parseDelay('500');   // → 500
parseDelay(null);    // → 0
parseDelay('abc');   // → 0
```

---

## `isNumeric()`

**File:** `src/browserux-lazy-images/utils.ts`

Checks whether a string represents a valid integer. Used internally to detect numeric `load-trigger` values (pixel offsets).

### Signature

```ts
function isNumeric(val: string | null): boolean
```

### Example

```js
import { isNumeric } from 'browserux-lazy-img';

isNumeric('300');    // → true
isNumeric('-100');   // → true
isNumeric('auto');   // → false
isNumeric(null);     // → false
```
