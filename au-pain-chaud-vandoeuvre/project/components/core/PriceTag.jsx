import React from 'react';

/**
 * PriceTag — prix en euros, style croûte/confiture, chiffres tabulaires.
 */
export function PriceTag({ amount, currency = '€', size = 'md', tone = 'accent', style = {} }) {
  const sizes = { sm: '15px', md: '20px', lg: '28px' };
  const color = tone === 'accent' ? 'var(--color-price)' : 'var(--crust-600)';
  // format FR : virgule décimale
  const [euros, cents] = Number(amount).toFixed(2).split('.');
  return (
    <span style={{
      fontFamily: 'var(--font-display)', fontWeight: 700,
      color, fontSize: sizes[size] || sizes.md, lineHeight: 1,
      fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap', ...style,
    }}>
      {euros}
      <span style={{ fontSize: '0.7em' }}>,{cents}</span>
      <span style={{ fontSize: '0.7em', marginLeft: '2px' }}>{currency}</span>
    </span>
  );
}
