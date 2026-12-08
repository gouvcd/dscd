---
title: Date unique
shortTitle: Date unique
description: Ce bloc permet de recueillir une date unique dans la vie de l'usager ou d'un proche via un champ structuré adapté aux formulaires administratifs.
shortDescription: Bloc pour la saisie d'une date unique dans un formulaire
keywords: date, formulaire, champ de date, date unique, interface, accessibilité, UX, Design Système, champ structuré
cover: ./_asset/cover/cover.png
excerpt: Ce bloc permet d'ajouter un champ de date unique structuré dans un formulaire. Il est conçu pour les cas de dates importantes comme une naissance ou un mariage.
summary: Le bloc "date unique" est utilisé pour collecter une date importante au sein d'un formulaire en demandant séparément le jour le mois et l'année. Il comprend des libellés clairs, des exemples contextualisés et peut inclure des placeholders. La page détaille sa structure, un exemple de code HTML, les bonnes pratiques d'implémentation ainsi que les recommandations d'accessibilité pour garantir une saisie conforme et inclusive.
---

# Date unique

Le bloc fonctionnel de "demande de date unique" permet de demander à l'utilisateur une date unique dans sa vie ou celle d'un proche (date de naissance, de mariage, de décès, de permis de conduire). Il est à utiliser dans le cadre d'un formulaire (inscription, démarche...)

## Structure du bloc

Le bloc fonctionnel est composé de :

- Label général ("Date de naissance") - obligatoire
- Label unique par sous-champ ("Jour", "Mois", "Année") - obligatoire
- Exemple en hint-text pour chaque champ "Exemple : 12" - obligatoire
- Placeholder avec le format attendu - optionnel

<div class="dscd-doc-preview">
<fieldset class="cd-fieldset" id="date-default-1578-fieldset" role="group" aria-labelledby="date-default-1578-fieldset-legend date-default-1578-fieldset-messages">
    <legend class="cd-fieldset__legend" id="date-default-1578-fieldset-legend">
        Date de naissance
        <span class="cd-hint-text">Texte de description additionnel</span>
    </legend>
    <div class="cd-fieldset__element cd-fieldset__element--inline cd-fieldset__element--number">
        <div class="cd-input-group">
            <label class="cd-label" for="date-default-1578-bday-day">
                Jour
                <span class="cd-hint-text">Exemple : 14</span>
            </label>
            <input class="cd-input" name="day" id="date-default-1578-bday-day" type="text">
        </div>
    </div>
    <div class="cd-fieldset__element cd-fieldset__element--inline cd-fieldset__element--number">
        <div class="cd-input-group">
            <label class="cd-label" for="date-default-1578-bday-month">
                Mois
                <span class="cd-hint-text">Exemple : 12</span>
            </label>
            <input class="cd-input" name="month" id="date-default-1578-bday-month" type="text">
        </div>
    </div>
    <div class="cd-fieldset__element cd-fieldset__element--inline cd-fieldset__element--inline-grow cd-fieldset__element--year">
        <div class="cd-input-group">
            <label class="cd-label" for="date-default-1578-bday-year">
                Année
                <span class="cd-hint-text">Exemple : 1984</span>
            </label>
            <input class="cd-input" name="year" id="date-default-1578-bday-year" type="text">
        </div>
    </div>
    <div class="cd-messages-group" id="date-default-1578-fieldset-messages" aria-live="polite">
    </div>
</fieldset>
</div>

:::cd-accordion[Extrait de code]{id='accordion-date'}

```html
<fieldset class="cd-fieldset" id="date-default-1578-fieldset" role="group" aria-labelledby="date-default-1578-fieldset-legend date-default-1578-fieldset-messages">
    <legend class="cd-fieldset__legend" id="date-default-1578-fieldset-legend">
        Date de naissance
        <span class="cd-hint-text">Texte de description additionnel</span>
    </legend>
    <div class="cd-fieldset__element cd-fieldset__element--inline cd-fieldset__element--number">
        <div class="cd-input-group">
            <label class="cd-label" for="date-default-1578-bday-day">
                Jour
                <span class="cd-hint-text">Exemple : 14</span>
            </label>
            <input class="cd-input" name="day" id="date-default-1578-bday-day" type="text">
        </div>
    </div>
    <div class="cd-fieldset__element cd-fieldset__element--inline cd-fieldset__element--number">
        <div class="cd-input-group">
            <label class="cd-label" for="date-default-1578-bday-month">
                Mois
                <span class="cd-hint-text">Exemple : 12</span>
            </label>
            <input class="cd-input" name="month" id="date-default-1578-bday-month" type="text">
        </div>
    </div>
    <div class="cd-fieldset__element cd-fieldset__element--inline cd-fieldset__element--inline-grow cd-fieldset__element--year">
        <div class="cd-input-group">
            <label class="cd-label" for="date-default-1578-bday-year">
                Année
                <span class="cd-hint-text">Exemple : 1984</span>
            </label>
            <input class="cd-input" name="year" id="date-default-1578-bday-year" type="text">
        </div>
    </div>
    <div class="cd-messages-group" id="date-default-1578-fieldset-messages" aria-live="polite">
    </div>
</fieldset>
```

:::

## Bonnes pratiques

- Préciser le format attendu dans la description de chaque champ de saisie
- Les messages d'erreurs/succès spécifiques à chaque champs (ex : jour invalide) doivent être liés indépendamment via un attribut `aria-describedby` sur chaque `input`. Si l'erreur est général (ex : date invalide), la liaison se fait au niveau du `fieldset`.

### Accessibilité

- [Suivre les recommandations d'accessibilité d'un champ de saisie](../../../../../component/input/_part/doc/index.md)
- [On peut aussi utiliser un champ unique de type="date"](../../../../../component/input/_part/doc/index.md)
