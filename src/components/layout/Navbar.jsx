import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Search, ShoppingBag, Bookmark, Menu } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useSaved } from '../../context/SavedContext';

export const Navbar = ({ onOpenSearch, onOpenMobileMenu }) => {
  const [scrolled, setScrolled] = useState(false);
  const { totalItemsCount, setIsCartOpen } = useCart();
  const { savedEpisodeIds, setIsSavedDrawerOpen } = useSaved();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'HOME', path: '/' },
    { name: 'ABOUT', path: '/about' },
    { name: 'SERIES', path: '/series' },
    { name: 'EPISODES', path: '/episodes' },
    { name: 'GUESTS', path: '/guests' },
    { name: 'UNTOLD STORIES', path: '/untold-stories' },
    { name: 'CARD GAME', path: '/card-game' },
    { name: 'SHOP', path: '/shop' },
    { name: 'CONTACT', path: '/contact' }
  ];

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-container">
        {/* Brand Logo */}
        <Link to="/" className="brand-logo">
          <span className="brand-hash" style={{ color: 'var(--berry-bliss)' }}>#AB</span>
          <span style={{ color: 'var(--mocha-dark)' }}>talks</span>
        </Link>

        {/* Desktop Navigation */}
        <nav>
          <ul className="nav-links">
            {navLinks.map((link) => (
              <li key={link.name}>
                <NavLink
                  to={link.path}
                  className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                  end={link.path === '/'}
                >
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Action Controls */}
        <div className="nav-actions">
          {/* Global Search Button */}
          <button
            onClick={onOpenSearch}
            className="icon-btn"
            title="Search episodes, guests, stories (Press /)"
            aria-label="Search"
          >
            <Search size={18} />
          </button>

          {/* Watch Later / Saved Episodes Button */}
          <button
            onClick={() => setIsSavedDrawerOpen(true)}
            className="icon-btn"
            title="Saved Episodes / Watch Later"
            aria-label="Saved Episodes"
          >
            <Bookmark size={18} />
            {savedEpisodeIds.length > 0 && (
              <span className="icon-badge">{savedEpisodeIds.length}</span>
            )}
          </button>

          {/* Cart Drawer Trigger */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="icon-btn"
            title="Shopping Cart"
            aria-label="Shopping Cart"
          >
            <ShoppingBag size={18} />
            {totalItemsCount > 0 && (
              <span className="icon-badge">{totalItemsCount}</span>
            )}
          </button>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={onOpenMobileMenu}
            className="icon-btn"
            style={{ display: 'flex' }}
            aria-label="Mobile Navigation Menu"
          >
            <Menu size={20} />
          </button>
        </div>
      </div>
    </header>
  );
};
