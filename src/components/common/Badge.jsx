import React from 'react';

export const Badge = ({ children, variant = 'berry', className = '' }) => {
  const badgeClass = variant === 'mint' ? 'badge-mint' : variant === 'waffle' ? 'badge-waffle' : variant === 'mocha' ? 'badge-mocha' : 'badge';
  return (
    <span className={`${badgeClass} ${className}`}>
      {children}
    </span>
  );
};
