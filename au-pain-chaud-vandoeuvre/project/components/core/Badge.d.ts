import React from 'react';

export interface BadgeProps {
  children: React.ReactNode;
  /** Teinte sémantique. @default 'crust' */
  tone?: 'crust' | 'fresh' | 'confiture' | 'butter' | 'solid' | 'neutral';
  style?: React.CSSProperties;
}

export function Badge(props: BadgeProps): JSX.Element;
