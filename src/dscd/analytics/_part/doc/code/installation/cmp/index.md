---
title: Consent Manager Platform
sitemap:
  noindex: true
---

## class ConsentManagerPlatform

L’instance de ConsentManagerPlatform est accessible depuis :

```javascript
window.dscd.analytics.cmp
```

### CONFIGURATION

```javascript
<script>
    window.dscd = {
        analytics: {
            cmp: {
            id: 'tarteaucitron'
            },
        }
    };
</script>
```

la configuration d’une CMP permet d’automatiser son lancement

### MÉTHODES

##### integrateTarteAuCitron

`window.dscd.analytics.cmp.integrateTarteAuCitron()`

Permet d’intégrer tarteaucitron

équivalent de la première étape décrite [dans la documentation Eulerian](https://eulerian.wiki/doku.php?id=fr:quickonboarding:installation:cmp#tarteaucitron)

* * *
