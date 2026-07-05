import React from 'react';

export interface ProductCardProps {
  name: string;
  description?: string;
  /** Prix en euros. */
  price: number;
  /** URL de la photo. Sans image, un motif kraft + épi s'affiche. */
  image?: string;
  /** Étiquette optionnelle (« Sorti du four »…). */
  badge?: string;
  badgeTone?: 'crust' | 'fresh' | 'confiture' | 'butter' | 'solid' | 'neutral';
  /** Callback bouton d'ajout. Sans lui, pas de bouton. */
  onAdd?: () => void;
  /** @default "J'en prends" */
  actionLabel?: string;
  style?: React.CSSProperties;
}

export function ProductCard(props: ProductCardProps): JSX.Element;
