---
boost: 0
sitemap:
  noindex: true
title: Code du bouton de connexion
shortTitle: Code du bouton de connexion
description: Extraits de code et documentation technique du bouton de connexion.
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
- Code
- [Accessibilité](../accessibility/index.md)

:::

### HTML

#### Structure du composant

- Un élément `<div>` de classe `cd-connect-group` contient le bouton et un lien d’information.
  - Le bouton est un élément `<button>` de classe `cd-connect`. Il contient deux éléments `<span>` :
    - le texte « S’identifier avec », de classe `cd-connect__login` (il peut être traduit mais pas modifié) ;
    - le nom du service d’identité, de classe `cd-connect__brand`.
  - Le lien d’information est un élément `<a>` dans un `<p>`. Il s’ouvre dans une nouvelle fenêtre et son intitulé peut être traduit mais pas modifié.

**Structure HTML du bouton de connexion**

```HTML
<div class="cd-connect-group">
    <button class="cd-connect" type="button">
        <span class="cd-connect__login">S’identifier avec</span>
        <span class="cd-connect__brand">[Nom du service]</span>
    </button>
    <p>
        <a href="[URL du service]" target="_blank" rel="noopener" title="Qu’est-ce que [Nom du service] ? - nouvelle fenêtre">Qu’est-ce que [Nom du service] ?</a>
    </p>
</div>
```

Le bouton peut aussi être un lien `<a href>` : la classe `cd-connect` reste la même.

---

### CSS

#### Installation du CSS

Le style du composant et de ses dépendances doit être importé dans la partie `<head>` de la page, avant le contenu.

:::cd-table[Dépendances CSS]{valign=top scroll=false}

| Dépendance | Obligatoire |
|------------|-------------|
| Core       | Oui         |
| Connect    | Oui         |

:::

**Exemple d’imports CSS**

```HTML
<link href="dist/core/core.min.css" rel="stylesheet">
<link href="dist/component/connect/connect.min.css" rel="stylesheet">
```

Une version <span lang="en">**standalone**</span> du bouton est également disponible, pour l’utiliser **en dehors du DSCD**. Ce fichier CSS comprend le minimum requis du core et le style du bouton.

```HTML
<link href="standalone/component/connect/connect.standalone.min.css" rel="stylesheet">
```

#### Classes CSS

- `.cd-connect-group` : conteneur du bouton et du lien d’information.
- `.cd-connect` : bouton de connexion.
- `.cd-connect__login` : texte « S’identifier avec ».
- `.cd-connect__brand` : nom du service d’identité.
- `.cd-connect-group p` : conteneur du lien d’information.
- `.cd-connect-group a` : lien d’information.

---

### JavaScript

Le composant ne nécessite pas de JavaScript du DSCD. La cinématique d’authentification (redirection vers le fournisseur d’identité, retour vers le service) est décrite dans la documentation technique du service d’identité retenu.

---

### Note de version

::dscd-doc-changelog
