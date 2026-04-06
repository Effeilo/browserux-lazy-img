# Slots

`<browserux-lazy-img>` fournit deux slots nommés pour remplacer les éléments d'interface par défaut avec un contenu personnalisé.

---

## Slots disponibles

| Nom du slot | Emplacement | Contenu par défaut |
|---|---|---|
| `loader` | État de chargement, affiché pendant la récupération de l'image | Spinner SVG animé intégré |
| `fallback` | État d'erreur, affiché dans le fallback quand l'image échoue à charger | Icône SVG image cassée intégrée |

---

## Slot `loader`

Remplace le spinner SVG par défaut avec un contenu personnalisé affiché pendant le chargement de l'image :

```html
<browserux-lazy-img src="/images/photo.jpg" alt="...">
  <img slot="loader" src="/spinner.gif" alt="" width="40" height="40" />
</browserux-lazy-img>
```

```html
<browserux-lazy-img src="/images/photo.jpg" alt="...">
  <div slot="loader" class="mon-spinner"></div>
</browserux-lazy-img>
```

Le loader est masqué quand l'image finit de charger (ou immédiatement après `loader-delay` si défini).

---

## Slot `fallback`

Remplace l'icône SVG image cassée par défaut dans le conteneur de l'état d'erreur :

```html
<browserux-lazy-img src="/url-cassee.jpg" alt="...">
  <img slot="fallback" src="/icons/broken.svg" alt="" width="64" height="64" />
</browserux-lazy-img>
```

Le texte "Image not found" en dessous de l'icône est toujours présent et ne peut pas être remplacé via slot. Le fond du fallback utilise la couleur de l'attribut `background`, ou `#f0f0f0` si non défini.

---

## Notes

- En mode `no-shadow`, les slots ne sont pas utilisés, le composant rend un arbre DOM plat directement.
- Le slot `loader` est rendu dans le conteneur `.loader`, centré dans la zone de l'image.
- Le contenu du slot `fallback` est stylé à `64×64px` par défaut via `::slotted(svg)`.
