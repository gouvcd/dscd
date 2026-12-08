---
boost: 0
sitemap:
  noindex: true
title: Accessibilité du bouton de connexion
shortTitle: Accessibilité du bouton de connexion
description: Règles et recommandations d’accessibilité du bouton de connexion.
shortDescription: Authentification via un service d’identité
keywords: connexion, bouton de connexion, connect, authentification, identité numérique, DSCD, sécurité, accessibilité
excerpt: Le bouton de connexion permet de proposer une méthode de connexion sécurisée en utilisant l’identité numérique d’un service d’identité reconnu par l’État.
summary: Ce composant permet à l’usager de se connecter à un service public en ligne via un service d’identité tiers. Il s’intègre comme option d’authentification prioritaire et suit des règles d’intégration strictes pour rester clair et inspirer confiance.
mesh:
  - component/button
  - layout/page/register
  - layout/page/login
---

## Bouton de connexion

Le bouton de connexion propose à l’usager de se connecter à un service en ligne via un compte existant auprès d’un service d’identité (fournisseur d’identité) reconnu par l’État.

Le service sur lequel l’usager se connecte récupère auprès du service d’identité un identifiant technique unique et des données d’identité vérifiées, qui garantissent l’authentification de l’usager.

> [!NOTE]
> Le DSCD fournit un bouton générique : « [Nom du service] » est à remplacer par le nom du service d’identité retenu par les autorités de la RDC.

:::dscd-doc-tab-navigation

- [Présentation](../index.md)
- [Démo](../demo/index.md)
- [Design](../design/index.md)
- [Code](../code/index.md)
- Accessibilité

:::

Le **bouton de connexion** est conçu pour être accessible et respecter les critères des WCAG 2.2. Voici les points clés à prendre en compte pour en garantir l’accessibilité.

## Interactions clavier

Aucune interaction au clavier spécifique au composant.

## Règles d’accessibilité

### Structure

Le **bouton de connexion** est structuré dans un élément `button`. Il est possible de le structurer dans un élément `a href` si besoin.

Le **lien « Qu’est-ce que [Nom du service] ? »** s’ouvre dans un nouvel onglet ou une nouvelle fenêtre. Ajouter un attribut `title` qui reprend l’intitulé du lien pour l’indiquer.
Ex. `title="Qu’est-ce que [Nom du service] ? - nouvelle fenêtre"`

### Icône

L’icône de compte est décorative : elle est insérée en CSS et n’est pas restituée par les technologies d’assistance.

### Contrastes de couleurs

Le texte du bouton et du lien utilise les couleurs du DSCD prévues pour un contraste suffisant en thème clair et en thème sombre. Vérifier les contrastes si le nom du service d’identité est long ou si le bouton est placé sur un fond coloré.

---

### Références

- [Règles pour l’accessibilité des contenus web (WCAG 2.2)](https://www.w3.org/TR/WCAG22/)
