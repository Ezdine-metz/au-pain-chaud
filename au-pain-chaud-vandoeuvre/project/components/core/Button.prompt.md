Bouton d'action principal de la marque — pill chaleureux, utilisé pour les CTA (« J'en prends », « Commander », « Voir la carte »).

```jsx
<Button variant="primary" size="md" onClick={handleOrder}>J'en prends</Button>
<Button variant="accent" icon={<CartIcon/>}>Commander</Button>
<Button variant="secondary">Voir la carte</Button>
<Button variant="ghost" size="sm">Annuler</Button>
```

Variants: `primary` (brun croûte, action par défaut), `accent` (rouge confiture, mise en avant forte), `secondary` (contour kraft), `ghost` (texte seul). Sizes: `sm` / `md` / `lg`. Le bouton s'enfonce légèrement au clic (feedback tactile gourmand).
