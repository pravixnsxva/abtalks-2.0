import React from 'react';
import { Link } from 'react-router-dom';
import { X, Bookmark, Play, Trash2 } from 'lucide-react';
import { useSaved } from '../../context/SavedContext';
import { EPISODES } from '../../data/episodes';

export const WatchLaterDrawer = () => {
  const { savedEpisodeIds, isSavedDrawerOpen, setIsSavedDrawerOpen, toggleSaveEpisode } = useSaved();

  if (!isSavedDrawerOpen) return null;

  const savedEpisodes = EPISODES.filter(ep => savedEpisodeIds.includes(ep.id));

  return (
    <>
      <div className="drawer-overlay" onClick={() => setIsSavedDrawerOpen(false)} />
      <div className="drawer-content" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div style={{
          padding: '1.5rem',
          borderBottom: '1px solid var(--mocha-border)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontWeight: 800, fontSize: '1.1rem', color: 'var(--mocha-dark)' }}>
            <Bookmark size={20} color="var(--berry-bliss)" />
            SAVED CONVERSATIONS ({savedEpisodes.length})
          </div>
          <button onClick={() => setIsSavedDrawerOpen(false)} className="icon-btn" aria-label="Close drawer">
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem' }}>
          {savedEpisodes.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '4rem 1rem', color: 'var(--mocha-muted)' }}>
              <Bookmark size={48} style={{ margin: '0 auto 1rem auto', opacity: 0.4 }} />
              <div style={{ fontWeight: 800, fontSize: '1.1rem', color: 'var(--mocha-dark)', marginBottom: '0.5rem' }}>No saved episodes yet</div>
              <p style={{ fontSize: '0.9rem' }}>Bookmark episodes while browsing to watch them later.</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
              {savedEpisodes.map(ep => (
                <div
                  key={ep.id}
                  style={{
                    display: 'flex',
                    gap: '1rem',
                    padding: '1rem',
                    background: 'var(--vanilla-card)',
                    border: '1px solid var(--mocha-border)',
                    borderRadius: 'var(--radius-md)'
                  }}
                >
                  <img src={ep.image} alt={ep.title} style={{ width: '80px', height: '55px', objectFit: 'cover', borderRadius: '6px' }} />
                  <div style={{ flex: 1 }}>
                    <Link
                      to={`/episodes/${ep.id}`}
                      onClick={() => setIsSavedDrawerOpen(false)}
                      style={{ fontWeight: 800, fontSize: '0.9rem', color: 'var(--mocha-dark)', display: 'block', marginBottom: '0.3rem' }}
                    >
                      {ep.title}
                    </Link>
                    <div style={{ fontSize: '0.8rem', color: 'var(--mocha-muted)', marginBottom: '0.5rem' }}>
                      {ep.guestName} • {ep.duration}
                    </div>
                    <div style={{ display: 'flex', gap: '0.8rem', alignItems: 'center' }}>
                      <Link
                        to={`/episodes/${ep.id}`}
                        onClick={() => setIsSavedDrawerOpen(false)}
                        style={{ fontSize: '0.78rem', color: 'var(--berry-bliss)', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.3rem' }}
                      >
                        <Play size={12} /> WATCH NOW
                      </Link>
                      <button
                        onClick={() => toggleSaveEpisode(ep.id)}
                        style={{ background: 'transparent', border: 'none', color: 'var(--mocha-muted)', cursor: 'pointer', marginLeft: 'auto' }}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
};
