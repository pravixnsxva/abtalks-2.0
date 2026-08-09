import React from 'react';
import { Link } from 'react-router-dom';
import { Play, Bookmark, Clock, Eye } from 'lucide-react';
import { useSaved } from '../../context/SavedContext';

export const EpisodeCard = ({ episode, onWatch }) => {
  const { toggleSaveEpisode, isSaved } = useSaved();
  const saved = isSaved(episode.id);

  return (
    <div className="glass-panel" style={{
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      borderRadius: 'var(--radius-md)',
      background: 'var(--vanilla-light)',
      borderColor: 'var(--mocha-border)'
    }}>
      {/* Thumbnail Area */}
      <div style={{ position: 'relative', overflow: 'hidden', paddingTop: '58%' }}>
        <img
          src={episode.image}
          alt={episode.title}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.5s ease'
          }}
          className="episode-thumb"
        />
        {/* Category Overlay */}
        <div style={{ position: 'absolute', top: '12px', left: '12px', zIndex: 2 }}>
          <span className="badge">{episode.seriesName}</span>
        </div>

        {/* Save Button */}
        <button
          onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleSaveEpisode(episode.id); }}
          className="icon-btn"
          style={{
            position: 'absolute',
            top: '12px',
            right: '12px',
            zIndex: 2,
            background: saved ? 'var(--berry-bliss)' : 'rgba(255,255,255,0.85)',
            borderColor: saved ? 'var(--berry-bliss)' : 'var(--mocha-border)',
            color: saved ? '#fff' : 'var(--mocha-dark)'
          }}
          title={saved ? 'Remove from watch later' : 'Save for watch later'}
        >
          <Bookmark size={16} fill={saved ? '#fff' : 'none'} />
        </button>

        {/* Duration badge */}
        <div style={{
          position: 'absolute',
          bottom: '12px',
          right: '12px',
          zIndex: 2,
          background: 'rgba(50, 39, 38, 0.85)',
          padding: '0.2rem 0.6rem',
          borderRadius: '4px',
          fontSize: '0.75rem',
          fontWeight: 700,
          color: '#ECE2D0',
          display: 'flex',
          alignItems: 'center',
          gap: '0.3rem'
        }}>
          <Clock size={12} /> {episode.duration}
        </div>

        {/* Play Overlay Icon */}
        <div
          onClick={() => onWatch ? onWatch(episode) : null}
          style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(50, 39, 38, 0.35)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: 0,
            transition: 'opacity 0.3s ease',
            cursor: 'pointer'
          }}
          className="play-hover-overlay"
        >
          <div style={{
            width: '56px',
            height: '56px',
            borderRadius: '50%',
            background: 'var(--berry-bliss)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 30px rgba(229, 99, 153, 0.7)'
          }}>
            <Play size={24} fill="#fff" color="#fff" style={{ marginLeft: '4px' }} />
          </div>
        </div>
      </div>

      {/* Card Content */}
      <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--berry-bliss)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.4rem' }}>
            {episode.guestName}
          </div>
          <Link to={`/episodes/${episode.id}`} style={{ display: 'block', textDecoration: 'none' }}>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--mocha-dark)', lineHeight: 1.3, marginBottom: '0.8rem' }}>
              {episode.title}
            </h3>
          </Link>
          <p style={{ fontSize: '0.9rem', color: 'var(--mocha-text)', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', marginBottom: '1.2rem' }}>
            {episode.description}
          </p>
        </div>

        {/* Footer info */}
        <div style={{ borderTop: '1px solid var(--mocha-border)', paddingTop: '0.8rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.78rem', color: 'var(--mocha-muted)' }}>
          <span>{episode.date}</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}><Eye size={12} /> {episode.views} Views</span>
        </div>
      </div>
    </div>
  );
};
