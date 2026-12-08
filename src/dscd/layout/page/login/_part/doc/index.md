---
title: Page de connexion
shortTitle: Page de connexion
description: Cette page présente le modèle standardisé de page de connexion à utiliser pour l’accès à un espace personnel d’un service public, incluant [Nom du service], identifiants et recommandations d’accessibilité.
shortDescription: Modèle de page de connexion à un service
keywords: connexion, [Nom du service], identifiants, mot de passe, formulaire, DSCD, accessibilité, sécurité, espace privé
cover: ./_asset/cover/cover.png
excerpt: Modèle de page de connexion intégrant [Nom du service], identifiants, mot de passe et bonnes pratiques d’accessibilité.
summary: Cette page documente la structure type d’une page de connexion pour les services numériques de l’État. Elle propose une implémentation compatible DSCD avec priorité à [Nom du service], puis à la connexion par identifiants. Des recommandations sont fournies pour l’accessibilité, la sécurité (mot de passe oublié, double authentification) et la clarté des messages d’erreur. Le modèle vise à minimiser les frictions tout en garantissant la conformité technique et réglementaire.
---

# Page de connexion

Le modèle de “page de connexion” permet de demander à l’utilisateur de se connecter à un service.

Il doit être utilisé lorsque vous souhaitez que l’utilisateur accède à un espace privé/personnel. Il doit être placé juste avant l’accès à cet espace.

De manière générale, permettez aux utilisateurs d'accéder à autant de services ou contenus possibles sans avoir à se connecter, les formulaires de connexion étant une barrière entre l’utilisateur et les contenus qu’il est souhaitable de limiter au maximum.

## Structure

Ce modèle propose une page de référence prête à l’emploi et directement réutilisable.

La page de connexion est composée des éléments suivants :
- Un header et un footer par défaut - obligatoires (à remplacer par le header et footer réels de votre site).
- Un titre et un chapô - obligatoires (à ajuster en fonction du contexte pour présenter et contextualiser ce à quoi permet d'accéder la session connectée).
- Le formulaire de connexion :
    - La connexion avec [Nom du service] - obligatoire.
    - La connexion avec identifiants - obligatoire.
- Un accès à la connexion - obligatoire (textes à ajuster en fonction du contexte).

![](./_asset/page-connexion-modele.png)

## Règles d’utilisation

### Structure du formulaire de connexion

L’ordre et la structure des modalités de connexion sont à respecter comme présenter dans le modèle :
- 1\) Le formulaire de connexion avec :
    - La connexion avec [Nom du service] en premier
    - Le "ou"
    - La connexion avec identifiants en second
- 2\) L’accès à la connexion

:::cd-accordion[Extrait de code]{id=‘accordion-connexion’}
```html
<main class="cd-pt-md-14v" role="main" id="content">
    <div class="cd-container cd-container--fluid cd-mb-md-14v">
        <div class="cd-grid-row cd-grid-row-gutters cd-grid-row--center">
            <div class="cd-col-12 cd-col-md-8 cd-col-lg-6">
                <div class="cd-container cd-background-alt--grey cd-px-md-0 cd-py-10v cd-py-md-14v">
                    <div class="cd-grid-row cd-grid-row-gutters cd-grid-row--center">
                        <div class="cd-col-12 cd-col-md-9 cd-col-lg-8">
                            <h1>Connexion à [Nom de service-site]</h1>
                            <div class="cd-mb-6v">
                                <h2>Se connecter avec [Nom du service]</h2>
                                <div class="cd-connect-group">
                                    <button class="cd-connect">
                                        <span class="cd-connect__login">S’identifier avec</span>
                                        <span class="cd-connect__brand">[Nom du service]</span>
                                    </button>
                                    <p>
                                        <a href="#" target="_blank" rel="noopener" title="Qu’est-ce que [Nom du service] ? - nouvelle fenêtre">Qu’est-ce que [Nom du service] ?</a>
                                    </p>
                                </div>
                            </div>
                            <p class="cd-hr-or">ou</p>
                            <div>
                                <form id="login-1760">
                                    <fieldset class="cd-fieldset" id="login-1760-fieldset" aria-labelledby="login-1760-fieldset-legend login-1760-fieldset-messages">
                                        <legend class="cd-fieldset__legend" id="login-1760-fieldset-legend">
                                            <h2>Se connecter avec son compte</h2>
                                        </legend>
                                        <div class="cd-fieldset__element">
                                            <p class="cd-text--sm">Description — Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                                        </div>
                                        <div class="cd-fieldset__element">
                                            <fieldset class="cd-fieldset" id="credentials" aria-labelledby="credentials-messages">
                                                <div class="cd-fieldset__element">
                                                    <span class="cd-hint-text">Sauf mention contraire, tous les champs sont obligatoires.</span>
                                                </div>
                                                <div class="cd-fieldset__element">
                                                    <div class="cd-input-group">
                                                        <label class="cd-label" for="username-1757">
                                                            Identifiant
                                                            <span class="cd-hint-text">Format attendu : nom@example.com</span>
                                                        </label>
                                                        <input class="cd-input" autocomplete="username" aria-required="true" aria-describedby="username-1757-messages" name="username" id="username-1757" type="text">
                                                        <div class="cd-messages-group" id="username-1757-messages" aria-live="polite">
                                                        </div>
                                                    </div>
                                                </div>
                                                <div class="cd-fieldset__element">
                                                    <div class="cd-password" id="password-1758">
                                                        <label class="cd-label" for="password-1758-input">
                                                            Mot de passe
                                                        </label>
                                                        <div class="cd-input-wrap">
                                                            <input class="cd-password__input cd-input" aria-describedby="password-1758-input-messages" aria-required="true" name="password" autocomplete="current-password" id="password-1758-input" type="password">
                                                        </div>
                                                        <div class="cd-messages-group" id="password-1758-input-messages" aria-live="polite">
                                                        </div>
                                                        <div class="cd-password__checkbox cd-checkbox-group cd-checkbox-group--sm">
                                                            <input aria-label="Afficher le mot de passe" id="password-1758-show" type="checkbox" aria-describedby="password-1758-show-messages">
                                                            <label class="cd-password__checkbox cd-label" for="password-1758-show">
                                                                Afficher
                                                            </label>
                                                            <div class="cd-messages-group" id="password-1758-show-messages" aria-live="polite">
                                                            </div>
                                                        </div>
                                                        <p>
                                                            <a href="[À MODIFIER - url de la page de récupération]" class="cd-link">Mot de passe oublié ?</a>
                                                        </p>
                                                    </div>
                                                </div>
                                                <div class="cd-messages-group" id="credentials-messages" aria-live="polite">
                                                </div>
                                            </fieldset>
                                        </div>
                                        <div class="cd-fieldset__element">
                                            <div class="cd-checkbox-group cd-checkbox-group--sm">
                                                <input name="remember" id="remember-1759" type="checkbox" aria-describedby="remember-1759-messages">
                                                <label class="cd-label" for="remember-1759">
                                                    Se souvenir de moi
                                                </label>
                                                <div class="cd-messages-group" id="remember-1759-messages" aria-live="polite">
                                                </div>
                                            </div>
                                        </div>
                                        <div class="cd-fieldset__element">
                                            <ul class="cd-btns-group">
                                                <li>
                                                    <button class="cd-mt-2v cd-btn">
                                                        Se connecter
                                                    </button>
                                                </li>
                                            </ul>
                                        </div>
                                        <div class="cd-messages-group" id="login-1760-fieldset-messages" aria-live="polite">
                                        </div>
                                    </fieldset>
                                </form>
                            </div>
                            <hr>
                            <h2>Vous n’avez pas de compte ?</h2>
                            <ul class="cd-btns-group">
                                <li>
                                    <button class="cd-btn cd-btn--secondary">
                                        Créer un compte
                                    </button>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</main>
```
:::

#### Bloc de connexion [Nom du service]

Lorsqu’un service d’identité de l’État est disponible, la connexion avec ce service est la première modalité de connexion présentée à l’utilisateur. Les éléments de connexion [Nom du service] (textes, bouton, lien) sont à reprendre en l'état. La mise en place de l’identification [Nom du service] doit suivre une implantation technique précise à mener directement avec le service [Nom du service] via [leur plateforme ici](#)

#### Bloc de connexion par identifiants

- La connexion avec identifiants est proposée avec une structure minimale avec la demande du couple “adresse électronique” et “mot de passe”, et reprend le “modèle de demande d’adresse mail” et le “modèle de demande de mot passe”
- Si votre service nécessite de demander d’autres informations, des champs peuvent être ajoutés/remplacés les champs proposés.
- De manière générale, limiter le nombre d’information demandées lors de la connexion.
- Le lien “mot de passe oublié” doit rediriger vers le système de récupération de mot de passe de votre service.
- La récupération de mot de passe ne doit pas se faire par l’envoi en clair du mot de passe, mais par un système de réinitialisation.
- Éviter les questions secrètes pour récupérer le mot de passe.

#### Messages d'erreurs

- Dans le cas d’erreur de saisie, ne pas reprendre l’affichage d’erreur du champ input. En effet, le message d’erreur ne doit pas préciser directement si le mot de passe a été mal saisi.
- Il faut utiliser dans ce cas le bloc alerte et mettre un message spécifiant une erreur pour “le couple mot de passe/identifiant”.

### Bonnes pratiques

- Privilégier la demande d’adresse email plutôt qu’un identifiant pour la connexion avec identifiants. Les utilisateurs se rappellent plus facilement de leur email que d’un identifiant unique.
- Mettre en place un système de double authentification quand cela est nécessaire.

### Accessibilité

La structure des contenus de la page doit être cohérente et le code html conforme [aux standards](https://validator.w3.org/). Chaque composant du DSCD doit respecter les règles qui lui sont propres : contraste, intitulé, cohérence du contexte, pertinence, attributs aria, etc.

La page doit être structurée comme les autres pages correctement ([ARIA Authoring Practices Guide](https://www.w3.org/TR/wai-aria-practices/examples/landmarks/HTML5.html)) et avoir une hiérarchie de titre correcte.
