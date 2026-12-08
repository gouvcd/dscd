---
title: Bouton de connexion
shortTitle: Bouton de connexion
description: Présentation du bouton de connexion permettant à l’usager de s’authentifier via un service d’identité reconnu par l’État.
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

- Présentation
- [Démo](./demo/index.md)
- [Design](./design/index.md)
- [Code](./code/index.md)
- [Accessibilité](./accessibility/index.md)

:::

::dscd-doc-storybook{storyId=connect--connect}

### Quand utiliser ce composant ?

Utiliser le bouton de connexion pour proposer une connexion ou une création de compte simplifiée à l’usager, lorsque le service public est raccordé à un service d’identité.

### Comment utiliser ce composant ?

- **Proposer le bouton de connexion en premier mode d’authentification.** Il est positionné au-dessus des autres moyens de connexion proposés.
- **Accompagner le bouton du lien « Qu’est-ce que [Nom du service] ? »**, positionné en dessous, vers la page d’information du service d’identité.
- **Dissocier visuellement vos moyens de connexion natifs** du bouton de connexion, par une séparation visible.
- **Présenter le bouton comme une alternative** à un autre mode d’identification : la notion de « ou » doit figurer clairement.
- **Éviter toute confusion sur la nature du service** : ne pas le placer près de liens, d’icônes ou de boutons de connexion liés à des réseaux sociaux.
- **Ouvrir la page de choix du fournisseur d’identité dans l’onglet actif**, jamais dans une modale ou une fenêtre surgissante.

### Règles éditoriales

- **Garantir la compréhension de l’usager** en accompagnant le bouton d’une phrase qui explique ce qu’est le service d’identité.
- **Écrire le nom du service d’identité toujours de la même façon** partout où il est mentionné.
