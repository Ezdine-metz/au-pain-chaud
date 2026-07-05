import React from 'react';
import { Badge } from '../core/Badge.jsx';
import { PriceTag } from '../core/PriceTag.jsx';

/**
 * ProductCard — carte produit (viennoiserie, pâtisserie, sandwich).
 * Image en haut, nom en Bitter, courte description gourmande, prix + action.
 */
export function ProductCard({
  name, description, price, image, badge, badgeTone = 'crust',
  onAdd, actionLabel = 'J\u2019en prends', style = {},
}) {
  const [hover, setHover] = React.useState(false);
  return (
    <article
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: 'flex', flexDirection: 'column',
        background: 'var(--color-surface)', border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-lg)', overflow: 'hidden',
        boxShadow: hover ? 'var(--shadow-lg)' : 'var(--shadow-sm)',
        transform: hover ? 'translateY(-3px)' : 'none',
        transition: 'transform var(--dur) var(--ease-soft), box-shadow var(--dur) var(--ease)',
        ...style,
      }}
    >
      <div style={{ position: 'relative', aspectRatio: '4 / 3', background: 'var(--paper-200)', overflow: 'hidden' }}>
        {image ? (
          <img src={image} alt={name} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block',
            transform: hover ? 'scale(1.05)' : 'scale(1)', transition: 'transform var(--dur-slow) var(--ease)' }} />
        ) : (
          <div style={{ width: '100%', height: '100%', display: 'grid', placeItems: 'center',
            background: 'radial-gradient(120% 100% at 50% 0%, var(--kraft-300), var(--paper-200))' }}>
            <svg viewBox="0 0 88 88" width="46" height="46" style={{ opacity: 0.55 }}>
              <g stroke="var(--crust-500)" strokeWidth="2.4" strokeLinecap="round" fill="none">
                <path d="M44 64 L44 28"/><path d="M44 34 C36 30 30 34 28 42"/><path d="M44 45 C36 41 30 45 28 53"/>
                <path d="M44 34 C52 30 58 34 60 42"/><path d="M44 45 C52 41 58 45 60 53"/>
                <path d="M44 28 C40 22 40 19 42 16"/><path d="M44 28 C48 22 48 19 46 16"/>
              </g>
            </svg>
          </div>
        )}
        {badge && (
          <div style={{ position: 'absolute', top: '10px', left: '10px' }}>
            <Badge tone={badgeTone}>{badge}</Badge>
          </div>
        )}
      </div>
      <div style={{ padding: 'var(--space-4)', display: 'flex', flexDirection: 'column', gap: '6px', flex: 1 }}>
        <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '18px', color: 'var(--color-text)', margin: 0 }}>{name}</h3>
        {description && <p style={{ fontFamily: 'var(--font-body)', fontSize: '13.5px', lineHeight: 1.45, color: 'var(--color-text-muted)', margin: 0 }}>{description}</p>}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto', paddingTop: 'var(--space-3)' }}>
          <PriceTag amount={price} />
          {onAdd && (
            <button onClick={onAdd} style={{
              fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '13px',
              color: 'var(--color-primary-contrast)', background: 'var(--color-primary)',
              border: 'none', borderRadius: 'var(--radius-pill)', padding: '8px 15px', cursor: 'pointer',
              transition: 'filter var(--dur) var(--ease)',
            }}
            onMouseEnter={(e) => e.currentTarget.style.filter = 'brightness(0.93)'}
            onMouseLeave={(e) => e.currentTarget.style.filter = 'none'}>
              {actionLabel}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
