---
boost: 0
sitemap:
  noindex: true
title: Code de l'Accordéon
shortTitle: Code de l'Accordéon
description: Mise à disposition des extraits de code, de l’API et de la documentation technique du composant Accordéon.
shortDescription: Masquer ou révéler du contenu textuel
keywords: accordéon, accordion, contenu, interaction, affichage, design système, DSCD, accessibilité, composant
cover: ../_asset/cover/cover.png
excerpt: Le composant Accordéon permet à l’usager d’ouvrir ou fermer une section de contenu dans une page, pour en faciliter la lecture et alléger la structure globale.
summary: Utilisé pour structurer et hiérarchiser du contenu éditorial, l’accordéon masque par défaut les informations secondaires pour ne révéler que ce que l’usager souhaite consulter. Il est particulièrement utile dans les longues pages de contenu. Il permet des interactions simples, peut être utilisé seul ou en groupe, et respecte des règles strictes de lisibilité et d’accessibilité.
mesh:
  - component/modal
  - component/tab
---

## Accordéon

L’accordéon est un élément d’interaction avec l’interface permettant à l’usager d'afficher ou de masquer une section de contenu présentée dans une page.

:::dscd-doc-tab-navigation

- [Présentation](../index.md)
- [Démo](../demo/index.md)
- [Design](../design/index.md)
- Code
- [Accessibilité](../accessibility/index.md)

:::

### HTML

#### Structure du composant

Le composant **Accordéon** est composé de deux parties : son titre qui contient le bouton d'ouverture, et un bloc de contenu libre refermable, dit "collapse".
Sa structure est la suivante :

- Le conteneur de l'accordéon est une balise `<section>` avec la classe `cd-accordion`.
- Son titre est contenu dans un niveau d'entête `<hx>` (ou éventuellement `<p>`), variable en fonction de sa hiérarchie dans la page (par défaut h3), et possède la classe `cd-accordion__title`.
- Un `<button>` est placé dans cette balise `<hx>`, et son libellé constitue le titre.
  - Le bouton doit être de type "button".
  - Le bouton dispose d'un attribut `aria-expanded`, sa valeur [true|false] défini si le collapse est ouvert ou fermé
  - Le bouton est lié au collapse via l'attribut `aria-controls`, sa valeur doit correspondre à l'attribut `id` du collapse.
- Le bloc refermable, défini par la classe `cd-collapse`, est une `<div>` placée après le titre. Il s'agit d'un élément générique du core utilisé par d'autres composants tels que la navigation ou la transcription.
  - Il dispose d'un attribut `id` obligatoire, pour être lié au bouton d'ouverture.
  - Son contenu est libre, mais nécessite l'utilisation des balises adéquates, il n'est pas correcte de placer du texte directement dans une `<div>`.

**Exemple de structure HTML**

```HTML
<section class="cd-accordion">
    <h3 class="cd-accordion__title">
        <button type="button" class="cd-accordion__btn" aria-expanded="false" aria-controls="accordion-1">Libellé accordéon</button>
    </h3>
    <div id="accordion-1" class="cd-collapse">
        <!-- données de l'accordéon -->
    </div>
</section>
```

#### Groupe d'accordéons

L'accordéon peut être utilisé en groupe de plusieurs éléments, liés ou non entre eux.
Les accordéons sont disposés à la suite dans un conteneur.

- Le conteneur est une `<div>` défini par la classe `cd-accordions-group`
- Le conteneur peut posséder un attribut `data-cd-group`, sa valeur [true|false] permet de lier les accordéons entre eux ou non. Si `true`, lorsqu'un accordion est ouvert les autres se referment. Si `false`, il est possible d'en ouvrir plusieurs. Si l'attribut n'est pas défini les accordéons sont groupés par défaut.

**Exemple de structure HTML**

```HTML
<div class="cd-accordions-group" data-cd-group="true">
  <section class="cd-accordion">
    ...
  </section>
  <section class="cd-accordion">
    ...
  </section>
</div>
```

---

### CSS

#### Installation du CSS

Pour fonctionner correctement le style CSS du composant et de ses dépendances doivent être importés. L'import doit se faire avant le contenu de la page dans la partie `<head>`, et de préférence avec les fichiers minifiés, car plus légers.

Il est possible d'importer les fichiers CSS avec un niveau de granularité adapté à vos besoins. Voir le découpage des fichiers CSS du DSCD dans la [documentation dédiée](path:/getting-started/developer/get-started#les-css).

:::cd-table[Dépendances CSS]{valign=top scroll=false}

| Dépendance | Obligatoire |
|------|-----|
| Core | Oui |
| Accordéon | Oui |

:::

**Exemple d'imports CSS**

```HTML
<link href="dist/core/core.min.css" rel="stylesheet">
<link href="dist/component/accordion/accordion.min.css" rel="stylesheet">
```

#### Variante de style

Sur l'accordéon, aucune variation ni accentuation n'est possible.

Quand le JavaScript est activé, le bloc refermable (collapse) reçoit la classe `cd-collapse--expanded` lorsque le bouton lié possède l'attribut `aria-expanded="true"`. C'est cette classe qui ouvre le collapse.

---

### JavaScript

Pour fonctionner le composant accordéon nécessite l'utilisation de JavaScript.

#### Installation du JavaScript

Chaque composant utilisant javascript possède un fichier Js spécifique et requiert le fichier Js du core.

Il est donc nécessaire d'importer ces fichiers à la fin de la page (avant `</body>`) :

```HTML
<script type="module" src="dist/core/core.module.min.js"></script>
<script type="module" src="dist/component/accordion/accordion.module.min.js"></script>
```

<small>NB: Il est aussi possible d'importer le Js global du DSCD `dscd.module.min.js`</small>

Pour fonctionner sur Internet Explorer 11, un fichier legacy, en version nomodule ES5, peut aussi être importé :

```HTML
<script type="text/javascript" nomodule src="dist/legacy/legacy.nomodule.min.js" ></script>
<script type="text/javascript" nomodule src="dist/core/core.nomodule.min.js"></script>
<script type="text/javascript" nomodule src="dist/component/accordion/accordion.nomodule.min.js"></script>
```

Une fois le JavaScript chargé, le composant fonctionne automatiquement.

#### Instances

Sur l'accordéon, les éléments suivants sont instanciés :

- Le groupe, via la classe : `cd-accordions-group`
- L'accordéon, via la classe : `cd-accordion`
- Le bouton d'ouverture, via la classe `cd-accordion__btn`
- Le collapse, via la classe `cd-collapse`

Une fois chargé, le Js ajoute un attribut `data-cd-js-NOM_INSTANCE="true"` sur chacun des éléments instanciés

#### API

Il est possible d'interagir avec les instances du composants en JavaScript via une API.

Cette API est disponible depuis la méthode `window.dscd(instance)` du core.

Exemple :

```javascript
const elem = document.getElementById('ID_COLLAPSE');
dscd(elem).collapse.disclose();
```

L'ensemble des propriétés et méthodes disponibles sont définies ci-après :

##### accordion

:::cd-table[node]{valign=top multiline=true}

| | |
|------|-----|
| **Description** | Renvoie le noeud HTML de l'élément. |
| **Type** | property |
| **Retour** | DOMElement |
| **Exemple** | `dscd(elem).accordion.node` |

:::

:::cd-table[isEnabled]{valign=top multiline=true}

| | |
|------|-----|
| **Description** | Défini si le fonctionnement de l'accordéon est activé ou non |
| **Type** | property |
| **Retour** | Boolean |
| **Exemple** | `dscd(elem).accordion.isEnabled = false` |

:::

##### accordionGroup

:::cd-table[current]{valign=top multiline=true}

| | |
|------|-----|
| **Description** | Retourne l'API du collapse ouvert. <br>_Si aucun collapse n'est ouvert, ou si plusieurs collapses sont ouverts, renvoie `null`._|
| **Type** | property |
| **Retour** | object \| null |
| **Exemple** | `dscd(elem).accordionsGroup.current` |

:::

:::cd-table[hasFocus]{valign=top multiline=true}

| | |
|------|-----|
| **Description** | Renvoie `true` si le focus est sur un des éléments du groupe. |
| **Type** | property |
| **Retour** | Boolean |
| **Exemple** | `dscd(elem).accordionsGroup.hasFocus` |

:::

:::cd-table[index]{valign=top multiline=true}

| | |
|------|-----|
| **Description** | Retourne ou modifie l'index de l'accordéon courant. <br>_Si aucun collapse n'est ouvert, l'index vaut 0._ |
| **Type** | property |
| **Retour** | Number |
| **Exemple** | `dscd(elem).accordionsGroup.index` <br> `dscd(elem).accordionsGroup.index = 2` |

:::

:::cd-table[isGrouped]{valign=top multiline=true}

| | |
|------|-----|
| **Description** | Défini si les accordéons du groupe sont liés en eux ou non. <br>_Si `true`, lorsqu'un accordion est ouvert les autres se referment. Si `false`, il est possible d'en ouvrir plusieurs. Si l'attribut n'est pas défini les accordéons sont groupés par défaut._|
| **Type** | property |
| **Retour** | Boolean |
| **Exemple** | `dscd(elem).accordionsGroup.isGrouped` <br> `dscd(elem).accordionsGroup.isGrouped = true` |

:::

:::cd-table[length]{valign=top multiline=true}

| | |
|------|-----|
| **Description** | Retourne le nombre d'accordéons dans le groupe. |
| **Type** | property |
| **Retour** | Number |
| **Exemple** | `dscd(elem).accordionsGroup.length` |

:::

:::cd-table[members]{valign=top multiline=true}

| | |
|------|-----|
| **Description** | Renvoie un tableau d'objets correspondant aux collapses des accordéons du groupe. |
| **Type** | property |
| **Retour** | Array |
| **Exemple** | `dscd(elem).accordionsGroup.members` |

:::

:::cd-table[node]{valign=top multiline=true}

| | |
|------|-----|
| **Description** | Renvoie le noeud HTML de l'élément. |
| **Type** | property |
| **Retour** | DOMElement |
| **Exemple** | `dscd(elem).accordionsGroup.node` |

:::

##### accordion

:::cd-table[isEnabled]{valign=top multiline=true}

| | |
|------|-----|
| **Description** | Défini si le fonctionnement de l'accordéon est activé ou non |
| **Type** | property |
| **Retour** | true \| false |
| **Exemple** | `dscd(elem).accordion.isEnabled = false` |

:::

##### collapseButton

:::cd-table[focus]{valign=top multiline=true}

| | |
|:------|:-----|
| **Description** | Replace le focus sur le bouton |
| **Type** | function |
| **Arguments** | none |
| **Retour** | Boolean |
| **Exemple** | `dscd(elem).collapseButton.focus()` |

:::

:::cd-table[parent]{valign=top multiline=true}

| | |
|:-----|:-----|
| **Description** | Retourne l'instance du dscd parente, ici l'accordéon |
| **Type** | property |
| **Retour** | object \| null |
| **Exemple** | `dscd(elem).parent` |

:::

:::cd-table[node]{valign=top multiline=true}

| | |
|------|-----|
| **Description** | Renvoie le noeud HTML de l'élément. |
| **Type** | property |
| **Retour** | DOMElement |
| **Exemple** | `dscd(elem).collapseButton.node` |

:::

##### collapse

:::cd-table[concea]{valign=top multiline=true}

| | |
|:-----|:-----|
| **Description** | Ferme le collapse |
| **Type** | function |
| **Arguments** | none |
| **Retour** | none |
| **Exemple** | `dscd(elem).collapse.conceal()` |

:::

:::cd-table[disclose]{valign=top multiline=true}

| | |
|:-----|:-----|
| **Description** | Ouvre le collapse |
| **Type** | function |
| **Arguments** | none |
| **Retour** | none |
| **Exemple** | `dscd(elem).collapse.disclose()` |

:::

:::cd-table[isDisclosed]{valign=top multiline=true}

| | |
|:-----|:-----|
| **Description** | Retourne vrai si le collapse est ouvert |
| **Type** | property |
| **Retour** | Boolean |
| **Exemple** | `dscd(elem).collapse.isDisclosed` |

:::

:::cd-table[isEnabled]{valign=top multiline=true}

| | |
|------|-----|
| **Description** | Défini si le fonctionnement de l'accordéon est activé ou non |
| **Type** | property |
| **Retour** | Boolean |
| **Exemple** | `dscd(elem).collapse.isEnabled = false` |

:::

:::cd-table[group]{valign=top multiline=true}

| | |
|:-----|:-----|
| **Description** | Retourne l'API du groupe, ou null s'il n'y a pas de groupe |
| **Type** | property |
| **Retour** | object \| null |
| **Exemple** | `dscd(elem).collapse.group` |

:::

:::cd-table[buttons]{valign=top multiline=true}

| | |
|:-----|:-----|
| **Description** | Retourne un tableau de boutons d'ouverture du collapse |
| **Type** | property |
| **Retour** | Array |
| **Exemple** | `dscd(elem).collapse.buttons` |

:::

:::cd-table[focus]{valign=top multiline=true}

| | |
|:------|:-----|
| **Description** | Replace le focus sur le bouton du collapse |
| **Type** | function |
| **Arguments** | none |
| **Retour** | Boolean |
| **Exemple** | `dscd(elem).collapse.focus()` |

:::

:::cd-table[parent]{valign=top multiline=true}

| | |
|:-----|:-----|
| **Description** | Retourne l'instance du dscd parent, ici l'accordéon |
| **Type** | property |
| **Retour** | object \| null |
| **Exemple** | `dscd(elem).parent` |

:::

:::cd-table[children]{valign=top multiline=true}

| | |
|:-----|:-----|
| **Description** | Renvoie un tableau d'instances enfants |
| **Type** | property |
| **Retour** | Array |
| **Exemple** | `dscd(elem).children` |

:::

:::cd-table[node]{valign=top multiline=true}

| | |
|------|-----|
| **Description** | Renvoie le noeud HTML de l'élément. |
| **Type** | property |
| **Retour** | DOMElement |
| **Exemple** | `dscd(elem).collapse.node` |

:::

#### Événements

Le Système de Design fournit des événements personnalisés pour les actions uniques de la part de certains composants réactifs listés sur la page de l'[API Javascript](path:/getting-started/developer/javascript).

Sur l'accordéon et le groupe d'accordéons, les événements suivants sont disponibles :

:::cd-table[événements]{valign=top multiline=true caption=false}

| Événement | Action | Élément | Attribut |
|------|------|------|------|
| `dscd.conceal` | Fermeture de l'élément | Collapse | `data-cd-js-collapse` |
| `dscd.disclose` | Ouverture de l'élément | Collapse | `data-cd-js-collapse` |
| `dscd.click` | Click sur le bouton d'ouverture | CollapseButton | `data-cd-js-collapse-button` |

:::

---

### Note de version

[Voir les évolutions sur github](https://github.com/gouvcd/dscd/pulls?q=is%3Apr+is%3Aclosed+is%3Amerged+accordion+)

::dscd-doc-changelog
