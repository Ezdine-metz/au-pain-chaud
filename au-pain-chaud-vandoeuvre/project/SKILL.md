---
name: au-pain-chaud-design
description: Use this skill to generate well-branded interfaces and assets for Au Pain Chaud, a warm neighborhood bakery / patisserie / tea salon (boulangerie-pâtisserie & salon de thé), either for production or throwaway prototypes/mocks. Contains the brand's colors, typography, fonts, wheat-seal logo assets, reusable UI components, and full UI kits (storefront website, printable menu, print collateral). French-language, rustic-warm (kraft & golden-crust) aesthetic.
user-invocable: true
---

Read the `readme.md` file within this skill first — it holds the brand context, voice (chaleureux, tutoiement, gourmand), visual foundations, and a full manifest — then explore the other files.

- **Foundations** live in `tokens/*.css`, all reachable from `styles.css`. Always link `styles.css` and use the CSS custom properties (`--color-primary`, `--font-display`, `--radius-lg`, `--shadow-md`…) rather than hard-coding values.
- **Components** are in `components/` (`core/`, `catalog/`) as React `.jsx` with `.d.ts` + `.prompt.md`. Read the prompt files for usage.
- **UI kits** in `ui_kits/` are the reference look: `site-vitrine/` (storefront), `carte-salon/` (printable A4 menu), `print/` (business card, kraft bag, stickers). Copy and fork these to start a new artifact.
- **Brand assets** in `assets/` (`monogram.svg` seal, `monogram-mini.svg` pastille).

If creating visual artifacts (slides, mocks, throwaway prototypes), copy assets out and create static HTML files for the user to view. If working on production code, copy assets and apply the rules here to become an expert in designing with this brand.

Key brand rules to respect: French copy, tutoiement, warm/generous tone; Bitter (titles) + Karla (body) + Caveat (handwritten accent, sparingly); kraft/cream backgrounds with golden-crust brown actions and confiture-red prices; soft pill/rounded shapes; warm espresso-tinted shadows; wheat-sheaf motif; no emoji. Avoid entrance `opacity:0` animations on full screens.

If the user invokes this skill without other guidance, ask what they want to build, ask a few focused questions, and act as an expert designer who outputs HTML artifacts or production code, depending on the need.
