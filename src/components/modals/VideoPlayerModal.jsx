import React from 'react';
import { X, Share2, Bookmark } from 'lucide-react';
import { useSaved } from '../../context/SavedContext';

export const VideoPlayerModal = ({ episode, isOpen, onClose }) => {
  const { toggleSaveEpisode, isSaved } = useSaved();

  if (!isOpen || !episode) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="glass-panel"
        style={{
          width: '100%',
          maxWidth: '1000px',
          background: '#09090a',
          border: '1px solid var(--border-medium)',
          borderRadius: 'var(--radius-lg)',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0 30px 80px rgba(0,0,0,0.95)'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Video Player Header */}
        <div style={{
          padding: '1.2rem 1.8rem',
          borderBottom: '1px solid var(--border-subtle)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div>
            <span className="badge" style={{ marginBottom: '0.3rem' }}>{episode.seriesName}</span>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#fff' }}>{episode.title}</h3>
          </div>
          <button onClick={onClose} className="icon-btn" aria-label="Close modal">
            <X size={20} />
          </button>
        </div>

        {/* Video Player Screen */}
        <div style={{ position: 'relative', width: '100%', paddingTop: '56.25%', background: '#000' }}>
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${episode.youtubeId}?autoplay=1&rel=0`}
            title={episode.title}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              border: 'none'
            }}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        {/* Video Player Footer & Controls */}
        <div style={{ padding: '1.5rem 1.8rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              Guest: <strong style={{ color: '#fff' }}>{episode.guestName}</strong> • Released {episode.date} • {episode.duration}
            </div>
          </div>
          <div style={{ display: 'flex', gap: '0.8rem' }}>
            <button
              onClick={() => toggleSaveEpisode(episode.id)}
              className="icon-btn"
              style={{
                width: 'auto',
                padding: '0.5rem 1rem',
                borderRadius: 'var(--radius-full)',
                fontSize: '0.85rem',
                fontWeight: 700,
                color: isSaved(episode.id) ? 'var(--accent-red)' : '#fff',
                borderColor: isSaved(episode.id) ? 'var(--accent-red)' : 'var(--border-subtle)'
              }}
            >
              <Bookmark size={16} />
              {isSaved(episode.id) ? 'SAVED' : 'SAVE FOR LATER'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
