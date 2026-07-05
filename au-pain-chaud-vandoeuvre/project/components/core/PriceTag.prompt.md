Affiche un prix au format français (virgule décimale, symbole €) en Bitter, chiffres tabulaires.

```jsx
<PriceTag amount={1.3} />          // 1,30 €
<PriceTag amount={4.5} size="lg" tone="accent" />
```

`tone="accent"` = rouge confiture (par défaut, pour la carte), `crust` = brun discret. Toujours des chiffres tabulaires pour aligner les colonnes de prix.
