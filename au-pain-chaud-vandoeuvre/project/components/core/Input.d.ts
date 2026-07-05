import React from 'react';

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'style'> {
  /** Libellé affiché au-dessus du champ. */
  label?: string;
  /** Texte d'aide sous le champ. */
  hint?: string;
  style?: React.CSSProperties;
}

export function Input(props: InputProps): JSX.Element;
