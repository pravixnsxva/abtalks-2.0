import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, X, Play, User, BookOpen } from 'lucide-react';
import { EPISODES } from '../../data/episodes';
import { GUESTS } from '../../data/guests';
import { COMMUNITY_STORIES } from '../../data/stories';

export const SearchModal = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === '/' && !isOpen) {
        e.preventDefault();
      } else if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const cleanQuery = query.trim().toLowerCase();

  const matchingEpisodes = cleanQuery
    ? EPISODES.filter(ep =>
        ep.title.toLowerCase().includes(cleanQuery) ||
        ep.guestName.toLowerCase().includes(cleanQuery) ||
        ep.category.toLowerCase().includes(cleanQuery) ||
        ep.keyThemes.some(t => t.toLowerCase().includes(cleanQuery))
      )
    : EPISODES.slice(0, 3);

  const matchingGuests = cleanQuery
    ? GUESTS.filter(g =>
        g.name.toLowerCase().includes(cleanQuery) ||
        g.title.toLowerCase().includes(cleanQuery) ||
        g.profession.toLowerCase().includes(cleanQuery)
      )
    : GUESTS.slice(0, 3);

  const matchingStories = cleanQuery
    ? COMMUNITY_STORIES.filter(s =>
        s.title.toLowerCase().includes(cleanQuery) ||
        s.author.toLowerCase().includes(cleanQuery) ||
        s.category.toLowerCase().includes(cleanQuery)
      )
    : [];

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="glass-panel"
        style={{
          width: '100%',
          maxWidth: '780px',
          maxHeight: '85vh',
          background: 'var(--vanilla-light)',
          border: '1px solid var(--mocha-border-strong)',
          borderRadius: 'var(--radius-lg)',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: 'var(--shadow-soft)'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Header */}
        <div style={{
          padding: '1.2rem 1.8rem',
          borderBottom: '1px solid var(--mocha-border)',
          display: 'flex',
          alignItems: 'center',
          gap: '1rem'
        }}>
          <Search size={22} color="var(--berry-bliss)" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search episodes, guests, topics (e.g. 'Mona Kattan', 'Failure', 'Sisterhood')..."
            autoFocus
            style={{
              flex: 1,
              background: 'transparent',
              border: 'none',
              color: 'var(--mocha-dark)',
              fontSize: '1.2rem',
              fontWeight: 600
            }}
          />
          <button onClick={onClose} className="icon-btn" aria-label="Close search">
            <X size={20} />
          </button>
        </div>

        {/* Search Results Area */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '1.8rem' }}>
          {!cleanQuery && (
            <div style={{ marginBottom: '1.5rem', fontSize: '0.85rem', color: 'var(--mocha-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 700 }}>
              POPULAR & TRENDING SEARCHES
            </div>
          )}

          {/* Episodes Section */}
          {matchingEpisodes.length > 0 && (
            <div style={{ marginBottom: '2rem' }}>
              <h4 style={{ fontSize: '0.85rem', color: 'var(--berry-bliss)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 800 }}>
                <Play size={14} /> EPISODES ({matchingEpisodes.length})
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                {matchingEpisodes.map(ep => (
                  <Link
                    key={ep.id}
                    to={`/episodes/${ep.id}`}
                    onClick={onClose}
                    className="glass-panel"
                    style={{
                      padding: '0.8rem 1.2rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '1.2rem',
                      borderRadius: 'var(--radius-sm)'
                    }}
                  >
                    <img src={ep.image} alt={ep.title} style={{ width: '60px', height: '40px', objectFit: 'cover', borderRadius: '4px' }} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--mocha-dark)' }}>{ep.title}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--mocha-muted)' }}>{ep.guestName} • {ep.seriesName} • {ep.duration}</div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Guests Section */}
          {matchingGuests.length > 0 && (
            <div style={{ marginBottom: '2rem' }}>
              <h4 style={{ fontSize: '0.85rem', color: 'var(--berry-bliss)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 800 }}>
                <User size={14} /> GUESTS ({matchingGuests.length})
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                {matchingGuests.map(guest => (
                  <Link
                    key={guest.id}
                    to={`/guests/${guest.id}`}
                    onClick={onClose}
                    className="glass-panel"
                    style={{
                      padding: '0.8rem 1.2rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '1.2rem',
                      borderRadius: 'var(--radius-sm)'
                    }}
                  >
                    <img src={guest.image} alt={guest.name} style={{ width: '45px', height: '45px', objectFit: 'cover', borderRadius: '50%' }} />
                    <div>
                      <div style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--mocha-dark)' }}>{guest.name}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--mocha-muted)' }}>{guest.title}</div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Stories Section */}
          {matchingStories.length > 0 && (
            <div>
              <h4 style={{ fontSize: '0.85rem', color: 'var(--berry-bliss)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 800 }}>
                <BookOpen size={14} /> COMMUNITY STORIES ({matchingStories.length})
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                {matchingStories.map(story => (
                  <Link
                    key={story.id}
                    to="/community"
                    onClick={onClose}
                    className="glass-panel"
                    style={{
                      padding: '0.8rem 1.2rem',
                      borderRadius: 'var(--radius-sm)'
                    }}
                  >
                    <div style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--mocha-dark)' }}>{story.title}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--mocha-muted)' }}>By {story.author} ({story.country})</div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
