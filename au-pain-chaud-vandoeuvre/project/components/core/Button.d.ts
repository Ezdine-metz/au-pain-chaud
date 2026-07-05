import React from 'react';

export interface ButtonProps {
  children: React.ReactNode;
  /** Style d'action. @default 'primary' */
  variant?: 'primary' | 'secondary' | 'ghost' | 'accent';
  /** @default 'md' */
  size?: 'sm' | 'md' | 'lg';
  /** Glyphe / SVG optionnel. */
  icon?: React.ReactNode;
  /** Place l'icône à droite. @default false */
  iconRight?: boolean;
  disabled?: boolean;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  type?: 'button' | 'submit' | 'reset';
  style?: React.CSSProperties;
}

export function Button(props: ButtonProps): JSX.Element;
