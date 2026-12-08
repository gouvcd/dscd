---
boost: 0
sitemap:
  noindex: true
title: Démonstration du bouton de connexion
shortTitle: Démonstration du bouton de connexion
description: Illustration du fonctionnement du bouton de connexion à travers des exemples interactifs.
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
- Démo
- [Design](../design/index.md)
- [Code](../code/index.md)
- [Accessibilité](../accessibility/index.md)

:::

::dscd-doc-storybook{storyId=connect--docs}
