# Au Pain Chaud — Site vitrine (Nancy)

Site statique **HTML/CSS/JS**, recodé à partir de la maquette Claude Design, avec les vraies
coordonnées de la boulangerie. Aucune dépendance, aucun build : il suffit d'héberger le dossier.

## Structure
```
site/
├── index.html              Accueil
├── carte.html              La carte
├── contact.html            Plan + itinéraire + formulaire
├── mentions-legales.html   Obligatoire (France)
├── confidentialite.html    RGPD
├── robots.txt / sitemap.xml
└── assets/
    ├── css/main.css        Tokens du design system + styles + responsive
    ├── js/site.js          Menu mobile, formulaires, (bandeau cookies)
    └── img/favicon.svg     Monogramme
```

## Mise en ligne
Déposer le contenu de `site/` sur n'importe quel hébergement statique :
Netlify (glisser-déposer), OVH, Infomaniak, GitHub Pages… Rien d'autre à installer.

## AVANT publication — à compléter (rechercher les balises `[À COMPLÉTER]` et `TODO`)

1. **Domaine** — remplacer `https://www.aupainchaud-nancy.fr/` partout (canonical, OG, sitemap,
   robots, JSON-LD) par le vrai nom de domaine.
2. **E-mail pro** — `bonjour@aupainchaud-nancy.fr` est un exemple : mettre l'adresse réelle.
3. **Mentions légales** — gérant, forme juridique, SIRET, RM/RCS, hébergeur, médiateur conso.
4. **Formulaires** — aujourd'hui en démo (mailto). Pour recevoir les messages proprement :
   créer un formulaire **Formspree** (gratuit) ou **Brevo**, et coller son URL dans
   `action="…"` + `data-endpoint="…"` des `<form>` (contact + newsletter).
5. **Photos** — remplacer les images Unsplash (balises `TODO PHOTO`) par de vraies photos
   de la boutique et des produits. Prévoir aussi `assets/img/og-cover.jpg` (1200×630) pour
   le partage sur les réseaux.
6. **La carte & les prix** — `carte.html` reprend un menu type : valider produits et tarifs
   réels avec la boulangerie.
7. **Horaires** — vérifier : source PagesJaunes = Lun–Ven 7h–14h, Dim 8h–13h, **Samedi fermé**
   (à confirmer, inhabituel pour une boulangerie).

## Après publication (SEO local)
- Créer / revendiquer la fiche **Google Business Profile** (le plus gros levier de visibilité).
- Soumettre le `sitemap.xml` dans **Google Search Console**.
- Vérifier la cohérence **Nom / Adresse / Téléphone** entre le site, Google et PagesJaunes.
