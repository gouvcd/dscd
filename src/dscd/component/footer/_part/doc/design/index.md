---
boost: 0
sitemap:
  noindex: true
title: Design du pied de page
shortTitle: Design du Pied de page
description: Présentation des choix graphiques, des principes visuels et des variantes disponibles du composant Pied de page.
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
- Design
- [Code](../code/index.md)
- [Accessibilité](../accessibility/index.md)

:::

:::dscd-doc-anatomy{col=12}

![Anatomie du pied de page](../_asset/anatomy/anatomy-1.png)

::dscd-doc-pin[Une bordure supérieure]{required=true add="marquant la séparation entre le corps de la page et le pied de page"}

::dscd-doc-pin[Un titre de catégorie]

::dscd-doc-pin[Un fond gris]{required=true add="dédié au bloc de liens de navigation"}

::dscd-doc-pin[Un logo opérateur]{add="au format vertical ou horizontal"}

::dscd-doc-pin[Le bloc marque]{required=true}

::dscd-doc-pin[Un libellé “Nos partenaires”]

::dscd-doc-pin[Un séparateur entre les blocs]{required=true}

::dscd-doc-pin[Une liste de liens liés aux obligations légales]{required=true add="à définir en fonction du site mais incluant a minima “Accessibilité : non/partiellement/totalement conforme”, “Mentions légales” et “Données personnelles et gestions des cookies”"}

::dscd-doc-pin[Une mention de la licence]{required=true add="“Sauf mention contraire, tous les contenus de ce site sont sous licence etalab-2.0”"}

::dscd-doc-pin[Un texte de présentation]

::dscd-doc-pin[Les quatre liens de références de l'écosystème institutionnel]{required=true}

::dscd-doc-pin[Les logos des partenaires additionnels]{add="ferrés à droite"}

::dscd-doc-pin[Des séparateurs verticaux]{required=true add="entre les liens d’obligations légales"}

::dscd-doc-pin[Un bouton d’accès aux paramètres d’affichage]

:::

### Variations

**Pied de page en berne**

::dscd-doc-storybook{storyId=footer--footer args="{ isMourning: true }"}

Lors des périodes de deuil national, il est possible d’utiliser la version en berne du footer. Le rendu en berne du bloc marque reste à définir avec les armoiries officielles.

### Tailles

La largeur du pied de page est de taille fixe et prend les 12 colonnes disponibles de la grille.

### États

Le pied de page n’est sujet à aucun changement d’état.

### Personnalisation

Le pied de page n’est pas personnalisable.

Toutefois, certains éléments sont optionnels - voir [la structure du composant](#pied-de-page).

::::dscd-doc-guidelines

:::dscd-doc-guideline[✅ À faire]{col=12 valid=true}

![](../_asset/custom/do-1.png)

Considérer que chaque élément du pied de page a une place définie.

:::

::::

::::dscd-doc-guidelines

:::dscd-doc-guideline[❌ À ne pas faire]{col=12 valid=false}

![](../_asset/custom/dont-1.png)

Ne pas modifier le positionnement des éléments du pied de page.

:::

::::

::::dscd-doc-guidelines

:::dscd-doc-guideline[❌ À ne pas faire]{col=12 valid=false}

![](../_asset/custom/dont-2.png)

Ne pas modifier les liens obligatoires de l’écosystème de l’Etat.

:::

::::
