# Portfolio — Younes Houradi

Portfolio personnel en HTML, CSS et JavaScript vanilla. Design éditorial « papier & encre », responsive, sans dépendance ni étape de build.

## Aperçu

- **Objectif** : présenter le profil de Younes Houradi, étudiant en BTS SIO option SISR, et appuyer sa recherche d'alternance de technicien informatique (rythme 2 j formation / 3 j entreprise).
- **Sections** : accueil, profil, expertise, projets, veille technologique, parcours, certifications & centres d'intérêt, contact.
- **Fonctionnalités** : menu mobile accessible, barre de progression de lecture, header au scroll, apparitions progressives, lien de navigation actif.

## Structure

```
portfolio/
├── index.html                  # Contenu et structure de la page
├── styles.css                  # Design, responsive, animations
├── script.js                   # Interactions (menu, scroll, reveal)
├── robots.txt                  # Indexation
└── assets/
    ├── cv-younes-houradi.pdf             # CV téléchargeable
    ├── tableau-synthese-E5-HOURADI.pdf   # Tableau de synthèse E5 (PDF)
    └── tableau-synthese-E5-HOURADI.xlsx  # Tableau de synthèse E5 (Excel)
```

## Lancer le site en local

Ouvrir `index.html` dans un navigateur suffit. Pour un rendu fidèle (polices, PDF), servir le dossier :

```powershell
# Python
python -m http.server 8000

# ou Node.js
npx serve .
```

Puis ouvrir <http://localhost:8000>.

## Personnaliser

- **Textes** : directement dans `index.html`.
- **Couleurs et polices** : variables CSS en haut de `styles.css` (`:root`).
- **CV** : remplacer `assets/cv-younes-houradi.pdf` en conservant le même nom, ou mettre à jour les liens `href`.
- **Tableau de synthèse E5** : le PDF et le classeur Excel se trouvent dans `assets/` ; pour les régénérer, remplir le modèle officiel puis exporter en PDF et conserver les deux noms de fichiers.
- **Coordonnées** : chercher `younes.houradi@gmail.com` et `+33663562488` dans `index.html`.
- **Veille technologique** : les lectures et leurs liens se trouvent dans la section `#veille` de `index.html` ; penser à mettre à jour les dates et les résumés.

## Accessibilité & performance

- Structure sémantique, lien d'évitement, libellés ARIA sur le menu.
- Navigation clavier et focus visibles.
- Respect de `prefers-reduced-motion`.
- Aucune librairie JS ; seules les Google Fonts sont chargées à distance.

## Déploiement

Le site est 100 % statique : il peut être déposé tel quel sur GitHub Pages, Netlify, Vercel ou tout hébergement web classique.

Version en ligne : <https://youneshouradi-svg.github.io/portfolio/> — GitHub Pages, branche `main`, racine du dépôt.
