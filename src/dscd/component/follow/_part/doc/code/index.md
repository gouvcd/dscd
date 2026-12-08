---
boost: 0
sitemap:
  noindex: true
title: Code de la Lettre d'information et des réseaux sociaux
shortTitle: Code de la Lettre d'information et réseaux sociaux
description: Mise à disposition des extraits de code, de l’API et de la documentation technique du composant Lettre d'information et des réseaux sociaux.
shortDescription: Inscription à une lettre d’info et accès aux réseaux sociaux.
keywords: lettre d’information, follow, newsletter, réseaux sociaux, footer, interface, composant, design system, RGPD, accessibilité, usager
cover: ./_asset/cover/cover.png
excerpt: Ce document présente le composant Lettre d’information et réseaux sociaux, destiné à favoriser l’abonnement et la consultation des comptes sociaux, avec recommandations d’intégration et règles éditoriales.
summary: Ce contenu décrit le composant Lettre d’information et réseaux sociaux, conçu pour permettre aux usagers de s’abonner à une ou plusieurs lettres d’information et de consulter les réseaux sociaux de l’entité. Il précise les recommandations d’intégration, notamment sa position dans la page, et les consignes éditoriales telles que l’adaptation du message selon le contexte ou les mentions relatives à l’utilisation des données personnelles. Ce guide s’adresse aux équipes chargées de la conception éditoriale et technique des sites web publics.
mesh:
  - component/button
  - component/input
---

## Lettre d'information et Réseaux Sociaux

La lettre d’information et réseaux sociaux est un ensemble d’éléments d’interaction avec l’interface permettant à l’usager de s’inscrire à (aux) lettre(s) d’information proposée(s), ainsi que des liens vers les réseaux sociaux de l’entité.

:::dscd-doc-tab-navigation

- [Présentation](../index.md)
- [Démo](../demo/index.md)
- [Design](../design/index.md)
- Code
- [Accessibilité](../accessibility/index.md)

:::

### HTML

Le composant **Lettre d'information et Réseaux Sociaux** est composé de :

- Un conteneur `<div` de classe `cd-follow` pour l'ensemble du composant avec à l'intérieur une grille d'une ou deux colonnes.
  - Un bloc `cd-follow__newsletter` pour la newsletter contenant :
    - Un élément `<div>` avec un titre `<h2>`de classe `cd-h5` et une description `<p class="cd-text--sm">`.
    - Un second élément `<div>` contenant :
      - Soit un formulaire `<form>` avec un champ de saisie de type `email`, un bouton, et un texte de description additionnelle.
      - Soit un bouton "S'abonner" qui ouvre une modale ou execute un script.
      - Une fois la souscription effectuée, une alerte de confirmation `cd-alert cd-alert--success` remplace le formulaire ou le bouton.
  - Et/ou un bloc `cd-follow__social` pour les réseaux sociaux contenant :
    - Un titre `<h2>` de classe `cd-h5`.
    - Un groupe de boutons de réseaux sociaux :
      - Les boutons sont des liens `<a>` avec une classe `cd-btn` et une classe `cd-btn--NOM-RESEAU`.

**Exemple de structure HTML complète**

:::cd-accordion[Déplier pour voir le code]{id=follow-structure}

```HTML
<div class="cd-follow">
    <div class="cd-container">
        <div class="cd-grid-row">
            <div class="cd-col-12 cd-col-md-8">
                <div class="cd-follow__newsletter">
                    <div>
                        <h2 class="cd-h5">Abonnez-vous à notre lettre d’information</h2>
                        <p class="cd-text--sm">Lorem ipsum (...) finibus et.</p>
                    </div>
                    <div>
                        <form action="">
                            <div class="cd-input-group">
                                <label class="cd-label" for="newsletter-email">
                                    Votre adresse électronique (ex. : nom@example.com)
                                </label>
                                <div class="cd-input-wrap cd-input-wrap--addon">
                                    <input class="cd-input" title="Votre adresse électronique (ex. : nom@example.com)" autocomplete="email" aria-describedby="newsletter-email-hint-text newsletter-email-messages" placeholder="Votre adresse électronique (ex. : nom@example.com)" id="newsletter-email" type="email">
                                    <button title="S‘abonner à notre lettre d’information" type="button" class="cd-btn">S'abonner</button>
                                </div>
                                <div class="cd-messages-group" id="newsletter-email-messages" aria-live="polite">
                                </div>
                            </div>
                            <p id="newsletter-email-hint-text" class="cd-hint-text">En renseignant votre adresse électronique, vous acceptez de recevoir nos actualités par courriel. Vous pouvez vous désinscrire à tout moment à l’aide des liens de désinscription ou en nous contactant.</p>
                        </form>
                    </div>
                </div>
            </div>
            <div class="cd-col-12 cd-col-md-4">
                <div class="cd-follow__social">
                    <h2 class="cd-h5">Suivez-nous<br> sur les réseaux sociaux</h2>
                    <ul class="cd-btns-group">
                        <li>
                            <a title="[À MODIFIER - Intitulé du lien] - nouvelle fenêtre" href="[À MODIFIER - Lien vers le facebook de l'organisation]" target="_blank" rel="noopener external" class="cd-btn--facebook cd-btn">Facebook</a>
                        </li>
                        <li>
                            <a title="[À MODIFIER - Intitulé du lien] - nouvelle fenêtre" href="[À MODIFIER - Lien vers le twitter de l'organisation]" target="_blank" rel="noopener external" class="cd-btn--twitter-x cd-btn">X (anciennement Twitter)</a>
                        </li>
                        <li>
                            <a title="[À MODIFIER - Intitulé du lien] - nouvelle fenêtre" href="[À MODIFIER - Lien vers le linkedin de l'organisation]" target="_blank" rel="noopener external" class="cd-btn--linkedin cd-btn">Linkedin</a>
                        </li>
                        <li>
                            <a title="[À MODIFIER - Intitulé du lien] - nouvelle fenêtre" href="[À MODIFIER - Lien vers l'instagram de l'organisation]" target="_blank" rel="noopener external" class="cd-btn--instagram cd-btn">Instagram</a>
                        </li>
                        <li>
                            <a title="[À MODIFIER - Intitulé du lien] - nouvelle fenêtre" href="[À MODIFIER - Lien vers le youtube de l'organisation]" target="_blank" rel="noopener external" class="cd-btn--youtube cd-btn">Youtube</a>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    </div>
</div>
```

:::

**Exemple de bloc newsletter avec bouton**

:::cd-accordion[Déplier pour voir le code]{id=follow-bouton}

```HTML
<div class="cd-follow__newsletter">
    <div>
        <h2 class="cd-h5">Abonnez-vous à notre lettre d’information</h2>
        <p class="cd-text--sm">Lorem ipsum (...) finibus et.</p>
    </div>
    <div>
        <div class="cd-btns-group cd-btns-group--inline-md">
            <button title="S‘abonner à notre lettre d’information" type="button" class="cd-btn">S'abonner</button>
        </div>
    </div>
</div>
```

:::

**Exemple de bloc newsletter avec confirmation**

:::cd-accordion[Déplier pour voir le code]{id=follow-succes}

```HTML
<div class="cd-follow__newsletter">
    <div>
        <h2 class="cd-h5">Abonnez-vous à notre lettre d’information</h2>
        <p class="cd-text--sm">Lorem ipsum (...) finibus et.</p>
    </div>
    <div>
        <div class="cd-alert cd-alert--success">
            <p>Votre inscription a bien été prise en compte.</p>
        </div>
    </div>
</div>
```

:::

>[!NOTE]
> Si vous souhaitez n'utiliser qu'un seul bloc (newsletter ou réseaux sociaux), vous pouvez retirer le bloc inutilisé en retirant la colone de la grille correspondant. La colone restante doit prendre la classe `cd-col-12`.

---

### CSS

#### Installation du CSS

Pour fonctionner correctement le style CSS du composant et de ses dépendances doivent être importés. L'import doit se faire avant le contenu de la page dans la partie `<head>`, et de préférence avec les fichiers minifiés, car plus légers.

Il est possible d'importer les fichiers CSS avec un niveau de granularité adapté à vos besoins. Voir le découpage des fichiers CSS du DSCD dans la [documentation dédiée](path:/getting-started/developer/get-started#les-css).

:::cd-table[Dépendances CSS]{valign=top multiline=true}

| Dépendance | Obligatoire | Remarque |
|------------|-------------| ---------|
| Core       | Oui         |          |
| Button     | Oui         |          |
| Follow     | Oui         |          |
| Form       | Non         | Uniquement pour la variation avec champ de saisie |
| Input      | Non         | Uniquement pour la variation avec champ de saisie |
| Alert      | Non         | Uniquement pour ajouter une alerte de confirmation |
| Utility    | Non         | Uniquement pour l'ajout d'icône custom |

:::

**Exemple d'imports CSS**

```HTML
<link href="dist/core/core.min.css" rel="stylesheet">
<link href="dist/component/button/button.min.css" rel="stylesheet">
<link href="dist/component/follow/follow.min.css" rel="stylesheet">
```

#### Icônes des réseaux sociaux

Les variantes de boutons avec icônes de réseaux sociaux sont intégrées dans le composant. Les classes suivantes sont disponibles :

- `cd-btn--bluesky` : Bluesky.
- `cd-btn-dailymotion` : Dailymotion.
- `cd-btn--facebook` : Facebook.
- `cd-btn--github` : GitHub.
- `cd-btn--instagram` : Instagram.
- `cd-btn--linkedin` : Linkedin.
- `cd-btn--mastodon` : Mastodon.
- `cd-btn--snapchat` : Snapchat.
- `cd-btn--telegram` : Telegram.
- `cd-btn--threads` : Threads.
- `cd-btn--tiktok` : TikTok.
- `cd-btn--twitch` : Twitch.
- `cd-btn--twitter` : Twitter (déprécié).
- `cd-btn--twitter-x` : X (anciennement Twitter).
- `cd-btn--vimeo` : Viméo.
- `cd-btn--youtube` : Youtube.

La liste des variantes de boutons réseaux-sociaux est définie dans le fichier : `src/component/share/style/_setting.scss`

>[!NOTE]
> Ces classes sont des raccourcis, il est aussi possible d'utiliser les [classes utilitaires d'icônes](../../../../../core/_part/doc/icon/index.md). Préférez l'utilisation des formats "fill" dans les boutons. Par exemple : `cd-icon-rss-fill` pour un flux RSS.

---

### JavaScript

Le composant Lettre d'information et Réseaux Sociaux **ne nécessite pas l'utilisation de JavaScript** pour son fonctionnement de base.

La souscription à la Lettre d'information doit être gérée par le développeur.

---

### Note de version

[Voir les évolutions sur github](https://github.com/gouvcd/dscd/pulls?q=is%3Apr+is%3Aclosed+is%3Amerged+follow+)

::dscd-doc-changelog
