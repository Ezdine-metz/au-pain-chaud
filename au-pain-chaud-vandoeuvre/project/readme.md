# Au Pain Chaud — Design System

Design system de **Au Pain Chaud**, une boulangerie-pâtisserie & salon de thé de quartier.
Marque créée de A à Z (aucune source de marque préexistante fournie) sur la base du brief client :
positionnement convivial de quartier, ambiance rustique chaleureuse (bois, kraft, croûte dorée),
ton tutoiement gourmand, gamme accessible.

> ⚠️ **Marque fictive / à valider.** Nom, adresse, téléphone, prix et textes sont des exemples
> cohérents à remplacer par les vraies informations du client.

---

## La marque en bref

- **Nom :** Au Pain Chaud
- **Signature :** « le bon pain, chaque matin » · « le bon pain du quartier »
- **Métier :** Boulangerie · Pâtisserie · Salon de thé · Snacking (sandwichs)
- **Positionnement :** convivial de quartier, chaleureux et accessible — le bon pain pour tout le monde.
- **Cœur de cible :** habitués du quartier, actifs pressés (déjeuner sur le pouce), gourmets & amateurs de pâtisserie.
- **Univers produits mis en avant :** pains & viennoiseries, pâtisseries fines, sandwichs & snacking, salon de thé.

---

## CONTENT FUNDAMENTALS — la voix

Le ton est **chaleureux, familier et gourmand**. On parle comme le boulanger du coin qui te connaît.

- **Tutoiement systématique.** « Viens tant que c'est chaud », « ton croissant préféré ».
- **Phrases courtes, concrètes, sensorielles.** On évoque le geste et la matière : « pétri ce matin »,
  « sorti du four à 7h », « croûte dorée, mie alvéolée ».
- **Casse douce.** Titres en capitale initiale seulement (pas de CRIS en majuscules). Les labels/étiquettes
  utilisent de petites capitales espacées (`SORTI DU FOUR`).
- **Registre :** proximité et générosité, jamais corporate ni promotionnel agressif. On ne « propose pas
  une gamme de produits » — on « garde ton pain au chaud ».
- **Ponctuation :** un seul point d'exclamation à la fois, jamais en rafale. Le tiret cadratin (—) rythme les phrases.
- **Emoji :** aucun. La chaleur passe par les mots et la typo manuscrite, pas par les émoticônes.
- **Signature manuscrite (Caveat)** en touche gourmande : « fait maison, tous les jours ! », « une pause douceur ».

Exemples ✓ : « Sorti du four à 7h — viens tant que c'est chaud. » · « Les prix, on les garde tout doux. »
Exemples ✗ : « Nous vous proposons une large gamme de produits de boulangerie. » · « OFFRE EXCEPTIONNELLE !!! »

---

## VISUAL FOUNDATIONS

**Palette — rustique & chaleureuse.** Papier crème et kraft en fond, bruns « croûte » et bois pour la
structure, accents gourmands (rouge confiture, prune figue, vert sauge, jaune beurre) par petites touches.
- Fonds : crème `--paper-50` (#FCF6EA) dominant, kraft `--paper-200`/`--kraft-300` pour les zones chaudes,
  espresso `--espresso-800/900` pour les bandeaux sombres (footer, strip).
- Action : brun croûte `--color-primary` (#A5641F) ; mise en avant forte & **prix** en rouge confiture `--color-accent` (#A8322E).
- Les accents ne servent jamais de grands aplats — juste badges, prix, filets, sur-titres.

**Typographie — 3 familles.**
- **Bitter** (slab serif chaleureux) : titres, prix, nom de marque. Graisses 700/800, interlettrage serré.
- **Karla** (sans humaniste) : tout le corps de texte, labels, boutons. Lecture douce, 16px mini.
- **Caveat** (manuscrit) : sur-titres et signatures gourmandes, **avec parcimonie** (1 par bloc max).

**Formes & profondeur.**
- **Rayons doux** partout : boutons en pill (`--radius-pill`), cartes `--radius-lg` (16px), jamais d'angles vifs.
- **Ombres chaudes** teintées espresso (`--shadow-*`), jamais grises/froides.
- **Bordures kraft** fines (`--color-border`) pour délimiter cartes et champs.
- Filets décoratifs en **pointillés/tirets kraft** (leaders de menu, séparateurs de section).

**Motifs & texture.**
- **Épi de blé** : motif signature, décline le logo et sert de placeholder produit (fond kraft + épi ton sur ton).
- **Grain de papier** subtil (`--paper-grain`) sur les surfaces print (carte, sac, carte de visite).
- **Sceau rond** (cercle + texte circulaire + épi + monogramme A·P·C) pour les moments de marque forts.
- Placeholders produits = dégradés radiaux chauds variés (kraft → croûte) plutôt que photos, en attendant les vrais visuels.

**Mouvement & états.**
- Animations discrètes : cartes qui se **soulèvent** au survol (translateY -3/-4px + ombre `lg`), image qui zoome doucement.
- Boutons : léger **enfoncement** au clic (translateY 1px + scale .985), assombrissement au survol (brightness .93).
- Easing `--ease` (sortie douce) ; `--ease-soft` (petit rebond gourmand) pour les cartes.
- ⚠️ **Pas d'animation d'entrée en `opacity:0`** sur les écrans : bascule instantanée (fiabilité de rendu/capture).

**Imagerie (à fournir).** Photos chaudes, lumière dorée du matin, gros plans texturés (croûte, feuilletage,
vapeur). Cadrages serrés, tons ambrés. En leur absence, on utilise les placeholders kraft + épi.

---

## ICONOGRAPHY

- **Approche minimale, trait fin.** Icônes ligne (stroke ~2px, bouts arrondis) type **Lucide/Feather**,
  dessinées inline en SVG dans les maquettes (localisation, horloge, téléphone, enveloppe pour le contact).
  Pour un projet de production, charger **Lucide** (CDN) pour rester cohérent — c'est le set de substitution retenu.
- **Motif de marque = l'épi de blé**, dessiné en SVG (pas une icône d'usage courant mais la brique iconographique
  identitaire). Décliné : sur crème, sur brun, en placeholder produit, en filigrane.
- **Sceau rond** avec texte circulaire (`<textPath>`) pour hero, carte imprimable, tampons.
- **Aucun emoji**, aucun caractère unicode détourné en icône. Les puces décoratives sont des petits losanges/points kraft.
- Assets fournis : `assets/monogram.svg` (sceau complet), `assets/monogram-mini.svg` (pastille ronde brune).

---

## Index / manifeste

**Racine**
- `styles.css` — point d'entrée global (à lier par les consommateurs) ; uniquement des `@import`.
- `readme.md` — ce guide.
- `SKILL.md` — mode d'emploi Agent Skill.

**`tokens/`** — variables CSS
- `colors.css` · `typography.css` · `spacing.css` · `effects.css`

**`assets/`**
- `monogram.svg` — sceau rond complet (épi + texte circulaire + A·P·C).
- `monogram-mini.svg` — pastille ronde brune (favicon, en-tête).

**`components/`** — primitives React (`.jsx` + `.d.ts` + `.prompt.md`)
- `core/` — **Button**, **Badge**, **PriceTag**, **Input**
- `catalog/` — **ProductCard**, **SectionHeading**

**`ui_kits/`** — maquettes haute-fidélité
- `site-vitrine/` — **site vitrine interactif** : Accueil, La carte, Nous trouver (click-through).
- `carte-salon/` — **carte / menu imprimable** A4 (salon de thé + boulangerie).
- `print/` — **éléments print** : carte de visite recto/verso, sac kraft, étiquettes & stickers.

**`guidelines/`** — cartes de fondation (onglet Design System)
- Couleurs (neutres, croûte, accents, sémantiques), Type (familles, échelle, corps),
  Spacing (échelle, rayons & ombres), Brand (monogramme, wordmark, voix).

---

## Substitutions à valider (police / assets)

- **Polices Google Fonts** utilisées à défaut de fichiers fournis : **Bitter**, **Karla**, **Caveat**
  (chargées via `@import` dans `styles.css`). À confirmer ou remplacer par des fichiers `.woff2` maison.
- **Icônes** : Lucide (CDN) comme set de substitution, aligné au style ligne fine des maquettes.
- **Logo** : aucun logo fourni — le **sceau/monogramme épi de blé** est une **proposition** à faire valider,
  pas une marque déposée existante.
- **Photos** : placeholders kraft + épi en attendant les vrais visuels produits.
