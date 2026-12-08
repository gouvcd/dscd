---
boost: 0
sitemap:
  noindex: true
title: Code du Champ de saisie
shortTitle: Code du Champ de saisie
description: Mise à disposition des extraits de code, de l’API et de la documentation technique du composant Champ de saisie.
shortDescription: Saisie de données dans une interface.
keywords: champ de saisie, input, formulaire, saisie, interface, accessibilité, design system, UX, UI, libellé, texte d’aide
cover: ../_asset/cover/cover.png
excerpt: Ce document présente l’usage du champ de saisie pour permettre à l’usager d’entrer des informations, en précisant les cas d’usage appropriés et les bonnes pratiques d’interface.
summary: Ce contenu décrit le champ de saisie comme un composant d’interface permettant à l’usager de saisir du contenu ou des données. Il indique quand l’utiliser, avec quelles alternatives dans le cas de choix fermés, et fournit des recommandations précises sur son usage, la disposition des éléments, les messages de retour, l’accessibilité et les libellés. Il s’adresse aux concepteurs et développeurs souhaitant garantir une saisie claire, efficace et cohérente dans leurs interfaces.
mesh:
  - component/radio
  - component/checkbox
  - component/toggle
---

## Champ de saisie

Le champ de saisie est un élément d’interaction avec l’interface permettant à l’usager d’entrer du contenu et/ou des données.

:::dscd-doc-tab-navigation

- [Présentation](../index.md)
- [Démo](../demo/index.md)
- [Design](../design/index.md)
- Code
- [Accessibilité](../accessibility/index.md)

:::

### HTML

Un **champ de saisie** permet à l'utilisateur de saisir des données. Il existe plusieurs types de champs de saisie en fonction du type de données à saisir.

#### Champ de saisie simple

La structure HTML d'un champ de saisie de base est la suivante :

- Un conteneur `<div>` de classe `cd-input-group`, contenant :
  - Un intitulé, obligatoire, dans un élément `<label>` de classe `cd-label` et lié au champ via un attribut `for` pour décrire le champ de saisie
  - Une description additionnelle, optionnelle, dans un élément `<span>` de classe `cd-hint-text` à placer dans le `<label>`. Cette description peut être utilisée pour donner des indications sur le format attendu.
  - Un champ `<input>` de classe `cd-input` pour saisir les données. Pour une plus grande zone de saisie, il est possible d'utiliser un élément `<textarea>`.
  - Un message d'erreur/information/avertissement/succès, optionnel, dans un bloc `cd-messages-group`, lié au `aria-describedby` du champ de saisie. Ce message doit être un élément `<p>` avec la classe `cd-message`, et un <span lang="en">modifier</span> `cd-message--error`, `cd-message--info`, `cd-message--warning` ou `cd-message--valid` selon le type de message.

**Exemple de structure simple**

```html
<div class="cd-input-group">
    <label class="cd-label" for="text-input">
        Libellé champ de saisie
        <span class="cd-hint-text">Texte de description additionnel</span>
    </label>
    <input class="cd-input" aria-describedby="input-messages" id="text-input" type="text">
    <div class="cd-messages-group" id="input-messages" aria-live="polite">
    </div>
</div>
```

#### Champ de saisie avec bouton

Un champ de saisie peut être associé à un bouton pour déclencher une action. La structure HTML est la suivante :

- La structure du champ de saisie avec bouton est identique à celle du champ de saisie simple.
- La différence réside dans l'ajout d'un bouton `<button>` de classe `cd-btn` à la suite du champ de saisie `<input>`. Le champ de saisie et le bouton doivent être enveloppé dans un élément `<div>` de classe `cd-input-wrap` et une des classes suivantes :
  - `cd-input-wrap--addon` : Pour accoler un bouton d'envoi et ajouter une bordure bleue sous le champ de saisie (s'utilise avec un bouton primaire).
  - `cd-input-wrap--action` : Pour placer un bouton d'action à coté (s'utilise avec un bouton secondaire).

**Exemple de structure avec bouton d'envoi**

```html
<div class="cd-input-group">
    <label class="cd-label" for="text-input-button">
        Libellé champ de saisie
    </label>
    <div class="cd-input-wrap cd-input-wrap--addon">
        <input class="cd-input" aria-describedby="text-input-button-messages" id="text-input-button" type="text">
        <button type="button" class="cd-btn">Envoyer</button>
    </div>
    <div class="cd-messages-group" id="text-input-button-messages" aria-live="polite">
    </div>
</div>
```

**Exemple de structure avec bouton d'action**

```html
<div class="cd-input-group">
    <label class="cd-label" for="text-input-action">
        Libellé champ de saisie
    </label>
    <div class="cd-input-wrap cd-input-wrap--action">
        <input class="cd-input" aria-describedby="text-input-action-messages" id="text-input-action" type="text">
        <button type="button" class="cd-btn cd-icon-delete-line cd-btn--secondary">Supprimer le champ</button>
    </div>
    <div class="cd-messages-group" id="text-input-action-messages" aria-live="polite">
    </div>
</div>
```

#### Statut du champ de saisie

Les champs de saisie peuvent avoir différents états pour indiquer à l'utilisateur la validité de sa saisie ou pour fournir des informations contextuelles. Les principaux états sont :

- **Erreur** : Indique que la saisie est incorrecte. La classe `cd-input-group--error` doit être ajoutée au conteneur du champ de saisie. Le message d'erreur doit être placé dans un élément `<p>` avec la classe `cd-message cd-message--error` à l'intérieur du bloc `cd-messages-group`.
- **Succès** : Indique que la saisie est correcte. La classe `cd-input-group--valid` doit être ajoutée au conteneur du champ de saisie. Le message de succès doit être placé dans un élément `<p>` avec la classe `cd-message cd-message--valid` à l'intérieur du bloc `cd-messages-group`.

Des messages d'information ou d'avertissement peuvent également être utilisés de la même manière, pour fournir des indications supplémentaires à l'utilisateur, via les classes `cd-message--info` ou `cd-message--warning`. Mais ceux-ci n'ont pas d'impact sur le statut du champ et du libellé associé.

#### Groupes de champs de saisie

Voir la documentation sur les [formulaires](../../../../form/_part/doc/code/index.md).

#### Attributs du champs de saisie

Les champs de saisie peuvent être enrichis avec des attributs HTML pour améliorer l'accessibilité et l'expérience utilisateur.

- `aria-describedby` : Permet d'associer un message d'erreur/information/avertissement/succès au champ de saisie. Cet attribut doit contenir l'ID du bloc de message associé.
- `spellcheck` : Permet de définir si le navigateur doit vérifier les fautes orthographiques. A désactiver, notamment, sur les champs de connexion et d'inscription. La valeur par défaut dépend du type d'élément et des navigateurs. Les valeurs possibles sont :
  - `true` pour activer la vérification orthographique.
  - `false` pour désactiver la vérification orthographique.
- `autocapitalize` : Permet de définir si le navigateur doit automatiquement capitaliser les mots saisis dans le champ. A désactivé, notamment, sur les champs d'identifiant et mot de passe. La valeur par défaut dépend de d'élément et des navigateurs. Seuls les navigateurs mobiles, et les données vocales, sont impactés. Les valeurs possibles sont :
  - `off` pour désactiver la capitalisation automatique.
  - `on` pour activer la capitalisation automatique de chaque phrase.
  - `words` pour activer la capitalisation automatique de chaque mot.
  - `characters` pour activer la capitalisation automatique de chaque caractère.
- `autocomplete` : Permet de définir si le navigateur doit proposer des suggestions de saisie pour le champ. Les valeurs possibles sont :
  - `on` (par défaut)
  - `off` pour désactiver l'autocompletion qui pourrait être ajouté automatiquement par le navigateur.
  - Des valeurs en fonction du type de données. [Voir l'ensemble des valeurs disponibles](https://developer.mozilla.org/fr/docs/Web/HTML/Attributes/autocomplete).

---

### CSS

#### Installation du CSS


Pour fonctionner correctement le style CSS du composant et de ses dépendances doivent être importés. L'import doit se faire avant le contenu de la page dans la partie `<head>`, et de préférence avec les fichiers minifiés, car plus légers.

Il est possible d'importer les fichiers CSS avec un niveau de granularité adapté à vos besoins. Voir le découpage des fichiers CSS du DSCD dans la [documentation dédiée](path:/getting-started/developer/get-started#les-css).

:::cd-table[Dépendances CSS]{valign=top multiline=true}

| Dépendance | Obligatoire | Remarque |
|------------|-------------| ---------|
| Core       | Oui         |          |
| Form       | Oui         |          |
| Input      | Oui         |          |
| Button     | Non         | Uniquement pour les variations avec bouton associé au champ |
| Utility    | Non         | Uniquement pour l'ajout d'icône dans le champ de saisie |

:::

**Exemple d'imports CSS**

```html
<link href="dist/core/core.min.css" rel="stylesheet">
<link href="dist/component/form/form.min.css" rel="stylesheet">
<link href="dist/component/input/input.min.css" rel="stylesheet">
```

#### Variantes de types

Le type de champ de saisie est défini par l'attribut `type` de l'élément `<input>`. Les types de champs de saisie disponibles sont les suivants :

- `text` : Champ de saisie de texte simple
- `email` : Champ de saisie d'adresse email
- `password` : Champ de saisie de mot de passe (privilégier l'utilisation du composant [mot de passe](../../../../password/_part/doc/index.md))
- `tel` : Champ de saisie de numéro de téléphone
- `number` : Champ de saisie de nombre
- `date` : Champ de saisie de date
- `time` : Champ de saisie d'heure
- `url` : Champ de saisie d'URL
- `search` : Champ de saisie de recherche

Suivant le type de champ de saisie, des styles spécifiques peuvent être appliqués par le navigateur.

- Le type `date` ajoute un bouton de sélection de date à droite dans champ de saisie. Cette icône est redéfinie par le DSCD pour utiliser les icônes du DSCD.
- Le type `search` ajoute un bouton de réinitialisation à droite dans champ de saisie lorsque du texte a été renseigné.

#### Variante de champ avec icône

Une icône peut être ajoutée dans le champ de saisie pour apporter une information visuelle supplémentaire. La structure HTML est la suivante :

- La structure du champ de saisie avec icône est similaire à celle du champ de saisie avec bouton, avec un le champ `<input>` dans un conteneur `cd-input-wrap`.
- L'icône est ajoutée sur ce conteneur avec la classe utilitaire de l'icône souhaitée `cd-icon-NOM-ICON`.

**Exemple de structure avec icône**

```html
<div class="cd-input-group">
    <label class="cd-label" for="text-input-icon">
        Libellé champ de saisie
        <span class="cd-hint-text">Texte de description additionnel</span>
    </label>
    <div class="cd-input-wrap cd-icon-alert-line">
        <input class="cd-input" aria-describedby="text-input-icon-messages" id="text-input-icon" type="text">
    </div>
    <div class="cd-messages-group" id="text-input-icon-messages" aria-live="polite">
    </div>
</div>
```

#### Variantes d'états

Le champ de saisie est disponible en plusieurs variantes d'états :

- Le champ en **erreur** : définie par la classe `cd-input-group--error`.
- Le champ avec **succès** : définie par la classe `cd-input-group--valid`.
- Le champ **désactivée** : définie par la classe `cd-input-group--disabled` **et** l'attribut `disabled` sur l'élément `<input>`.

**Exemple de champ de saisie en erreur**

```html
<div class="cd-input-group cd-input-group--error">
    <label class="cd-label" for="text-input-error">
        Libellé champ de saisie
    </label>
    <input class="cd-input" aria-describedby="text-input-error-messages" id="text-input-error" type="text">
    <div class="cd-messages-group" id="text-input-error-messages" aria-live="polite">
        <p class="cd-message cd-message--error" id="text-input-error-message-error">Texte d’erreur</p>
    </div>
</div>
```

**Exemple de champ de saisie avec succès**

```html
<div class="cd-input-group cd-input-group--valid">
    <label class="cd-label" for="text-input-valid">
        Libellé champ de saisie
    </label>
    <input class="cd-input" aria-describedby="text-input-valid-messages" id="text-input-valid" type="text">
    <div class="cd-messages-group" id="text-input-valid-messages" aria-live="polite">
        <p class="cd-message cd-message--valid" id="text-input-valid-message-valid">Texte de validation</p>
    </div>
</div>
```

**Exemple de champ de saisie désactivé**

```html
<div class="cd-input-group cd-input-group--disabled">
    <label class="cd-label" for="text-input-disabled">
        Libellé champ de saisie
    </label>
    <input class="cd-input" aria-describedby="text-input-disabled-messages" disabled id="text-input-disabled" type="text">
    <div class="cd-messages-group" id="text-input-disabled-messages" aria-live="polite">
    </div>
</div>
```

---

### JavaScript

Le composant Champ de saisie **ne nécessite pas l'utilisation de JavaScript** pour son fonctionnement de base.

---

### Note de version

[Voir les évolutions sur github](https://github.com/gouvcd/dscd/pulls?q=is%3Apr+is%3Aclosed+is%3Amerged+input+)

::dscd-doc-changelog
