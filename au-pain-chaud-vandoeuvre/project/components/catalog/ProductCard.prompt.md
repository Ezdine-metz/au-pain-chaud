Carte produit pour la vitrine et le click & collect. Compose `Badge` et `PriceTag`. Survol : la carte se soulève et l'image zoome doucement.

```jsx
<ProductCard
  name="Croissant au beurre"
  description="Pur beurre AOP, feuilletage maison."
  price={1.3}
  badge="Sorti du four"
  onAdd={() => addToCart('croissant')}
/>
```

Sans `image`, un fond kraft avec l'épi de blé sert de placeholder — pratique pour prototyper avant les photos.
