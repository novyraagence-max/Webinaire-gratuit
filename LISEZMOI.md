# Site EduNova Academy, Masterclass IA

Site statique : aucun outil à installer. Ouvre `index.html` dans un navigateur pour le voir.

## Contenu du dossier

```
index.html      la page
css/style.css   le style de la page
css/tokens.css  les couleurs, polices et espacements
css/base.css    les réglages de base
js/main.js      menu mobile, compte à rebours, animations
images/         les images
```

## Remplacer les images provisoires

Les images actuelles sont découpées dans les visuels de maquette : elles sont provisoires.
Remplace chaque fichier par ton original **en gardant exactement le même nom**.

| Fichier | Où il apparaît | Format conseillé |
|---|---|---|
| `images/logo.png` | Menu et pied de page (sur fond noir) | PNG, fond transparent ou noir, environ 300 × 100 px |
| `images/avatar-hero.jpg` | Haut de page, à droite du titre | Portrait vertical, environ 900 × 1060 px |
| `images/jour1-avatar.jpg` | Programme, jour 1 | Paysage 3:2, environ 1080 × 756 px |
| `images/jour2-ugc.jpg` | Programme, jour 2 | Paysage 3:2, environ 1080 × 756 px |
| `images/jour3-site.jpg` | Programme, jour 3 | Paysage 3:2, environ 1080 × 756 px |
| `images/creation-avatar.jpg` | Section « Imagine ce que tu pourras créer » | Paysage 3:2, environ 800 × 534 px |
| `images/creation-ugc.jpg` | Même section | Paysage 3:2 |
| `images/creation-site.jpg` | Même section | Paysage 3:2 |
| `images/apropos.jpg` | Section « Bienvenue chez EduNova Academy » | Paysage, environ 900 × 770 px |

Si le format change beaucoup, mets à jour `width` et `height` de la balise `<img>` correspondante dans `index.html`.

## Réglages rapides

- **Heure de début du compte à rebours** : `js/main.js`, ligne `DEBUT` (par défaut 18/12/2026 à 00:00, heure de Brazzaville).
- **Message WhatsApp pré-rempli** : dans `index.html`, cherche `wa.me/242061067302?text=` (8 liens). Le texte est encodé pour une URL.
- **Couleurs** : variables dans `css/tokens.css` (`--color-accent` pour le jaune, `--color-paper` pour le fond).

## Mise en ligne

**GitHub Pages** : dans le dépôt, Settings, Pages, Source « Deploy from a branch », branche `main`, dossier `/ (root)`. Le site sera en ligne à l'adresse indiquée après une ou deux minutes.

Ailleurs : envoie tout le dossier tel quel sur ton hébergeur (Netlify, Vercel, Hostinger, o2switch…). Aucun réglage serveur n'est nécessaire.
