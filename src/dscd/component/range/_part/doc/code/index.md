---
boost: 0
sitemap:
  noindex: true
title: Code du Curseur
shortTitle: Code du Curseur
description: Mise à disposition des extraits de code, de l’API et de la documentation technique du composant Curseur.
shortDescription: Sélection d’une valeur sur une échelle
keywords: curseur, range, sélection, valeur, interface, DSCD, accessibilité, filtre, composant
cover: ../_asset/cover/cover.png
excerpt: Le composant Curseur permet à l’usager de définir une valeur dans une plage donnée, souvent utilisée pour ajuster un paramètre de façon dynamique et visuelle.
summary: Le curseur est utile lorsque la saisie d’une valeur approximative est suffisante, comme pour filtrer des contenus ou ajuster des préférences. Il propose différentes variantes - simple, double ou cranté, avec ou sans affichage des bornes. Non personnalisable, il est conçu pour un usage fluide et accessible, avec retour visuel en temps réel sur les valeurs sélectionnées.
mesh:
  - component/input
  - component/select
  - component/radio
---

## Curseur

Le curseur est un élément d’interaction avec l’interface permettant à l’usager de délimiter manuellement une sélection par rapport à une valeur minimale et maximale.

:::dscd-doc-tab-navigation

- [Présentation](../index.md)
- [Démo](../demo/index.md)
- [Design](../design/index.md)
- Code
- [Accessibilité](../accessibility/index.md)

:::

### HTML

#### Structure du composant

Le composant **Curseur** permet à l'utilisateur de sélectionner une valeur dans une plage définie.
Sa structure est la suivante :

- Le conteneur global du composant curseur doit être un élément HTML `<div>` défini par la classe `cd-range-group`.
- Le libellé du curseur, obligatoire, doit être un élément HTML `<label>` avec la classe `cd-label`.
  - Son attribut `id` doit être associé à l'attribut `aria-labelledby` du curseur.
- Une description additionnelle du curseur, optionnelle, peut être ajoutée dans le libellé, elle est définie par un élément `<span>` et la classe utilitaire `cd-hint-text`.
- L'élément curseur est contenu dans un élément HTML `<div>` défini par la classe `cd-range`.
- La valeur courante affichée du curseur est un élément HTML `<span>` défini par la classe `cd-range__output`.
- Le curseur est un élément HTML `<input>` de type `range` défini par la classe `cd-range__input`.
  - La valeur par défaut du curseur est définie par l'attribut `value`.
  - Les valeurs minimales et maximale du curseur autorisées sont définies par les attribut `min` et `max` du curseur.
  - Le pas du curseur est défini par l'attribut `step`.
- Les valeurs minimales et maximales affichées, optionnelles, sont des éléments HTML `<span>` définis par les classes `cd-range__min` et `cd-range__max` et disposant d'un attribut `aria-hidden="true"`.
- Un message d'erreur ou de succès peut être associé au curseur en utilisant un élément HTML `<div>` avec la classe `cd-messages-group` dans lequel on peut ajouter un message `cd-message`.
  - Son attribut `id` doit être associé à l'attribut `aria-describedby` du curseur.
  - Ce bloc peut être placé vide et être rempli dynamiquement, auquel cas il doit être annoncé à l'utilisateur en utilisant l'attribut `aria-live="polite"`.

**Exemple de structure HTML**

```HTML
<div class="cd-range-group">
    <label for="range-1" class="cd-label">
        Libellé
        <span class="cd-hint-text">Texte de description additionnel, valeur de 0 à 100.</span>
    </label>
    <div class="cd-range">
        <span class="cd-range__output" aria-hidden="true">50</span>
        <input id="range-1" name="range" type="range" max="100" value="50" aria-describedby="range-messages">
        <span class="cd-range__min" aria-hidden="true">0</span>
        <span class="cd-range__max" aria-hidden="true">100</span>
    </div>
    <div class="cd-messages-group" id="range-messages" aria-live="polite">
    </div>
</div>
```

### CSS

#### Installation du CSS

Pour fonctionner correctement le style CSS du composant et de ses dépendances doivent être importés. L'import doit se faire avant le contenu de la page dans la partie `<head>`, et de préférence avec les fichiers minifiés, car plus légers.

Il est possible d'importer les fichiers CSS avec un niveau de granularité adapté à vos besoins. Voir le découpage des fichiers CSS du DSCD dans la [documentation dédiée](path:/getting-started/developer/get-started#les-css).

:::cd-table[Dépendances CSS]{valign=top scroll=false}

| Dépendance | Obligatoire |
|------------|-------------|
| Core       | Oui         |
| Range      | Oui         |

:::

**Exemple d'imports CSS**

```HTML
<link href="dist/core/core.min.css" rel="stylesheet">
<link href="dist/component/range/range.min.css" rel="stylesheet">
```

#### Variante de taille

Le curseur est disponible en deux variantes de tailles pour s'adapter à différents contextes d'utilisation.
Pour appliquer une variante de taille, ajoutez une des classes suivantes à l'élément `<div class="cd-range">` :

- En taille MD : par défaut.
- En taille SM : définie par la classe `cd-range--sm`.

**Exemple de variante de taille**

```HTML
<div class="cd-range-group">
    <label id="range-sm-label" class="cd-label">Libellé</label>
    <div class="cd-range cd-range--sm">
      <!-- Contenu du curseur -->
    </div>
</div>
```

#### Variante de curseur cranté

Le curseur peut afficher des crans avec l'utilisation de la classe `cd-range--step`.

**Exemple de curseur cranté**

```HTML
<div class="cd-range-group">
    <label id="range-step-label" class="cd-label">Libellé</label>
    <div class="cd-range cd-range--step">
      <!-- Contenu du curseur -->
    </div>
</div>
```

#### Variante de curseur avec préfixe et suffixe

Le curseur peut afficher des préfixe et suffixe autour des valeurs courante, minimale et maximale avec l'utilisation des attributs `data-cd-prefix` et `data-cd-suffix` sur l'élément `<div class="cd-range">`.

**Exemple de curseur avec préfixe et suffixe**

```HTML
<div class="cd-range-group">
    <label id="range-prefix-suffix-label" class="cd-label">Libellé</label>
    <div class="cd-range" data-cd-prefix="~" data-cd-suffix="%">
      <!-- Contenu du curseur -->
    </div>
</div>
```

#### Variantes d'états

Les états d'erreur/succès/désactivé sont gérés au niveau du groupe.
Pour ajouter un état à un curseur, ajoutez une des classes suivantes :

- La classe `cd-range-group--error` : Indique une erreur.
- La classe `cd-range-group--valid` : Indique un succès.
- L'attribut `cd-range-group--disabled` : Indique un état désactivé.
  - Dans le cas du curseur désactivé l'ajout de l'attribut `disabled` sur le ou les éléments `<input>` est nécessaire.

Un message d'erreur ou de succès doit être ajouté dans un bloc `cd-messages-group` à la fin du groupe du curseur et doit être lié au curseur via un attribut `aria-describedby`.

**Exemple de curseur avec erreur**

:::cd-accordion[Déplier pour voir le code]{id=code-range-erreur}

```HTML
<div class="cd-range-group cd-range-group--error">
    <label for="range-error" class="cd-label">
        Libellé
        <span class="cd-hint-text">Texte de description additionnel, valeur de 0 à 100.</span>
    </label>
    <div class="cd-range">
        <span class="cd-range__output" aria-hidden="true">50</span>
        <input id="range-error" name="range-error" type="range" max="100" value="50" aria-describedby="range-error-messages">
        <span class="cd-range__min" aria-hidden="true">0</span>
        <span class="cd-range__max" aria-hidden="true">100</span>
    </div>
    <div class="cd-messages-group" id="range-error-messages" aria-live="polite">
        <p class="cd-message cd-message--error" id="range-error-message-error">Valeur sélectionnée impossible</p>
    </div>
</div>
```

:::

**Exemple de curseur avec succès**

:::cd-accordion[Déplier pour voir le code]{id=code-range-succes}

```HTML
<div class="cd-range-group cd-range-group--succes">
    <label for="range-succes" class="cd-label">
        Libellé
        <span class="cd-hint-text">Texte de description additionnel, valeur de 0 à 100.</span>
    </label>
    <div class="cd-range">
        <span class="cd-range__output" aria-hidden="true">50</span>
        <input id="range-succes" name="range-succes" type="range" max="100" value="50" aria-describedby="range-success-messages">
        <span class="cd-range__min" aria-hidden="true">0</span>
        <span class="cd-range__max" aria-hidden="true">100</span>
    </div>
    <div class="cd-messages-group" id="range-success-messages" aria-live="polite">
        <p class="cd-message cd-message--valid" id="range-success-message-success">Texte de validation</p>
    </div>
</div>
```

:::

**Exemple de curseur désactivée**

:::cd-accordion[Déplier pour voir le code]{id=code-range-disabled}

```HTML
<div class="cd-range-group cd-range-group--disabled">
    <label for="range-disabled" class="cd-label">
        Libellé
        <span class="cd-hint-text">Texte de description additionnel, valeur de 0 à 100.</span>
    </label>
    <div class="cd-range">
        <span class="cd-range__output" aria-hidden="true">20</span>
        <input id="range-disabled" name="range-disabled" type="range" max="100" value="20" disabled aria-describedby="range-disabled-messages">
        <span class="cd-range__min" aria-hidden="true">0</span>
        <span class="cd-range__max" aria-hidden="true">100</span>
    </div>
    <div class="cd-messages-group" id="range-disabled-messages" aria-live="polite">
    </div>
</div>
```

:::

#### Variante de curseur double

Le curseur double permet de disposer de deux poignées de selection pour les valeurs minimale et maximale par l'ajout d'un second élément HTML `<input>` de type `range`.

**Exemple de curseur double**

```HTML
<div class="cd-range-group">
    <label id="range-double-label" class="cd-label">
        Libellé
        <span class="cd-hint-text">Texte de description additionnel, valeur de 0 à 100.</span>
    </label>
    <div class="cd-range cd-range--double">
        <span class="cd-range__output" aria-hidden="true">25 - 75</span>
        <input id="range-double" name="range-double" type="range" aria-label="Valeur minimale" aria-labelledby="range-double range-double-label" max="100" value="25" aria-describedby="range-double-messages">
        <input id="range-double-2" name="range-double-2" type="range" aria-label="Valeur maximale" aria-labelledby="range-double-2 range-double-label" max="100" value="75" aria-describedby="range-double-messages">
        <span class="cd-range__min" aria-hidden="true">0</span>
        <span class="cd-range__max" aria-hidden="true">100</span>
    </div>
    <div class="cd-messages-group" id="range-double-messages" aria-live="polite">
    </div>
</div>
```

---

### JavaScript

#### Installation du JavaScript

Pour fonctionner, le composant curseur nécessite l'utilisation de JavaScript.
Chaque composant utilisant JavaScript possède un fichier JS spécifique et requiert le fichier JS du core.

Il est donc nécessaire d'importer ces fichiers à la fin de la page (avant `</body>`) :

```HTML
<script type="module" src="dist/core/core.module.min.js"></script>
<script type="module" src="dist/component/range/range.module.min.js"></script>
```

<small>NB: Il est aussi possible d'importer le Js global du DSCD `dscd.module.min.js`</small>

Pour fonctionner sur Internet Explorer 11, un fichier legacy, en version nomodule ES5, peut aussi être importé :

```HTML
<script type="text/javascript" nomodule src="dist/legacy/legacy.nomodule.min.js" ></script>
<script type="text/javascript" nomodule src="dist/core/core.nomodule.min.js"></script>
<script type="text/javascript" nomodule src="dist/component/range/range.nomodule.min.js"></script>
```

Une fois le JavaScript chargé, le composant fonctionne automatiquement.

#### Instances

Sur le curseur, les éléments suivants sont instanciés :

- Le conteneur, via la classe : `cd-range`
- Le ou les curseurs dans leur conteneur, via la classe : `cd-range` et les éléments `<input>` de type `<range>`
- La valeur courante, via la classe : `cd-range__output`
- Les valeurs minimale et maximale, via les classes `cd-range__min` et `cd-range__max`

Une fois chargé, le JS ajoute un attribut `data-cd-js-NOM_INSTANCE="true"` sur chacun des éléments instanciés.

#### API

Il est possible d'interagir avec les instances du composant en JavaScript via une API.

Cette API est disponible depuis la méthode `window.dscd(instance)` du core.

Exemple :

```js
const elem = document.getElementById('ID_TAB');
dscd(elem).range.isEnabled;
```

L'ensemble des propriétés et méthodes disponibles sont définies ci-après :

###### range

:::cd-table[isEnabled]{valign=top multiline=true}

| | |
|------|-----|
| **Description** | Défini si le fonctionnement du curseur est activé ou non |
| **Type** | property |
| **Retour** | Boolean |
| **Exemple** | `dscd(elem).range.isEnabled = false` |

:::

:::cd-table[node]{valign=top multiline=true}

| | |
|------|-----|
| **Description** | Renvoie le noeud HTML de l'élément. |
| **Type** | property |
| **Retour** | DOMElement |
| **Exemple** | `dscd(elem).range.node` |

:::

###### rangeInput

:::cd-table[value]{valign=top multiline=true}

| | |
|------|-----|
| **Description** | Retourne la valeur courante du curseur. |
| **Type** | property |
| **Retour** | Number |
| **Exemple** | `dscd(elem).rangeInput.value` |

:::

:::cd-table[isEnabled]{valign=top multiline=true}

| | |
|------|-----|
| **Description** | Défini si le fonctionnement du curseur est activé ou non |
| **Type** | property |
| **Retour** | Boolean |
| **Exemple** | `dscd(elem).rangeInput.isEnabled = false` |

:::

:::cd-table[node]{valign=top multiline=true}

| | |
|------|-----|
| **Description** | Renvoie le noeud HTML de l'élément. |
| **Type** | property |
| **Retour** | DOMElement |
| **Exemple** | `dscd(elem).rangeInput.node` |

:::

###### rangeOutput

:::cd-table[isEnabled]{valign=top multiline=true}

| | |
|------|-----|
| **Description** | Défini si le fonctionnement du curseur est activé ou non |
| **Type** | property |
| **Retour** | Boolean |
| **Exemple** | `dscd(elem).rangeOutput.isEnabled = false` |

:::

:::cd-table[node]{valign=top multiline=true}

| | |
|------|-----|
| **Description** | Renvoie le noeud HTML de l'élément. |
| **Type** | property |
| **Retour** | DOMElement |
| **Exemple** | `dscd(elem).rangeOutput.node` |

:::

###### rangeLimit

:::cd-table[isEnabled]{valign=top multiline=true}

| | |
|------|-----|
| **Description** | Défini si le fonctionnement du curseur est activé ou non |
| **Type** | property |
| **Retour** | Boolean |
| **Exemple** | `dscd(elem).rangeLimit.isEnabled = false` |

:::

:::cd-table[node]{valign=top multiline=true}

| | |
|------|-----|
| **Description** | Renvoie le noeud HTML de l'élément. |
| **Type** | property |
| **Retour** | DOMElement |
| **Exemple** | `dscd(elem).rangeLimit.node` |

:::

---

### Note de version

[Voir les évolutions sur github](https://github.com/gouvcd/dscd/pulls?q=is%3Apr+is%3Aclosed+is%3Amerged+range+)

::dscd-doc-changelog
