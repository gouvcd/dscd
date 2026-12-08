---
boost: 0
sitemap:
  noindex: true
title: Code du Pied de page
shortTitle: Code du Pied de page
description: Mise à disposition des extraits de code, de l’API et de la documentation technique du composant Pied de page.
shortDescription: Informations complémentaires en bas de page
keywords: pied de page, footer, navigation secondaire, DSCD, accessibilité, informations légales, design système
cover: ../_asset/cover/cover.png
excerpt: Le composant Pied de page structure les informations secondaires d’un site, comme les mentions légales, les liens institutionnels et les coordonnées, tout en facilitant la navigation de fin de parcours.
summary: Ce composant permet de clore chaque page avec un ensemble structuré d’informations complémentaires, de liens obligatoires et de repères institutionnels. Il peut inclure des blocs de liens, une description du service, un bloc marque, et une mention légale normalisée. Le pied de page est non personnalisable, s’intègre sur l’ensemble des pages d’un site public, et respecte les exigences d’accessibilité et de cohérence éditoriale.
mesh:
  - component/header
  - component/navigation
  - component/follow
---

## Pied de page

Le pied de page est un élément de navigation secondaire mis à disposition de l’usager pour qu’il poursuive son parcours. Il propose également des éléments d’information complémentaires.

:::dscd-doc-tab-navigation

- [Présentation](../index.md)
- [Démo](../demo/index.md)
- [Design](../design/index.md)
- Code
- [Accessibilité](../accessibility/index.md)

:::

### HTML

Le composant **Pied de page** est constitué d'un élément `<footer>` de classe `cd-footer`, avec l'attribut `role="contentinfo"`, et un attribut `id` pour le lier au lien d'évitement "pied de page" via une ancre.

- Un premier bloc, optionnel, de navigation permet d'ajouter des liens de navigations. Il s'agit d'un élément `<div>` de classe `cd-footer__top`.
  - Ce bloc doit contenir un élément `<div>` de classe `cd-container` qui permet de centrer le contenu ainsi qu'une [grille](../../../../../core/_part/doc/index.md) pour structurer les liens en colonnes.
  - Utiliser la grille avec espacement entre les colonnes `cd-grid-row--gutters`. Ajouter autant de colonnes que nécessaire pour structurer les liens.
  - Dans chaque colonne ajouter :
    - Une catégorie de liens, optionnelle, avec un titre `<h2>`, ou autre niveau d'entête, de classe `cd-footer__top-cat`. Le libellé de la catégorie peut être un lien `<a>`.
    - Une liste de liens, `<ul>` de classe `cd-footer__top-list`, avec des liens `<a>` de classe `cd-footer__top-link`.
- Puis les blocs suivant, contenu dans un élément `<div>` de classe `cd-container` pour centrer le contenu.
  - Le corps du pied de page, un élément `<div>` de classe `cd-footer__body` contenant :
    - Un bloc marque (voir [Marque de l'état](#)), un élément `<div>` de classes `cd-footer__brand` et `cd-enlarge-link`.
      - Il contient à minima le bloc-marque, il s'agit du composant [bloc-marque de l'état](../../../../logo/_part/doc/code/index.md) de classe `cd-logo`. Celui-ci doit être inséré dans un lien `<a>` pointant vers la page d'accueil et avec un attribut `title="Retour à l’accueil du site - Nom de l’entité (ministère, secrétariat d‘état, gouvernement)"`.
      - Il peut aussi contenir un logo opérateur de l'État, une image (ou SVG) de classe `cd-footer__logo`.
        - Utiliser un attribut `style="width:10rem;"`, avec comme valeur la largeur du logo en fonction de son format (10rem pour du 16:9). Ne pas dépasser 10rem (160px) de largeur et 5.625rem (90px) de hauteur.
        - L'attribut `alt` doit être renseigné avec le nom de l'opérateur.
        - Le lien pointant vers l'accueil est alors positionné au niveau du logo de l'opérateur, il est automatiquement étendu à toute la zone du bloc marque.
        - L'attribut `title` du lien doit être renseigné sous la forme "Retour à l’accueil du site - [texte alternatif de l’image (nom de l'opérateur ou du site serviciel)] - République Démocratique du Congo".
    - Un bloc de contenu, un élément `<div>` de classe `cd-footer__content` contenant :
      - Une description du site, optionnelle, un élément `<p>` de classe `cd-footer__content-desc`. La description doit être concise et informative, ne pas dépasser 3 lignes.
      - Une liste de liens, **obligatoire et non modifiable**, `<ul>` de classe `cd-footer__content-list`, avec des `<li>` de classe `cd-footer__content-item`, et des liens `<a>` de classe `cd-footer__content-link`.
        - Les liens doivent être ordonnés dans cet ordre : Portail du gouvernement, Services publics, Journal officiel, Données publiques
        - Les liens doivent pointer vers les sites respectifs en s'ouvrant dans une nouvelle fenêtre.
  - Le bloc logos partenaires, optionnel, une `<div>`de classe `cd-footer__partners`. Ce bloc contient :
    - Un titre `<h2>`, ou autre niveau d'entête, de classe `cd-footer__partners-title`.
    - Un conteneur `cd-footer__partners-logos` permettant de positionner un bloc de logo principal `<div>` de classe `cd-footer__partners-main` et/ou un bloc de logos secondaires `<div>` de classe `cd-footer__partners-sub` (utiliser une liste `<ul><li>` s'il y en a plusieurs).
      - Chaque logo est formé d'une image (ou SVG) de classe `cd-footer__logo`.
        - Utiliser un attribut `style="height: 5.625rem"`, avec comme valeur la hauteur max désirée. Uniformiser la hauteur des logos pour une meilleure lisibilité.
        - L'attribut `alt` doit être renseigné avec le nom du partenaire.
        - Un lien pointant vers le site du partenaire peut englober l'image du logo partenaire.
  - Le bas du pied de page, obligatoire, un élément `<div>` de classe `cd-footer__bottom` contenant :
    - Une liste de liens liés aux obligations légales, `<ul>` de classe `cd-footer__bottom-list`, `<li>` de classe `cd-footer__bottom-item`, et des liens `<a>` de classe `cd-footer__bottom-link`. Cette liste doit être définie en fonction du site, toutefois les liens & contenus suivants sont obligatoires : “accessibilité : non/partiellement/totalement conforme”, mentions légales, données personnelles et gestion des cookies.
    - Une mention de la licence, contenu dans une `<div>` de classe `cd-footer__bottom-copy`, sous forme d'un paragraphe avec l'intitulé : “Sauf mention explicite de propriété intellectuelle détenue par des tiers, les contenus de ce site sont proposés sous licence etalab-2.0” (ajouter un lien vers la licence)

**Exemple de structure minimale**

:::cd-accordion[Déplier pour voir le code]{id=footer-structure-minimale}

```html
<footer class="cd-footer" role="contentinfo">
    <div class="cd-container">
        <div class="cd-footer__body">
            <div class="cd-footer__brand cd-enlarge-link">
                <a id="footer-brand-link-6954" title="Retour à l’accueil du site - Nom de l’entité (ministère, secrétariat d‘état, gouvernement)" href="/">
                    <p class="cd-logo">
                        Intitulé
                        <br>officiel
                    </p>
                </a>
            </div>
            <div class="cd-footer__content">
                <p class="cd-footer__content-desc">Lorem [...] elit ut.</p>
                <ul class="cd-footer__content-list">
                    <li class="cd-footer__content-item">
                        <a title="Portail du gouvernement - nouvelle fenêtre" href="#" target="_blank" rel="noopener external" class="cd-footer__content-link">Portail du gouvernement</a>
                    </li>
                    <li class="cd-footer__content-item">
                        <a title="Services publics - nouvelle fenêtre" href="#" target="_blank" rel="noopener external" class="cd-footer__content-link">Services publics</a>
                    </li>
                    <li class="cd-footer__content-item">
                        <a title="Journal officiel - nouvelle fenêtre" href="#" target="_blank" rel="noopener external" class="cd-footer__content-link">Journal officiel</a>
                    </li>
                    <li class="cd-footer__content-item">
                        <a title="Données publiques - nouvelle fenêtre" href="#" target="_blank" rel="noopener external" class="cd-footer__content-link">Données publiques</a>
                    </li>
                </ul>
            </div>
        </div>
        <div class="cd-footer__bottom">
            <ul class="cd-footer__bottom-list">
                <li class="cd-footer__bottom-item">
                    <a href="[url - à modifier]" class="cd-footer__bottom-link">Plan du site</a>
                </li>
                <li class="cd-footer__bottom-item">
                    <a href="[url - à modifier]" class="cd-footer__bottom-link">Accessibilité : non/partiellement/totalement conforme</a>
                </li>
                <li class="cd-footer__bottom-item">
                    <a href="[url - à modifier]" class="cd-footer__bottom-link">Mentions légales</a>
                </li>
                <li class="cd-footer__bottom-item">
                    <a href="[url - à modifier]" class="cd-footer__bottom-link">Données personnelles</a>
                </li>
                <li class="cd-footer__bottom-item">
                    <a href="[url - à modifier]" class="cd-footer__bottom-link">Gestion des cookies</a>
                </li>
            </ul>
            <div class="cd-footer__bottom-copy">
                <p>Sauf mention explicite de propriété intellectuelle détenue par des tiers, les contenus de ce site sont proposés sous <a href="https://github.com/etalab/licence-ouverte/blob/master/LO.md" target="_blank" rel="noopener external" title="Licence etalab - nouvelle fenêtre">licence etalab-2.0</a>
                </p>
            </div>
        </div>
    </div>
</footer>
```

:::

**Exemple de structure complète**
Cet exemple inclut un bloc de navigation, un bloc-marque avec logo opérateur, et un bloc de logos partenaires, en plus du contenu minimal.

:::cd-accordion[Déplier pour voir le code]{id=footer-structure-complete}

```html
<footer class="cd-footer" role="contentinfo">
    <div class="cd-footer__top">
        <div class="cd-container">
            <div class="cd-grid-row cd-grid-row--start cd-grid-row--gutters">
                <div class="cd-col-12 cd-col-sm-3 cd-col-md-2">
                    <h2 class="cd-footer__top-cat">
                        Nom de la catégorie
                    </h2>
                    <ul class="cd-footer__top-list">
                        <li>
                            <a href="#" class="cd-footer__top-link">Lien de navigation</a>
                        </li>
                        <li>
                            <a href="#" class="cd-footer__top-link">Lien de navigation</a>
                        </li>
                        <li>
                            <a href="#" class="cd-footer__top-link">Lien de navigation</a>
                        </li>
                        <li>
                            <a href="#" class="cd-footer__top-link">Lien de navigation</a>
                        </li>
                        <li>
                            <a href="#" class="cd-footer__top-link">Lien de navigation</a>
                        </li>
                        <li>
                            <a href="#" class="cd-footer__top-link">Lien de navigation</a>
                        </li>
                    </ul>
                </div>
                <div class="cd-col-12 cd-col-sm-3 cd-col-md-2">
                    <h2 class="cd-footer__top-cat">
                        Nom de la catégorie
                    </h2>
                    <ul class="cd-footer__top-list">
                        <li>
                            <a href="#" class="cd-footer__top-link">Lien de navigation</a>
                        </li>
                        <li>
                            <a href="#" class="cd-footer__top-link">Lien de navigation</a>
                        </li>
                        <li>
                            <a href="#" class="cd-footer__top-link">Lien de navigation</a>
                        </li>
                        <li>
                            <a href="#" class="cd-footer__top-link">Lien de navigation</a>
                        </li>
                        <li>
                            <a href="#" class="cd-footer__top-link">Lien de navigation</a>
                        </li>
                        <li>
                            <a href="#" class="cd-footer__top-link">Lien de navigation</a>
                        </li>
                    </ul>
                </div>
                <div class="cd-col-12 cd-col-sm-3 cd-col-md-2">
                    <h2 class="cd-footer__top-cat">
                        Nom de la catégorie
                    </h2>
                    <ul class="cd-footer__top-list">
                        <li>
                            <a href="#" class="cd-footer__top-link">Lien de navigation</a>
                        </li>
                        <li>
                            <a href="#" class="cd-footer__top-link">Lien de navigation</a>
                        </li>
                        <li>
                            <a href="#" class="cd-footer__top-link">Lien de navigation</a>
                        </li>
                        <li>
                            <a href="#" class="cd-footer__top-link">Lien de navigation</a>
                        </li>
                        <li>
                            <a href="#" class="cd-footer__top-link">Lien de navigation</a>
                        </li>
                        <li>
                            <a href="#" class="cd-footer__top-link">Lien de navigation</a>
                        </li>
                    </ul>
                </div>
                <div class="cd-col-12 cd-col-sm-3 cd-col-md-2">
                    <h2 class="cd-footer__top-cat">
                        Nom de la catégorie
                    </h2>
                    <ul class="cd-footer__top-list">
                        <li>
                            <a href="#" class="cd-footer__top-link">Lien de navigation</a>
                        </li>
                        <li>
                            <a href="#" class="cd-footer__top-link">Lien de navigation</a>
                        </li>
                        <li>
                            <a href="#" class="cd-footer__top-link">Lien de navigation</a>
                        </li>
                        <li>
                            <a href="#" class="cd-footer__top-link">Lien de navigation</a>
                        </li>
                        <li>
                            <a href="#" class="cd-footer__top-link">Lien de navigation</a>
                        </li>
                        <li>
                            <a href="#" class="cd-footer__top-link">Lien de navigation</a>
                        </li>
                    </ul>
                </div>
                <div class="cd-col-12 cd-col-sm-3 cd-col-md-2">
                    <h2 class="cd-footer__top-cat">
                        Nom de la catégorie
                    </h2>
                    <ul class="cd-footer__top-list">
                        <li>
                            <a href="#" class="cd-footer__top-link">Lien de navigation</a>
                        </li>
                        <li>
                            <a href="#" class="cd-footer__top-link">Lien de navigation</a>
                        </li>
                        <li>
                            <a href="#" class="cd-footer__top-link">Lien de navigation</a>
                        </li>
                        <li>
                            <a href="#" class="cd-footer__top-link">Lien de navigation</a>
                        </li>
                        <li>
                            <a href="#" class="cd-footer__top-link">Lien de navigation</a>
                        </li>
                        <li>
                            <a href="#" class="cd-footer__top-link">Lien de navigation</a>
                        </li>
                    </ul>
                </div>
                <div class="cd-col-12 cd-col-sm-3 cd-col-md-2">
                    <h2 class="cd-footer__top-cat">
                        Nom de la catégorie
                    </h2>
                    <ul class="cd-footer__top-list">
                        <li>
                            <a href="#" class="cd-footer__top-link">Lien de navigation</a>
                        </li>
                        <li>
                            <a href="#" class="cd-footer__top-link">Lien de navigation</a>
                        </li>
                        <li>
                            <a href="#" class="cd-footer__top-link">Lien de navigation</a>
                        </li>
                        <li>
                            <a href="#" class="cd-footer__top-link">Lien de navigation</a>
                        </li>
                        <li>
                            <a href="#" class="cd-footer__top-link">Lien de navigation</a>
                        </li>
                        <li>
                            <a href="#" class="cd-footer__top-link">Lien de navigation</a>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    </div>
    <div class="cd-container">
        <div class="cd-footer__body">
            <div class="cd-footer__brand cd-enlarge-link">
                <p class="cd-logo">
                    République
                    <br>Française
                </p>
                <a title="Retour à l’accueil du site - [À MODIFIER - texte alternatif de l’image : nom de l'opérateur ou du site serviciel] - République Démocratique du Congo" href="/" class="cd-footer__brand-link">
                    <img class="cd-footer__logo" style="width:10rem;" src="../../../example/img/placeholder.16x9.png" alt="[À MODIFIER - texte alternatif de l’image]" />
                </a>
            </div>
            <div class="cd-footer__content">
                <p class="cd-footer__content-desc">Lorem [...] elit ut.</p>
                <ul class="cd-footer__content-list">
                    <li class="cd-footer__content-item">
                        <a title="Portail du gouvernement - nouvelle fenêtre" href="#" target="_blank" rel="noopener external" class="cd-footer__content-link">Portail du gouvernement</a>
                    </li>
                    <li class="cd-footer__content-item">
                        <a title="Services publics - nouvelle fenêtre" href="#" target="_blank" rel="noopener external" class="cd-footer__content-link">Services publics</a>
                    </li>
                    <li class="cd-footer__content-item">
                        <a title="Journal officiel - nouvelle fenêtre" href="#" target="_blank" rel="noopener external" class="cd-footer__content-link">Journal officiel</a>
                    </li>
                    <li class="cd-footer__content-item">
                        <a title="Données publiques - nouvelle fenêtre" href="#" target="_blank" rel="noopener external" class="cd-footer__content-link">Données publiques</a>
                    </li>
                </ul>
            </div>
        </div>
        <div class="cd-footer__partners">
            <h2 class="cd-footer__partners-title">Nos partenaires</h2>
            <div class="cd-footer__partners-logos">
                <div class="cd-footer__partners-main">
                    <a class="cd-footer__partners-link" href="">
                        <img class="cd-footer__logo" style="height: 5.625rem" src="../../../example/img/placeholder.16x9.png" alt="[À MODIFIER - texte alternatif de l’image]" />
                    </a>
                </div>
                <div class="cd-footer__partners-sub">
                    <ul>
                        <li>
                            <a class="cd-footer__partners-link" href="">
                                <img class="cd-footer__logo" style="height: 5.625rem" src="../../../example/img/placeholder.16x9.png" alt="[À MODIFIER - texte alternatif de l’image]" />
                            </a>
                        </li>
                        <li>
                            <a class="cd-footer__partners-link" href="">
                                <img class="cd-footer__logo" style="height: 5.625rem" src="../../../example/img/placeholder.1x1.png" alt="[À MODIFIER - texte alternatif de l’image]" />
                            </a>
                        </li>
                        <li>
                            <a class="cd-footer__partners-link" href="">
                                <img class="cd-footer__logo" style="height: 5.625rem" src="../../../example/img/placeholder.9x16.png" alt="[À MODIFIER - texte alternatif de l’image]" />
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
        <div class="cd-footer__bottom">
            <ul class="cd-footer__bottom-list">
                <li class="cd-footer__bottom-item">
                    <a href="[url - à modifier]" class="cd-footer__bottom-link">Plan du site</a>
                </li>
                <li class="cd-footer__bottom-item">
                    <a href="[url - à modifier]" class="cd-footer__bottom-link">Accessibilité : non/partiellement/totalement conforme</a>
                </li>
                <li class="cd-footer__bottom-item">
                    <a href="[url - à modifier]" class="cd-footer__bottom-link">Mentions légales</a>
                </li>
                <li class="cd-footer__bottom-item">
                    <a href="[url - à modifier]" class="cd-footer__bottom-link">Données personnelles</a>
                </li>
                <li class="cd-footer__bottom-item">
                    <a href="[url - à modifier]" class="cd-footer__bottom-link">Gestion des cookies</a>
                </li>
            </ul>
            <div class="cd-footer__bottom-copy">
                <p>Sauf mention explicite de propriété intellectuelle détenue par des tiers, les contenus de ce site sont proposés sous <a href="https://github.com/etalab/licence-ouverte/blob/master/LO.md" target="_blank" rel="noopener external" title="Licence etalab - nouvelle fenêtre">licence etalab-2.0</a>
                </p>
            </div>
        </div>
    </div>
</footer>
```

:::

---

### CSS

#### Installation du CSS

Pour fonctionner correctement le style CSS du composant et de ses dépendances doivent être importés. L'import doit se faire avant le contenu de la page dans la partie `<head>`, et de préférence avec les fichiers minifiés, car plus légers.

Il est possible d'importer les fichiers CSS avec un niveau de granularité adapté à vos besoins. Voir le découpage des fichiers CSS du DSCD dans la [documentation dédiée](path:/getting-started/developer/get-started#les-css).

:::cd-table[Dépendances CSS]{valign=top scroll=false}

| Dépendance | Obligatoire |
|------------|-------------|
| Core       | Oui         |
| Logo       | Oui         |
| Footer     | Oui         |

:::

**Exemple d'imports CSS**

```html
<link href="dist/core/core.min.css" rel="stylesheet">
<link href="dist/component/logo/logo.min.css" rel="stylesheet">
<link href="dist/component/footer/footer.min.css" rel="stylesheet">
```

---

### JavaScript

Le composant Pied de page **ne nécessite pas l'utilisation de JavaScript** pour son fonctionnement de base.

---

### Note de version

[Voir les évolutions sur github](https://github.com/gouvcd/dscd/pulls?q=is%3Apr+is%3Aclosed+is%3Amerged+footer+)

::dscd-doc-changelog
