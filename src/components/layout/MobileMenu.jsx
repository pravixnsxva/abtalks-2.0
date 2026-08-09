import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { X, Search, Bookmark, ShoppingBag, Sparkles } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useSaved } from '../../context/SavedContext';

export const MobileMenu = ({ isOpen, onClose, onOpenSearch }) => {
  const { totalItemsCount, setIsCartOpen } = useCart();
  const { savedEpisodeIds, setIsSavedDrawerOpen } = useSaved();

  if (!isOpen) return null;

  const links = [
    { name: 'HOME', path: '/' },
    { name: 'ABOUT #ABTALKS', path: '/about' },
    { name: '4 SERIES FORMATS', path: '/series' },
    { name: 'EPISODES', path: '/episodes' },
    { name: 'GUESTS', path: '/guests' },
    { name: 'UNTOLD STORIES', path: '/untold-stories' },
    { name: 'COMMUNITY', path: '/community' },
    { name: 'CARD GAME', path: '/card-game' },
    { name: 'SHOP', path: '/shop' },
    { name: 'CONTACT', path: '/contact' }
  ];

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: 'rgba(9, 9, 10, 0.98)',
      backdropFilter: 'blur(20px)',
      zIndex: 2500,
      display: 'flex',
      flexDirection: 'column',
      padding: '2rem'
    }}>
      {/* Top Controls */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
        <Link to="/" onClick={onClose} className="brand-logo" style={{ fontSize: '1.6rem' }}>
          <span className="brand-hash">#AB</span>talks
        </Link>
        <button onClick={onClose} className="icon-btn" aria-label="Close menu">
          <X size={22} />
        </button>
      </div>

      {/* Nav List */}
      <div style={{ flex: 1, overflowY: 'auto' }}>
        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
          {links.map(link => (
            <li key={link.name}>
              <NavLink
                to={link.path}
                onClick={onClose}
                style={({ isActive }) => ({
                  fontSize: '1.4rem',
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  letterSpacing: '0.04em',
                  color: isActive ? 'var(--accent-red)' : 'var(--text-primary)',
                  display: 'inline-block'
                })}
              >
                {link.name}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>

      {/* Quick Action Badges */}
      <div style={{
        paddingTop: '1.5rem',
        borderTop: '1px solid var(--border-subtle)',
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '0.8rem'
      }}>
        <button
          onClick={() => { onClose(); onOpenSearch(); }}
          style={{
            background: 'var(--bg-glass-card)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-md)',
            padding: '0.8rem',
            color: '#fff',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.4rem',
            fontSize: '0.75rem',
            fontWeight: 700
          }}
        >
          <Search size={18} />
          SEARCH
        </button>

        <button
          onClick={() => { onClose(); setIsSavedDrawerOpen(true); }}
          style={{
            background: 'var(--bg-glass-card)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-md)',
            padding: '0.8rem',
            color: '#fff',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.4rem',
            fontSize: '0.75rem',
            fontWeight: 700
          }}
        >
          <Bookmark size={18} />
          SAVED ({savedEpisodeIds.length})
        </button>

        <button
          onClick={() => { onClose(); setIsCartOpen(true); }}
          style={{
            background: 'var(--bg-glass-card)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-md)',
            padding: '0.8rem',
            color: '#fff',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.4rem',
            fontSize: '0.75rem',
            fontWeight: 700
          }}
        >
          <ShoppingBag size={18} />
          CART ({totalItemsCount})
        </button>
      </div>
    </div>
  );
};
