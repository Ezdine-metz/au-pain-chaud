import React from 'react';

export interface SectionHeadingProps {
  /** Sur-titre manuscrit (Caveat), optionnel. */
  eyebrow?: string;
  title: string;
  /** @default 'left' */
  align?: 'left' | 'center';
  style?: React.CSSProperties;
}

export function SectionHeading(props: SectionHeadingProps): JSX.Element;
