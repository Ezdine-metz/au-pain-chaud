import React from 'react';

export interface PriceTagProps {
  /** Montant en euros (ex. 1.3 → « 1,30 € »). */
  amount: number;
  /** @default '€' */
  currency?: string;
  /** @default 'md' */
  size?: 'sm' | 'md' | 'lg';
  /** @default 'accent' */
  tone?: 'accent' | 'crust';
  style?: React.CSSProperties;
}

export function PriceTag(props: PriceTagProps): JSX.Element;
