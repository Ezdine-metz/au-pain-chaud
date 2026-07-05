import React from 'react';

/**
 * Badge — étiquette courte (« Sorti du four », « Bio », « Nouveau »).
 */
export function Badge({ children, tone = 'crust', style = {}, ...rest }) {
  const tones = {
    crust:     { bg: 'var(--paper-200)', fg: 'var(--crust-600)' },
    fresh:     { bg: '#E8EDD9', fg: 'var(--sage-600)' },
    confiture: { bg: '#F6E0DE', fg: 'var(--confiture-600)' },
    butter:    { bg: '#FBEEC8', fg: '#8A6410' },
    solid:     { bg: 'var(--crust-500)', fg: 'var(--paper-50)' },
    neutral:   { bg: 'rgba(90,54,24,.08)', fg: 'var(--espresso-700)' },
  };
  const t = tones[tone] || tones.crust;
  return (
    <span
      style={{
        display: 'inline-flex', alignItems: 'center', gap: '5px',
        fontFamily: 'var(--font-body)', fontWeight: 700,
        fontSize: '11px', letterSpacing: 'var(--tracking-caps)', textTransform: 'uppercase',
        padding: '5px 11px', borderRadius: 'var(--radius-pill)',
        background: t.bg, color: t.fg, lineHeight: 1, whiteSpace: 'nowrap',
        ...style,
      }}
      {...rest}
    >
      {children}
    </span>
  );
}
