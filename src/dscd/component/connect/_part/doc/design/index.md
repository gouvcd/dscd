---
boost: 0
sitemap:
  noindex: true
title: Design du bouton de connexion
shortTitle: Design du bouton de connexion
description: 'Règles de conception du bouton de connexion : anatomie, emplacement, couleurs et personnalisation.'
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
- Design
- [Code](../code/index.md)
- [Accessibilité](../accessibility/index.md)

:::

### Anatomie

Le bouton de connexion est composé :

1. d’une icône de compte, à gauche ;
2. du texte « S’identifier avec », qui peut être traduit mais pas modifié ;
3. du nom du service d’identité, en gras ;
4. d’un lien « Qu’est-ce que [Nom du service] ? » placé sous le bouton.

### Emplacement

- Placer le bouton en tête des moyens de connexion, au-dessus du formulaire identifiant / mot de passe.
- Séparer le bouton des autres moyens de connexion par un séparateur portant la mention « ou ».

### Couleurs

Le bouton utilise la couleur d’action principale du DSCD (`blue-cd`), en thème clair comme en thème sombre. Ne pas modifier ses couleurs.

### Personnalisation

Le bouton de connexion n’est pas personnalisable :

- ✅ Utiliser le bouton tel que fourni par le DSCD, avec son lien d’information.
- ❌ Ne pas modifier sa forme, sa taille, son icône ou ses couleurs.
- ❌ Ne pas supprimer le lien « Qu’est-ce que [Nom du service] ? ».
- ❌ Ne pas l’afficher à côté de boutons de connexion de réseaux sociaux.
