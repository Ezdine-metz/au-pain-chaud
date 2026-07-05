import React from 'react';

/**
 * Button — bouton d'action Au Pain Chaud.
 * Coins arrondis (pill), chaleureux, avec un léger enfoncement au clic.
 */
export function Button({
  children,
  variant = 'primary',   // 'primary' | 'secondary' | 'ghost' | 'accent'
  size = 'md',           // 'sm' | 'md' | 'lg'
  icon = null,
  iconRight = false,
  disabled = false,
  onClick,
  type = 'button',
  style = {},
  ...rest
}) {
  const sizes = {
    sm: { padding: '7px 14px', font: '13px' },
    md: { padding: '10px 20px', font: '14.5px' },
    lg: { padding: '13px 28px', font: '16px' },
  };
  const variants = {
    primary: { background: 'var(--color-primary)', color: 'var(--color-primary-contrast)', border: '1.5px solid var(--color-primary)' },
    accent:  { background: 'var(--color-accent)', color: '#fff', border: '1.5px solid var(--color-accent)' },
    secondary: { background: 'transparent', color: 'var(--crust-600)', border: '1.5px solid var(--color-border-strong)' },
    ghost: { background: 'transparent', color: 'var(--crust-600)', border: '1.5px solid transparent' },
  };
  const s = sizes[size] || sizes.md;
  const v = variants[variant] || variants.primary;

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: '8px',
        fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: s.font,
        padding: s.padding, borderRadius: 'var(--radius-pill)',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : 1,
        transition: 'transform var(--dur-fast) var(--ease), filter var(--dur) var(--ease), background var(--dur) var(--ease)',
        whiteSpace: 'nowrap', lineHeight: 1.1,
        ...v, ...style,
      }}
      onMouseDown={(e) => { if (!disabled) e.currentTarget.style.transform = 'translateY(1px) scale(0.985)'; }}
      onMouseUp={(e) => { e.currentTarget.style.transform = 'none'; }}
      onMouseLeave={(e) => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.filter = 'none'; }}
      onMouseEnter={(e) => { if (!disabled) e.currentTarget.style.filter = 'brightness(0.94)'; }}
      {...rest}
    >
      {icon && !iconRight ? <span style={{ display: 'inline-flex' }}>{icon}</span> : null}
      {children}
      {icon && iconRight ? <span style={{ display: 'inline-flex' }}>{icon}</span> : null}
    </button>
  );
}
