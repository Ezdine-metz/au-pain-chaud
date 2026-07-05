import React from 'react';

/**
 * SectionHeading — en-tête de section : sur-titre manuscrit + titre Bitter.
 */
export function SectionHeading({ eyebrow, title, align = 'left', style = {} }) {
  return (
    <div style={{ textAlign: align, display: 'flex', flexDirection: 'column', gap: '2px',
      alignItems: align === 'center' ? 'center' : 'flex-start', ...style }}>
      {eyebrow && (
        <span style={{ fontFamily: 'var(--font-script)', fontSize: '26px', color: 'var(--color-accent)', lineHeight: 1 }}>{eyebrow}</span>
      )}
      <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(26px, 4vw, 40px)',
        color: 'var(--color-text)', margin: 0, letterSpacing: 'var(--tracking-tight)' }}>{title}</h2>
      <span aria-hidden="true" style={{ display: 'block', width: '54px', height: '3px', borderRadius: '3px',
        background: 'var(--crust-400)', marginTop: '10px' }}></span>
    </div>
  );
}
