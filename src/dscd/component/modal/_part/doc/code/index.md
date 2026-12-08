---
boost: 0
sitemap:
  noindex: true
title: Code de la Modale
shortTitle: Code de la Modale
description: Mise à disposition des extraits de code, de l’API et de la documentation technique du composant Modale.
shortDescription: Affichage focalisé d’un contenu secondaire
keywords: modale, modal, fenêtre, focus, interaction, DSCD, accessibilité, interface, contenu secondaire
cover: ../_asset/cover/cover.png
excerpt: Le composant Modale permet d’afficher un contenu ou une interaction dans une fenêtre superposée à la page, bloquant le fond et recentrant l’attention de l’usager.
summary: La modale s’utilise pour présenter un contenu complémentaire ou une action simple sans sortir de la page en cours. Elle est conçue pour isoler une information importante tout en permettant de revenir au contexte initial en un clic. Non personnalisable, elle existe en plusieurs tailles, avec ou sans zone d’action, et respecte les standards d’accessibilité en figeant l’arrière-plan lors de son affichage.
mesh:
  - component/button
  - component/display
---

## Modale

La modale est un élément de mise en forme de contenu permettant de concentrer l’attention de l’usager exclusivement sur une tâche ou un élément d’information, sans perdre le contexte de la page en cours.

:::dscd-doc-tab-navigation

- [Présentation](../index.md)
- [Démo](../demo/index.md)
- [Design](../design/index.md)
- Code
- [Accessibilité](../accessibility/index.md)

:::

## HTML

### Structure du composant

Le composant **Modale** permet d'afficher du contenu en plein écran.

Sa structure est la suivante :

- Le bouton d'ouverture de la modale est défini par la classe `cd-btn` et l'attribut `aria-controls` lié à l'ID de la modale.
  - Le bouton doit être de type "button".
  - Le bouton dispose d'un attribut `data-cd-opened`, sa valeur [true|false] défini si la modale est ouverte ou fermée.
- La modale, définie par la classe `cd-modal`, est un élément HTML `<dialog>`.
  - Elle dispose d'un attribut `id` obligatoire, pour être lié au bouton d'ouverture.
  - La modale est liée à son titre via l'attribut `aria-labelledby`, dont la valeur doit correspondre à l'attribut `id` du titre.
- Son contenu est structuré :
  - D'un premier conteneur défini par la classe `cd-container`.
  - D'une grille définie par les classes `cd-grid-row` et `cd-grid-row--center`.
  - D'un bloc de colonne définie par les classes `cd-col-12 cd-col-md-8 cd-col-lg-6` pouvant varier en fonction de la taille de la modale désirée.
  - Le corps de la modale défini par la classe `cd-modal__body`, contenant :
    - L'entête de la modale, obligatoire, défini par la classe `cd-modal__header`, contenant :
      - Le bouton de fermeture de la modale, obligatoire, est un élément HTML `<button>`, défini par les classes `cd-btn` et `cd-btn--close`, dont le titre est "Fermer".
      - Le bouton doit être de type "button".
      - Le bouton est lié à la modale via l'attribut `aria-controls`, sa valeur doit correspondre à l'attribut `id` de la modale.
    - D'un bloc de contenu, obligatoire, défini par la classe `cd-modal__content`, contenant :
      - Le titre de la modale, obligatoire, dans un niveau d'entête `<hx>` ou un paragraphe `<p>` et défini par la classe `cd-modal__title`.
      - Le contenu de la modale, obligatoire et libre, mais nécessitant l'utilisation de balises adéquates, il n'est pas correcte par exemple de placer du texte directement dans une `<div>`.
    - Le pied de page de la modale, optionnel défini par la classe `cd-modal__footer`, contenant :
      - Un groupe de boutons d'action défini par les classes `cd-btns-group cd-btns-group--right cd-btns-group--inline-reverse cd-btns-group--inline-lg cd-btns-group--icon-left` pouvant varier en fonction de l'affichage désiré des boutons, contenant :
        - Soit un bouton primaire ([Bouton](../../../../button/_part/doc/code/index.md)).
        - Soit un groupe de boutons hiérarchisé.

> [!NOTE]
> La balise `<dialog>` peut être placée n'importe où sur la page, toutefois nous vous conseillons, si vous en avez la possibilité, d'en faire un enfant direct de la balise `<body>`.

**Exemple de structure HTML**

```HTML
<button data-cd-opened="false" aria-controls="modal" type="button" class="cd-btn">Modale simple</button>
<dialog id="modal" class="cd-modal" aria-labelledby="modal-title">
    <div class="cd-container cd-container--fluid cd-container-md">
        <div class="cd-grid-row cd-grid-row--center">
            <div class="cd-col-12 cd-col-md-8 cd-col-lg-6">
                <div class="cd-modal__body">
                    <div class="cd-modal__header">
                        <button aria-controls="modal" title="Fermer" type="button" class="cd-btn--close cd-btn">Fermer</button>
                    </div>
                    <div class="cd-modal__content">
                        <h2 id="modal-title" class="cd-modal__title">
                            <span class="cd-icon-arrow-right-line cd-icon--lg" aria-hidden="true"></span>
                            Titre de la modale
                        </h2>
                        <p>
                          <!-- contenu de la modale -->
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</dialog>
```

---

### CSS

#### Installation du CSS


Pour fonctionner correctement le style CSS du composant et de ses dépendances doivent être importés. L'import doit se faire avant le contenu de la page dans la partie `<head>`, et de préférence avec les fichiers minifiés, car plus légers.

Il est possible d'importer les fichiers CSS avec un niveau de granularité adapté à vos besoins. Voir le découpage des fichiers CSS du DSCD dans la [documentation dédiée](path:/getting-started/developer/get-started#les-css).

:::cd-table[Dépendances CSS]{valign=top scroll=false}

| Dépendance | Obligatoire |
|------------|-------------|
| Core       | Oui         |
| Button     | Oui         |
| Modal      | Oui         |

:::

**Exemple d'imports CSS**

```HTML
<script type="module" src="dist/core/core.module.min.js"></script>
<script type="module" src="dist/component/button/button.module.min.js"></script>
<script type="module" src="dist/component/modal/modal.module.min.js"></script>
```

#### Variantes de taille

La modale peut avoir différentes tailles en fonction du nombre de colonnes de la grille qui la compose (Voir [grille](../../../../../core/_part/doc/grid/index.md)), sur mobile la modale sera toujours sur 12 colonnes :

- 4 colonnes en LG et 6 colonnes en MD pour une modale SM.
- Par défaut : 6 colonnes en LG et 8 colonnes en MD pour une modale MD.
- 8 colonnes en LG et 10 colonnes en MD pour une modale LG.

**Exemples de variantes de taille**

```HTML
<div class="cd-col-12 cd-col-md-6 cd-col-lg-4">
    <!-- Contenu de la grille de la modale SM -->
</div>
<div class="cd-col-12 cd-col-md-8 cd-col-lg-6">
    <!-- Contenu de la grille de la modale MD -->
</div>
<div class="cd-col-12 cd-col-md-10 cd-col-lg-8">
    <!-- Contenu de la grille de la modale LG -->
</div>
```

#### Variantes avec zone d'action et boutons

La modale avec une **zone d’action** permet de guider l’utilisateur vers des actions attendues. Par défaut elle reprend les éléments de la modale simple auxquels s’ajoute une zone d’action obligatoire, composée soit d’**un bouton primaire**, soit d’**un groupe de boutons hiérarchisé**.

> [!NOTE]
> Pour les contenus trop longs pour s’afficher dans la surface prévue par la modale, un scroll permet de faire défiler l’intégralité de l'information.

**Exemple de modale avec zone d'action et boutons**

```HTML
<button data-cd-opened="false" aria-controls="modal-action" type="button" class="cd-btn">Modale avec zone d'action</button>
<dialog id="modal-action" class="cd-modal" aria-labelledby="modal-action-title">
    <div class="cd-container cd-container--fluid cd-container-md">
        <div class="cd-grid-row cd-grid-row--center">
            <div class="cd-col-12 cd-col-md-8 cd-col-lg-6">
                <div class="cd-modal__body">
                    <div class="cd-modal__header">
                        <button aria-controls="modal-action" title="Fermer" type="button" class="cd-btn--close cd-btn">Fermer</button>
                    </div>
                    <div class="cd-modal__content">
                        <h2 id="modal-action-title" class="cd-modal__title">
                            <span class="cd-icon-arrow-right-line cd-icon--lg" aria-hidden="true"></span>
                            Titre de la modale
                        </h2>
                        <p><!-- contenu de la modale --></p>
                    </div>
                    <!-- Zone d'action de la modale -->
                    <div class="cd-modal__footer">
                        <ul class="cd-btns-group cd-btns-group--right cd-btns-group--inline-reverse cd-btns-group--inline-lg cd-btns-group--icon-left">
                            <li>
                                <button type="button" class="cd-btn cd-icon-checkbox-circle-line cd-btn--icon-left">Libellé bouton</button>
                            </li>
                            <li>
                                <button type="button" class="cd-btn cd-icon-checkbox-circle-line cd-btn--icon-left cd-btn--secondary">Libellé bouton</button>
                            <li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    </div>
</dialog>
```

#### Variantes avec zone d'action ancré en haut en mobile

La **zone d’action** de la modale peut être placée en haut de la modale sur mobile avec l'utilisation de la classe `cd-modal--top`.

**Exemple de modale avec zone d'action ancré en haut en mobile**

```HTML
<dialog id="modal-action-top" class="cd-modal cd-modal--top" aria-labelledby="modal-action-top-title">
    <!-- Contenu de la modale -->
</dialog>
```

#### Variantes modale simple non refermable au clic sur le fond

Par défaut la modale se referme au clic sur le fond de la page, il est possible de contourner ce comportement avec l'utilisation de l'attribut `data-cd-concealing-backdrop="false"`.

**Exemple de modale simple non refermable au clic sur le fond**

```HTML
<dialog id="modal-backdrop" class="cd-modal" aria-labelledby="modal-backdrop-title" data-cd-concealing-backdrop="false">
    <!-- Contenu de la modale -->
</dialog>
```

---

### JavaScript

#### Installation du JavaScript

Pour fonctionner le composant modale nécessite l'utilisation de JavaScript. Chaque composant utilisant javascript possède un fichier Js spécifique et requiert le fichier Js du core.

Il est donc nécessaire d'importer ces fichiers à la fin de la page (avant `</body>`) :

```HTML
<script type="module" src="dist/core/core.module.min.js"></script>
<script type="module" src="dist/component/modal/modal.module.min.js"></script>
```

<small>NB: Il est aussi possible d'importer le Js global du DSCD `dscd.module.min.js`</small>

Pour fonctionner sur Internet Explorer 11, un fichier legacy, en version nomodule ES5, peut aussi être importé :

```HTML
<script type="text/javascript" nomodule href="dist/legacy/legacy.nomodule.min.js" ></script>
<script type="text/javascript" nomodule src="dist/core/core.nomodule.min.js"></script>
<script type="text/javascript" nomodule src="dist/component/modal/modal.nomodule.min.js"></script>
```

Une fois le JavaScript chargé, le composant fonctionne automatiquement.

#### Instances

Sur la modale, les éléments suivants sont instanciés :

- La modale, via la classe : `cd-modal`
- Le bouton d'ouverture de la modale, via l'attribut `aria-controls`

Une fois chargé, le Js ajoute un attribut `data-cd-js-NOM_INSTANCE="true"` sur chacun des éléments instanciés

#### Variante de modale sans bouton d'ouverture

**Exemple de modale sans bouton d'ouverture lié**

```HTML
<dialog id="modal-without-button" class="cd-modal" aria-labelledby="modal-without-button-title">
    <!-- Contenu de la modale -->
</dialog>

<script>
    // Exemple d'ouverture programmatique sans bouton via l'API du DSCD
    const modal = document.querySelector('#modal-without-button');
    window.dscd(modal).modal.disclose();
</script>
```

L'API du DSCD mémorise l'élément qui avait le focus au moment de l'ouverture de la modale. À la fermeture, elle restaure le focus sur cet élément. Si aucun élément ne possédait le focus c'est le lien autour du logo dans l'en-tête qui prend le focus (premier élément de la page après les liens d'évitements).

Vous pouvez modifier ce comportement pour choisir la destination du focus via l'événement dscd.conceal de la modale :

```js
modal.addEventListener('dscd.conceal', (e) => {
    monElement.focus();
});
```

#### Variante de modale avec plusieurs boutons d'ouverture liés

**Exemple de modale avec plusieurs boutons d'ouverture liés**

```HTML
<button aria-controls="modal-multi-button" data-cd-opened="false" type="button" class="cd-btn">Ouvrir la modale (bouton 1)</button>
<button aria-controls="modal-multi-button" data-cd-opened="false" type="button" class="cd-btn">Ouvrir la modale (bouton 2)</button>
<dialog id="modal-multi-button" class="cd-modal" aria-labelledby="modal-multi-button-title">
    <!-- Contenu de la modale -->
</dialog>
```

Quand plusieurs boutons peuvent ouvrir la même modale, l'API du DSCD détecte quel bouton a déclenché l'ouverture. À la fermeture, elle restaure le focus sur cet élément. Si aucun élément ne possédait le focus c'est le lien autour du logo dans l'en-tête qui prend le focus (premier élément de la page après les liens d'évitements).

#### API

Il est possible d'interagir avec les instances du composants en JavaScript via une API.

Cette API est disponible depuis la méthode `window.dscd(instance)` du core.

Exemple :

```js
const elem = document.getElementById('modal');
dscd(elem).modal.disclose();
```

L'ensemble des propriétés et méthodes disponibles sont définies ci-après :

##### modal

:::cd-table[isEnabled]{valign=top multiline=true}
| | |
|------|-----|
| **Description** | Défini si le fonctionnement de la modale est activé ou non |
| **Type** | property |
| **Retour** | Boolean |
| **Exemple** | `dscd(elem).modal.isEnabled = false` |

:::

:::cd-table[conceal]{valign=top multiline=true}
| | |
|:-----|:-----|
| **Description** | Ferme la modale |
| **Type** | function |
| **Arguments** | none |
| **Retour** | none |
| **Exemple** | `dscd(elem).modal.conceal()` |

:::

:::cd-table[disclose]{valign=top multiline=true}
| | |
|:-----|:-----|
| **Description** | Ouvre la modale |
| **Type** | function |
| **Arguments** | none |
| **Retour** | none |
| **Exemple** | `dscd(elem).modal.disclose()` |

:::

:::cd-table[isDisclosed]{valign=top multiline=true}
| | |
|:-----|:-----|
| **Description** | Retourne vrai si la modale est ouverte |
| **Type** | property |
| **Retour** | Boolean |
| **Exemple** | `dscd(elem).modal.isDisclosed` |

:::

:::cd-table[node]{valign=top multiline=true}
| | |
|------|-----|
| **Description** | Renvoie le noeud HTML de l'élément. |
| **Type** | property |
| **Retour** | DOMElement |
| **Exemple** | `dscd(elem).modal.node` |

:::

###### modalButton

:::cd-table[focus]{valign=top multiline=true}
| | |
|:------|:-----|
| **Description** | Replace le focus sur le bouton |
| **Type** | function |
| **Arguments** | none |
| **Retour** | Boolean |
| **Exemple** | `dscd(elem).modalButton.focus()` |

:::

:::cd-table[parent]{valign=top multiline=true}
| | |
|:-----|:-----|
| **Description** | Retourne l'instance du dscd parente, ici la modale |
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
| **Exemple** | `dscd(elem).modalButton.node` |

:::

#### Événements

Le Système de Design fournit des événements personnalisés pour les actions uniques de la part de certains composants réactifs listés sur la page de l'[API Javascript](path:/getting-started/developer/javascript).

Sur la modale, les événements suivants sont disponibles :

:::cd-table[événements]{valign=top multiline=true caption=false}

| Événement | Action | Élément | Attribut |
|------|------|------|------|
| `dscd.conceal` | Fermeture de la modale | Modal | `data-cd-js-modal` |
| `dscd.disclose` | Ouverture de la modale | Modal | `data-cd-js-modal` |
| `dscd.click` | Click sur le bouton d'ouverture | ModalButton | `data-cd-js-modal-button` |

:::

---

### Note de version

[Voir les évolutions sur github](https://github.com/gouvcd/dscd/pulls?q=is%3Apr+is%3Aclosed+is%3Amerged+modal)

::dscd-doc-changelog
