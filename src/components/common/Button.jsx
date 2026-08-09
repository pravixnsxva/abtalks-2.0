import React from 'react';
import { Link } from 'react-router-dom';

export const Button = ({
  children,
  to,
  onClick,
  variant = 'primary', // 'primary' (Berry Bliss), 'secondary' (Icy Mint), 'outline', 'glass', 'text', 'mocha'
  size = 'md', // 'sm', 'md', 'lg'
  icon: Icon,
  className = '',
  type = 'button',
  disabled = false,
  style: customStyle = {}
}) => {
  const baseStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.6rem',
    fontWeight: '800',
    letterSpacing: '0.04em',
    textTransform: 'uppercase',
    borderRadius: 'var(--radius-full)',
    transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
    cursor: disabled ? 'not-allowed' : 'pointer',
    border: 'none',
    textDecoration: 'none',
    opacity: disabled ? 0.6 : 1
  };

  const sizeStyles = {
    sm: { padding: '0.55rem 1.3rem', fontSize: '0.78rem' },
    md: { padding: '0.85rem 1.85rem', fontSize: '0.88rem' },
    lg: { padding: '1.1rem 2.4rem', fontSize: '0.98rem' }
  };

  const variantStyles = {
    primary: {
      background: 'var(--berry-bliss)',
      color: '#ffffff',
      boxShadow: '0 8px 25px rgba(229, 99, 153, 0.35)',
    },
    secondary: {
      background: 'var(--icy-mint)',
      color: 'var(--mocha-dark)',
      boxShadow: '0 8px 25px rgba(126, 209, 185, 0.35)',
    },
    outline: {
      background: 'transparent',
      color: 'var(--mocha-dark)',
      border: '2px solid var(--mocha-border-strong)'
    },
    glass: {
      background: 'rgba(255, 255, 255, 0.6)',
      color: 'var(--mocha-dark)',
      backdropFilter: 'blur(10px)',
      border: '1px solid var(--mocha-border)'
    },
    mocha: {
      background: 'var(--mocha-dark)',
      color: '#ffffff',
      boxShadow: '0 8px 25px rgba(50, 39, 38, 0.25)'
    },
    text: {
      background: 'transparent',
      color: 'var(--mocha-text)',
      padding: '0.4rem 0.8rem'
    }
  };

  const combinedStyle = {
    ...baseStyle,
    ...sizeStyles[size],
    ...variantStyles[variant],
    ...customStyle
  };

  if (to) {
    return (
      <Link to={to} style={combinedStyle} className={`custom-btn btn-${variant} ${className}`}>
        {Icon && <Icon size={size === 'sm' ? 14 : size === 'lg' ? 20 : 16} />}
        <span>{children}</span>
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      style={combinedStyle}
      disabled={disabled}
      className={`custom-btn btn-${variant} ${className}`}
    >
      {Icon && <Icon size={size === 'sm' ? 14 : size === 'lg' ? 20 : 16} />}
      <span>{children}</span>
    </button>
  );
};
