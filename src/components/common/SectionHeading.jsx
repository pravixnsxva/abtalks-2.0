import React from 'react';

export const SectionHeading = ({
  badge,
  badgeVariant = 'berry',
  title,
  subtitle,
  align = 'left',
  className = ''
}) => {
  const badgeClass = badgeVariant === 'mint' ? 'badge-mint' : badgeVariant === 'waffle' ? 'badge-waffle' : badgeVariant === 'mocha' ? 'badge-mocha' : 'badge';

  return (
    <div style={{
      textAlign: align,
      marginBottom: '3.5rem',
      maxWidth: align === 'center' ? '820px' : '100%',
      margin: align === 'center' ? '0 auto 3.5rem auto' : '0 0 3.5rem 0'
    }} className={className}>
      {badge && (
        <span className={badgeClass} style={{ marginBottom: '1.2rem' }}>
          {badge}
        </span>
      )}
      {title && (
        <h2 style={{
          fontSize: 'clamp(2.2rem, 4.5vw, 3.4rem)',
          fontWeight: 800,
          textTransform: 'uppercase',
          letterSpacing: '-0.02em',
          lineHeight: 1.1,
          color: 'var(--mocha-dark)',
          marginBottom: subtitle ? '1rem' : '0'
        }}>
          {title}
        </h2>
      )}
      {subtitle && (
        <p style={{
          fontSize: '1.15rem',
          color: 'var(--mocha-text)',
          lineHeight: 1.65
        }}>
          {subtitle}
        </p>
      )}
    </div>
  );
};
