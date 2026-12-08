---
title: Page de création de compte
shortTitle: Page de création de compte
description: Cette page décrit le modèle de création de compte à utiliser dans les services numériques de l’État en précisant les composants obligatoires, les règles d’intégration, les bonnes pratiques d’accessibilité et les étapes recommandées.
shortDescription: Modèle et règles pour une page de création de compte
keywords: création de compte, [Nom du service], DSCD, formulaire, CNIL, accessibilité, modèle, étapes, formulaire utilisateur
cover: ./_asset/cover/cover.png
excerpt: Modèle de page prêt à l’emploi pour la création de compte incluant [Nom du service], identifiants et mentions CNIL.
summary: Cette page présente un modèle standardisé de page de création de compte à intégrer dans les services publics numériques. Elle détaille la structure obligatoire avec [Nom du service], identifiants et mentions CNIL, fournit des exemples d’étapes pour collecter des informations complémentaires, et insiste sur les recommandations en matière d’accessibilité. Le modèle est conçu pour limiter les frictions tout en garantissant la conformité réglementaire.
---

# Page de création de compte

Le modèle de “page de création de compte” permet de demander à l’utilisateur de créer un compte.

Ce modèle est à utiliser lorsque vous souhaitez que l’utilisateur se crée un compte. De manière générale, permettez aux utilisateurs d'accéder à autant de services ou contenus possibles sans avoir à se connecter, les formulaires de connexion étant une barrière entre l’utilisateur et les contenus qu’il est souhaitable de limiter au maximum.

## Structure

Ce modèle propose une page de référence prête à l’emploi et directement réutilisable.

La page de création de compte est composée des éléments suivants :

- Un header et un footer par défaut - obligatoires (à remplacer par le header et footer réels de votre site).
- Un titre et un chapô - obligatoires (à ajuster en fonction du contexte pour présenter et contextualiser la procédure de création de compte et les éventuelles pièces à fournir).
- Le formulaire de création de compte :
  - La création de compte avec [Nom du service] - obligatoire.
  - La création de compte avec identifiants - obligatoire.
- Les actions : cases à cocher mentions CNIL + bouton “Créer un compte” - obligatoires.

![](./_asset/page-creation-compte-modele.png)

:::cd-accordion[Extrait de code]{id='accordion-account-creation'}
```html
<main role="main" id="content">
    <div class="cd-container cd-mt-8v cd-mt-md-14v cd-mb-2v cd-mb-md-8v">
        <div class="cd-grid-row cd-grid-row--gutters cd-grid-row--center">
            <div class="cd-col-12 cd-col-md-10 cd-col-lg-8">
                <h2>Création de compte sur [Nom de service-site]</h2>
                <p class="cd-text--lead">Chapô — Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas varius tortor nibh, sit amet tempor nibh finibus et.</p>
            </div>
        </div>
    </div>
    <div class="cd-container cd-container--fluid cd-mb-md-14v">
        <div class="cd-grid-row cd-grid-row-gutters cd-grid-row--center">
            <div class="cd-col-12 cd-col-md-10 cd-col-lg-8">
                <div class="cd-container cd-background-alt--grey cd-px-md-0 cd-py-10v cd-py-md-14v">
                    <div class="cd-grid-row cd-grid-row-gutters cd-grid-row--center">
                        <div class="cd-col-12 cd-col-md-10 cd-col-lg-9">
                            <div class="cd-mb-6v">
                                <h6>Se créer un compte avec [Nom du service]</h6>
                                <p class="cd-text--sm fr">[Nom du service] est le service d’identité proposé par l’État pour sécuriser et simplifier la connexion aux services en ligne.</p>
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
                                <form class="cd-mb-0" id="login-1797">
                                    <fieldset class="cd-mb-0 cd-fieldset" id="login-1797-fieldset" aria-labelledby="login-1797-fieldset-legend login-1797-fieldset-messages">
                                        <legend class="cd-fieldset__legend" id="login-1797-fieldset-legend">
                                            <h6>Se créer un compte en choisissant un identifiant</h6>
                                        </legend>
                                        <div class="cd-fieldset__element">
                                            <p class="cd-text--sm">Description — Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                                        </div>
                                        <div class="cd-fieldset__element">
                                            <span class="cd-hint-text">Sauf mention contraire, tous les champs sont obligatoires.</span>
                                        </div>
                                        <div class="cd-fieldset__element">
                                            <div class="cd-input-group">
                                                <label class="cd-label" for="username-1793">
                                                    Identifiant
                                                    <span class="cd-hint-text">Format attendu : nom@example.com</span>
                                                </label>
                                                <input class="cd-input" aria-describedby="username-1793-messages" name="username" id="username-1793" type="text">
                                                <div class="cd-messages-group" id="username-1793-messages" aria-live="polite">
                                                </div>
                                            </div>
                                        </div>
                                        <div class="cd-fieldset__element">
                                            <div class="cd-password" id="password-1794">
                                                <label class="cd-label" for="password-1794-input">
                                                    Mot de passe
                                                </label>
                                                <div class="cd-input-wrap">
                                                    <input class="cd-password__input cd-input cd-password__input cd-input" aria-describedby="password-1794-input-messages" aria-required="true" name="password" autocomplete="new-password" id="password-1794-input" type="password">
                                                </div>
                                                <div class="cd-messages-group" id="password-1794-input-messages" aria-live="polite">
                                                </div>
                                                <div class="cd-password__checkbox cd-checkbox-group cd-checkbox-group--sm">
                                                    <input aria-label="Afficher le mot de passe" id="password-1794-show" type="checkbox" aria-describedby="password-1794-show-messages">
                                                    <label class="cd-password__checkbox cd-label" for="password-1794-show">
                                                        Afficher
                                                    </label>
                                                    <div class="cd-messages-group" id="password-1794-show-messages" aria-live="polite">
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="cd-fieldset__element">
                                            <div class="cd-checkbox-group cd-checkbox-group--sm">
                                                <input name="checkbox-cnil" id="checkbox-cnil-1795" type="checkbox" aria-describedby="checkbox-cnil-1795-messages">
                                                <label class="cd-label" for="checkbox-cnil-1795">
                                                    Mention CNIL — Lorem ipsum dolor sit amet, consectetur adipicing est
                                                </label>
                                                <div class="cd-messages-group" id="checkbox-cnil-1795-messages" aria-live="polite">
                                                </div>
                                            </div>
                                        </div>
                                        <div class="cd-fieldset__element">
                                            <div class="cd-checkbox-group cd-checkbox-group--sm">
                                                <input name="checkbox-cnil" id="checkbox-cnil-1796" type="checkbox" aria-describedby="checkbox-cnil-1796-messages">
                                                <label class="cd-label" for="checkbox-cnil-1796">
                                                    Mention CNIL — Lorem ipsum dolor sit amet, consectetur adipicing est
                                                </label>
                                                <div class="cd-messages-group" id="checkbox-cnil-1796-messages" aria-live="polite">
                                                </div>
                                            </div>
                                        </div>
                                        <div class="cd-fieldset__element">
                                            <ul class="cd-btns-group--right cd-btns-group cd-btns-group--inline cd-btns-group cd-btns-group--inline">
                                                <li>
                                                    <button class="cd-mt-2v cd-btn cd-btn" type="submit">
                                                        Valider
                                                    </button>
                                                </li>
                                            </ul>
                                        </div>
                                        <div class="cd-messages-group" id="login-1797-fieldset-messages" aria-live="polite">
                                        </div>
                                    </fieldset>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</main>

```
:::

## Règles d’utilisation

**Structure du formulaire de création de compte :**

L’ordre et la structure des modalités de création de compte sont à respecter comme présentées dans le modèle :

- 1\) Le formulaire de création de compte avec :
  - La création de compte avec [Nom du service] en premier
  - Le “ou”
  - La création de compte avec identifiants en second
- 2\) L’accès à la création de compte

**Création de compte avec [Nom du service] :**

Lorsqu’un service d’identité de l’État est disponible, la connexion avec ce service est la première modalité de connexion présentée à l’utilisateur. Les éléments de connexion [Nom du service] (textes, bouton, lien) sont à reprendre en l'état. La mise en place de l’identification [Nom du service] doit suivre une implantation technique précise à mener directement avec le service [Nom du service] via [leur plateforme ici](#)

- La création de compte avec identifiants est proposée dans une structure minimale avec la demande du couple “adresse électronique” et “mot de passe”, et reprend le “modèle de demande d’adresse mail” et le “modèle de demande de mot passe”.
- Si votre service nécessite de demander d’autres informations, des champs peuvent être ajoutés/remplacés les champs proposés.
- De manière générale, limiter le nombre d’informations demandées lors de la création de compte en les réduisant au strict nécessaire pour l’utilisation du service.

**Mentions CNIL**

Les mentions CNIL permettent de :

- Préciser comment seront utilisées les données recueillies auprès de l’utilisateur.
- Demander le consentement de l’utilisateur.

**Message d'erreur**

- Dans le cas d’erreur de saisie, afficher les erreurs directement au niveau de chaque champ input en reprenant le style de message d’erreur associé au champ input text.

**Étapes**
Si vous souhaitez demander des informations supplémentaires sur l’utilisateur dès la phase de création de compte, lors d’une phase de validation de compte, ou bien dans un espace connecté, vous pouvez “découper” le formulaire en plusieurs étapes, en utilisant l’indicateur d'étapes ainsi que des boutons de validation en bas de formulaire. Limitez vos demandes aux champs strictement nécessaires à vos traitements.

### Étape 1 - Identifiant

![](./_asset/creation-compte-etape-identifiant.png)

:::cd-accordion[Extrait de code]{id=‘accordion-login’}
```html
<main role="main" id="content">
    <div class="cd-container cd-mt-8v cd-mt-md-14v cd-mb-2v cd-mb-md-8v">
        <div class="cd-grid-row cd-grid-row--gutters cd-grid-row--center">
            <div class="cd-col-12 cd-col-md-10 cd-col-lg-8">
                <h1 class="cd-h2">Création de compte sur [Nom de service-site]</h1>
                <p class="cd-text--lead">Chapô — Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas varius tortor nibh, sit amet tempor nibh finibus et.</p>
            </div>
        </div>
    </div>
    <div class="cd-container cd-container--fluid cd-mb-md-14v">
        <div class="cd-grid-row cd-grid-row--gutters cd-grid-row--center">
            <div class="cd-col-12 cd-col-md-10 cd-col-lg-8">
                <div class="cd-container cd-background-alt--grey cd-px-md-0 cd-pt-10v cd-pt-md-14v cd-pb-6v cd-pb-md-10v">
                    <div class="cd-grid-row cd-grid-row--gutters cd-grid-row--center">
                        <div class="cd-col-12 cd-col-md-10 cd-col-lg-9">
                            <div class="cd-stepper">
                                <h2 class="cd-stepper__title">
                                    Choisir un identifiant
                                    <span class="cd-stepper__state">Étape 1 sur 3</span>
                                </h2>
                                <div class="cd-stepper__steps" data-cd-current-step="1" data-cd-steps="3"></div>
                                <p class="cd-stepper__details">
                                    <span class="cd-text--bold">Étape suivante :</span> Renseigner une identité
                                </p>
                            </div>
                            <hr>
                            <div class="cd-mb-6v">
                                <h3 class="cd-h5">Se créer un compte avec [Nom du service]</h3>
                                <p class="cd-text--sm">[Nom du service] est le service d’identité proposé par l’État pour sécuriser et simplifier la connexion aux services en ligne.</p>
                                <div class="cd-connect-group">
                                    <button class="cd-connect" id="connect-9350">
                                        <span class="cd-connect__login">S’identifier avec</span>
                                        <span class="cd-connect__brand">[Nom du service]</span>
                                    </button>
                                    <p>
                                        <a href="#" id="connect-link-9359" target="_blank" rel="noopener" title="Qu’est-ce que [Nom du service] ? - nouvelle fenêtre">Qu’est-ce que [Nom du service] ?</a>
                                    </p>
                                </div>
                            </div>
                            <p class="cd-hr-or">ou</p>
                            <div>
                                <form class="cd-mb-0" id="login-9355">
                                    <fieldset class="cd-mb-0 cd-fieldset" id="login-9355-fieldset" aria-labelledby="login-9355-fieldset-legend login-9355-fieldset-messages">
                                        <legend class="cd-fieldset__legend" id="login-9355-fieldset-legend">
                                            <h3 class="cd-h5">Se créer un compte en choisissant un identifiant</h3>
                                        </legend>
                                        <div class="cd-fieldset__element">
                                            <p class="cd-text--sm">Description — Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                                        </div>
                                        <div class="cd-fieldset__element">
                                            <p class="cd-hint-text">Sauf mention contraire, tous les champs sont obligatoires.</p>
                                        </div>
                                        <div class="cd-fieldset__element">
                                            <div class="cd-input-group" id="input-group-9360">
                                                <label class="cd-label" for="username-9351">
                                                    Identifiant
                                                    <span class="cd-hint-text">Format attendu : nom@example.com</span>
                                                </label>
                                                <input class="cd-input" autocapitalize="off" autocorrect="off" aria-describedby="username-9351-messages" name="username" id="username-9351" type="text">
                                                <div class="cd-messages-group" id="username-9351-messages" aria-live="polite">
                                                </div>
                                            </div>
                                        </div>
                                        <div class="cd-fieldset__element">
                                            <div class="cd-password" id="password-9352">
                                                <label class="cd-label" for="password-9352-input">
                                                    Mot de passe
                                                </label>
                                                <div class="cd-input-wrap">
                                                    <input class="cd-password__input cd-input cd-password__input cd-input" autocapitalize="off" autocorrect="off" aria-describedby="password-9352-input-messages" aria-required="true" name="password" autocomplete="new-password" id="password-9352-input" type="password">
                                                </div>
                                                <div class="cd-messages-group" id="password-9352-input-messages" aria-live="polite">
                                                    <p class="cd-message" id="password-9352-input-message">Votre mot de passe doit contenir :</p>
                                                    <p class="cd-message cd-message--info" id="password-9352-input-message-info">12 caractères minimum</p>
                                                    <p class="cd-message cd-message--info" id="password-9352-input-message-info-1">1 caractère spécial minimum</p>
                                                    <p class="cd-message cd-message--info" id="password-9352-input-message-info-2">1 chiffre minimum</p>
                                                </div>
                                                <div class="cd-password__checkbox cd-checkbox-group cd-checkbox-group--sm">
                                                    <input aria-label="Afficher le mot de passe" id="password-9352-show" type="checkbox">
                                                    <label class="cd--password__checkbox cd-label" for="password-9352-show">
                                                        Afficher
                                                    </label>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="cd-fieldset__element">
                                            <div class="cd-checkbox-group cd-checkbox-group--sm">
                                                <input name="checkbox-cnil" id="checkbox-cnil-9353" type="checkbox" aria-describedby="checkbox-cnil-9353-messages">
                                                <label class="cd-label" for="checkbox-cnil-9353">
                                                    Mention CNIL — Lorem ipsum dolor sit amet, consectetur adipicing est
                                                </label>
                                                <div class="cd-messages-group" id="checkbox-cnil-9353-messages" aria-live="polite">
                                                </div>
                                            </div>
                                        </div>
                                        <div class="cd-fieldset__element">
                                            <div class="cd-checkbox-group cd-checkbox-group--sm">
                                                <input name="checkbox-cnil" id="checkbox-cnil-9354" type="checkbox" aria-describedby="checkbox-cnil-9354-messages">
                                                <label class="cd-label" for="checkbox-cnil-9354">
                                                    Mention CNIL — Lorem ipsum dolor sit amet, consectetur adipicing est
                                                </label>
                                                <div class="cd-messages-group" id="checkbox-cnil-9354-messages" aria-live="polite">
                                                </div>
                                            </div>
                                        </div>
                                        <div class="cd-fieldset__element">
                                            <ul class="cd-mt-2v cd-btns-group cd-btns-group--right cd-btns-group--inline-reverse cd-btns-group--inline-sm cd-btns-group cd-btns-group--right cd-btns-group--inline-reverse cd-btns-group--inline-sm">
                                                <li>
                                                    <button class="cd-btn" id="button-9361" type="submit">
                                                        Valider
                                                    </button>
                                                </li>
                                            </ul>
                                        </div>
                                        <div class="cd-messages-group" id="login-9355-fieldset-messages" aria-live="polite">
                                        </div>
                                    </fieldset>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</main>
```
:::

### Étape 2 - Identité

![](./_asset/creation-compte-etape-identite.png)

:::cd-accordion[Extrait de code]{id=‘accordion-identify’}
```html
<main role="main" id="content">
    <div class="cd-container cd-mt-8v cd-mt-md-14v cd-mb-2v cd-mb-md-8v">
        <div class="cd-grid-row cd-grid-row--gutters cd-grid-row--center">
            <div class="cd-col-12 cd-col-md-10 cd-col-lg-8">
                <h1 class="cd-h2">Création de compte sur [Nom de service-site]</h1>
                <p class="cd-text--lead">Chapô — Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas varius tortor nibh, sit amet tempor nibh finibus et.</p>
            </div>
        </div>
    </div>
    <div class="cd-container cd-container--fluid cd-mb-md-14v">
        <div class="cd-grid-row cd-grid-row--gutters cd-grid-row--center">
            <div class="cd-col-12 cd-col-md-10 cd-col-lg-8">
                <div class="cd-container cd-background-alt--grey cd-px-md-0 cd-pt-10v cd-pt-md-14v cd-pb-6v cd-pb-md-10v">
                    <div class="cd-grid-row cd-grid-row--gutters cd-grid-row--center">
                        <div class="cd-col-12 cd-col-md-10 cd-col-lg-9">
                            <div class="cd-stepper">
                                <h2 class="cd-stepper__title">
                                    Renseigner une identité
                                    <span class="cd-stepper__state">Étape 2 sur 3</span>
                                </h2>
                                <div class="cd-stepper__steps" data-cd-current-step="2" data-cd-steps="3"></div>
                                <p class="cd-stepper__details">
                                    <span class="cd-text--bold">Étape suivante :</span> Saisir des coordonnées
                                </p>
                            </div>
                            <hr>
                            <div>
                                <form class="cd-mb-0" id="identity">
                                    <fieldset class="cd-mb-0 cd-fieldset" id="identity-fieldset" aria-labelledby="identity-fieldset-legend identity-fieldset-messages">
                                        <legend class="cd-fieldset__legend" id="identity-fieldset-legend">
                                            <h3 class="cd-h5">Identité personnelle</h3>
                                        </legend>
                                        <div class="cd-fieldset__element">
                                            <p class="cd-hint-text">Sauf mention contraire, tous les champs sont obligatoires.</p>
                                        </div>
                                        <div class="cd-fieldset__element">
                                            <fieldset class="cd-fieldset" id="sex-9533" aria-labelledby="sex-9533-legend sex-9533-messages">
                                                <legend class="cd-fieldset__legend--regular cd-fieldset__legend" id="sex-9533-legend">
                                                    Sexe
                                                </legend>
                                                <div class="cd-fieldset__element">
                                                    <div class="cd-radio-group cd-radio-group--sm">
                                                        <input type="radio" id="female-9534" name="sex">
                                                        <label class="cd-label" for="female-9534">
                                                            Feminin
                                                        </label>
                                                    </div>
                                                </div>
                                                <div class="cd-fieldset__element">
                                                    <div class="cd-radio-group cd-radio-group--sm">
                                                        <input type="radio" id="male-9535" name="sex">
                                                        <label class="cd-label" for="male-9535">
                                                            Masculin
                                                        </label>
                                                    </div>
                                                </div>
                                                <div class="cd-messages-group" id="sex-9533-messages" aria-live="polite">
                                                </div>
                                            </fieldset>
                                        </div>
                                        <div class="cd-fieldset__element">
                                            <fieldset class="cd-fieldset" id="name-9545" aria-labelledby="name-9545-legend name-9545-messages">
                                                <legend class="cd-sr-only" id="name-9545-legend">
                                                    Nom
                                                </legend>
                                                <div class="cd-fieldset__element">
                                                    <div class="cd-input-group" id="input-group-9550">
                                                        <label class="cd-label" for="family-name-9537">
                                                            Nom
                                                        </label>
                                                        <input class="cd-input" aria-describedby="family-name-9537-messages" name="family-name" autocomplete="family-name" id="family-name-9537" spellcheck="false" type="text">
                                                        <div class="cd-messages-group" id="family-name-9537-messages" aria-live="polite">
                                                        </div>
                                                    </div>
                                                </div>
                                                <div class="cd-fieldset__element">
                                                    <fieldset class="cd-mb-n4v cd-fieldset" id="firstname-fieldset-9543" aria-labelledby="firstname-fieldset-9543-legend firstname-fieldset-9543-messages">
                                                        <legend class="cd-sr-only" id="firstname-fieldset-9543-legend">
                                                            Prénom
                                                        </legend>
                                                        <div class="cd-fieldset__element">
                                                            <div class="cd-input-group" id="input-group-9551">
                                                                <label class="cd-label" for="given-9542">
                                                                    Prénom
                                                                </label>
                                                                <input class="cd-input" aria-describedby="given-9542-messages" name="given-name" autocomplete="given-name" id="given-9542" spellcheck="false" type="text">
                                                                <div class="cd-messages-group" id="given-9542-messages" aria-live="polite">
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div class="cd-messages-group" id="firstname-fieldset-9543-messages" aria-live="polite">
                                                        </div>
                                                    </fieldset>
                                                </div>
                                                <div class="cd-fieldset__element">
                                                    <div class="cd-checkbox-group cd-checkbox-group--sm">
                                                        <input onclick="toggleDisabled(this, 'firstname-fieldset-9543')" name="firstname-disabled" id="disabler-9544" type="checkbox" aria-describedby="disabler-9544-messages">
                                                        <label class="cd-label" for="disabler-9544">
                                                            Je n'ai pas de prénom
                                                        </label>
                                                        <div class="cd-messages-group" id="disabler-9544-messages" aria-live="polite">
                                                        </div>
                                                    </div>
                                                </div>
                                                <div class="cd-messages-group" id="name-9545-messages" aria-live="polite">
                                                </div>
                                            </fieldset>
                                        </div>
                                        <div class="cd-fieldset__element">
                                            <ul class="cd-mt-2v cd-btns-group cd-btns-group--right cd-btns-group--inline-reverse cd-btns-group--inline-sm cd-btns-group cd-btns-group--right cd-btns-group--inline-reverse cd-btns-group--inline-sm">
                                                <li>
                                                    <button class="cd-btn" id="button-9552" type="submit">
                                                        Valider
                                                    </button>
                                                </li>
                                                <li>
                                                    <button class="cd-btn cd-btn--secondary" id="button-9553">
                                                        Précédent
                                                    </button>
                                                </li>
                                            </ul>
                                        </div>
                                        <div class="cd-messages-group" id="identity-fieldset-messages" aria-live="polite">
                                        </div>
                                    </fieldset>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</main>
```
:::

### Étape 3 - Coordonnées

![](./_asset/creation-compte-etape-coordonnees.png)

:::cd-accordion[Extrait de code]{id=‘accordion-contact-details’}
```html
<main role="main" id="content">
    <div class="cd-container cd-mt-8v cd-mt-md-14v cd-mb-2v cd-mb-md-8v">
        <div class="cd-grid-row cd-grid-row--gutters cd-grid-row--center">
            <div class="cd-col-12 cd-col-md-10 cd-col-lg-8">
                <h1 class="cd-h2">Création de compte sur [Nom de service-site]</h1>
                <p class="cd-text--lead">Chapô — Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas varius tortor nibh, sit amet tempor nibh finibus et.</p>
            </div>
        </div>
    </div>
    <div class="cd-container cd-container--fluid cd-mb-md-14v">
        <div class="cd-grid-row cd-grid-row--gutters cd-grid-row--center">
            <div class="cd-col-12 cd-col-md-10 cd-col-lg-8">
                <div class="cd-container cd-background-alt--grey cd-px-md-0 cd-pt-10v cd-pt-md-14v cd-pb-6v cd-pb-md-10v">
                    <div class="cd-grid-row cd-grid-row--gutters cd-grid-row--center">
                        <div class="cd-col-12 cd-col-md-10 cd-col-lg-9">
                            <div class="cd-stepper">
                                <h2 class="cd-stepper__title">
                                    Saisir des coordonnées
                                    <span class="cd-stepper__state">Étape 3 sur 3</span>
                                </h2>
                                <div class="cd-stepper__steps" data-cd-current-step="3" data-cd-steps="3"></div>
                            </div>
                            <hr>
                            <div>
                                <form class="cd-mb-0" id="identity">
                                    <fieldset class="cd-mb-0 cd-fieldset" id="identity-fieldset" aria-labelledby="identity-fieldset-legend identity-fieldset-messages">
                                        <legend class="cd-fieldset__legend" id="identity-fieldset-legend">
                                            <h3 class="cd-h5">Coordonnées personnelles</h3>
                                        </legend>
                                        <div class="cd-fieldset__element">
                                            <p class="cd-hint-text">Sauf mention contraire, tous les champs sont obligatoires.</p>
                                        </div>
                                        <div class="cd-fieldset__element">
                                            <fieldset class="cd-fieldset" id="address-9729" aria-labelledby="address-9729-legend address-9729-messages">
                                                <legend class="cd-sr-only" id="address-9729-legend">
                                                    Adresse postale
                                                </legend>
                                                <div class="cd-fieldset__element">
                                                    <div class="cd-input-group" id="input-group-9736">
                                                        <label class="cd-label" for="address-9725">
                                                            Adresse
                                                            <span class="cd-hint-text">Indication : numéro et voie</span>
                                                        </label>
                                                        <input class="cd-input" aria-describedby="address-9725-messages" name="address-line1" autocomplete="address-line1" id="address-9725" type="text">
                                                        <div class="cd-messages-group" id="address-9725-messages" aria-live="polite">
                                                        </div>
                                                    </div>
                                                </div>
                                                <div class="cd-fieldset__element">
                                                    <div class="cd-input-group" id="input-group-9737">
                                                        <label class="cd-label" for="complement-9726">
                                                            Complément d’adresse (optionnel)
                                                            <span class="cd-hint-text">Indication : bâtiment, immeuble, escalier et numéro d’appartement</span>
                                                        </label>
                                                        <input class="cd-input" aria-describedby="complement-9726-messages" name="address-line2" autocomplete="address-line2" id="complement-9726" type="text">
                                                        <div class="cd-messages-group" id="complement-9726-messages" aria-live="polite">
                                                        </div>
                                                    </div>
                                                </div>
                                                <div class="cd-fieldset__element cd-fieldset__element--inline cd-fieldset__element--postal">
                                                    <div class="cd-input-group" id="input-group-9738">
                                                        <label class="cd-label" for="postal-9727">
                                                            Code postal
                                                            <span class="cd-hint-text">Format attendu : 5 chiffres</span>
                                                        </label>
                                                        <input class="cd-input" aria-describedby="postal-9727-messages" name="postal-code" autocomplete="postal-code" id="postal-9727" type="text">
                                                        <div class="cd-messages-group" id="postal-9727-messages" aria-live="polite">
                                                        </div>
                                                    </div>
                                                </div>
                                                <div class="cd-fieldset__element cd-fieldset__element--inline@md cd-fieldset__element--inline-grow">
                                                    <div class="cd-input-group" id="input-group-9739">
                                                        <label class="cd-label" for="city-9728">
                                                            Ville ou commune
                                                            <span class="cd-hint-text">Exemple : Montpellier</span>
                                                        </label>
                                                        <input class="cd-input" aria-describedby="city-9728-messages" name="address-level2" autocomplete="address-level2" id="city-9728" type="text">
                                                        <div class="cd-messages-group" id="city-9728-messages" aria-live="polite">
                                                        </div>
                                                    </div>
                                                </div>
                                                <div class="cd-messages-group" id="address-9729-messages" aria-live="polite">
                                                </div>
                                            </fieldset>
                                        </div>
                                        <div class="cd-fieldset__element">
                                            <ul class="cd-mt-2v cd-btns-group cd-btns-group--right cd-btns-group--inline-reverse cd-btns-group--inline-sm cd-btns-group cd-btns-group--right cd-btns-group--inline-reverse cd-btns-group--inline-sm">
                                                <li>
                                                    <button class="cd-btn" id="button-9740" type="submit">
                                                        Valider
                                                    </button>
                                                </li>
                                                <li>
                                                    <button class="cd-btn cd-btn--secondary" id="button-9741">
                                                        Précédent
                                                    </button>
                                                </li>
                                            </ul>
                                        </div>
                                        <div class="cd-messages-group" id="identity-fieldset-messages" aria-live="polite">
                                        </div>
                                    </fieldset>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</main>
```
:::

### Confirmation de création et d’activation

Un modèle de confirmation de création et d’activation de compte est aussi mis à disposition.

Le modèle est composé des composants suivant :

- Un header et un footer par défaut - obligatoires (à remplacer par les header et footer réels de votre site).
- Un titre et chapô - obligatoires.
- Un bloc gris contenant une alerte et un texte additionnel.

:::cd-accordion[Extrait de code]{id=‘accordion-creation-activation-confirmation’}
```html
<main role="main" id="content">
    <div class="cd-container cd-mt-8v cd-mt-md-14v cd-mb-2v cd-mb-md-8v">
        <div class="cd-grid-row cd-grid-row--gutters cd-grid-row--center">
            <div class="cd-col-12 cd-col-md-10 cd-col-lg-8">
                <h1>Création de compte sur [Nom de service-site]</h1>
                <p class="cd-text--lead">Chapô — Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas varius tortor nibh, sit amet tempor nibh finibus et.</p>
            </div>
        </div>
    </div>
    <div class="cd-container cd-container--fluid cd-mb-md-14v">
        <div class="cd-grid-row cd-grid-row-gutters cd-grid-row--center">
            <div class="cd-col-12 cd-col-md-10 cd-col-lg-8">
                <div class="cd-container cd-background-alt--grey cd-px-md-0 cd-py-10v cd-py-md-14v">
                    <div class="cd-grid-row cd-grid-row-gutters cd-grid-row--center">
                        <div class="cd-col-12 cd-col-md-10 cd-col-lg-9">
                            <div>
                                <div class="cd-mb-6v cd-alert cd-alert--success cd-alert--sm">
                                    <p>Votre compte a bien été activé. Vous pouvez dès maintenant commencer à l’utiliser.</p>
                                </div>
                                <span class="cd-hint-text">Détail — Si vous n’avez pas reçu de courriel (n’hésitez pas à vérifier dans les indérisables), vous pouvez re saisir votre adresse électronique.</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</main>
```
:::

## Accessibilité

La structure des contenus de la page doit être cohérente et le code html conforme [aux standards](https://validator.w3.org/). Chaque composant du DSCD doit respecter les règles qui lui sont propres : contraste, intitulé, cohérence du contexte, pertinence, attributs aria, etc.

La page doit être structurée comme les autres pages correctement ([ARIA Authoring Practices Guide](https://www.w3.org/TR/wai-aria-practices/examples/landmarks/HTML5.html)) et avoir une hiérarchie de titre correcte.
