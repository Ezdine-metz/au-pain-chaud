import React from 'react';

/**
 * Input — champ de saisie chaleureux (contour kraft, focus croûte).
 */
export function Input({ label, hint, id, type = 'text', style = {}, ...rest }) {
  const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);
  const [focus, setFocus] = React.useState(false);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', ...style }}>
      {label && (
        <label htmlFor={inputId} style={{
          fontFamily: 'var(--font-body)', fontSize: '13px', fontWeight: 600,
          color: 'var(--color-text-muted)',
        }}>{label}</label>
      )}
      <input
        id={inputId}
        type={type}
        onFocus={() => setFocus(true)}
        onBlur={() => setFocus(false)}
        style={{
          fontFamily: 'var(--font-body)', fontSize: '15px', color: 'var(--color-text)',
          padding: '11px 14px', borderRadius: 'var(--radius-md)',
          background: 'var(--color-surface)',
          border: `1.5px solid ${focus ? 'var(--crust-500)' : 'var(--color-border-strong)'}`,
          boxShadow: focus ? 'var(--ring)' : 'none',
          outline: 'none', transition: 'border var(--dur) var(--ease), box-shadow var(--dur) var(--ease)',
        }}
        {...rest}
      />
      {hint && <span style={{ fontFamily: 'var(--font-body)', fontSize: '12px', color: 'var(--color-text-soft)' }}>{hint}</span>}
    </div>
  );
}
