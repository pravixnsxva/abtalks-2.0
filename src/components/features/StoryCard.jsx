import React from 'react';
import { Heart, MapPin, Quote } from 'lucide-react';

export const StoryCard = ({ story, onRead }) => {
  return (
    <div className="glass-panel" style={{
      padding: '2rem',
      borderRadius: 'var(--radius-md)',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      position: 'relative',
      background: 'var(--vanilla-light)',
      borderColor: 'var(--mocha-border)'
    }}>
      <Quote size={40} color="rgba(229,99,153,0.15)" style={{ position: 'absolute', top: '1.5rem', right: '1.5rem' }} />

      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1.2rem' }}>
          <img src={story.avatar} alt={story.author} style={{ width: '44px', height: '44px', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--berry-bliss)' }} />
          <div>
            <div style={{ fontWeight: 800, color: 'var(--mocha-dark)', fontSize: '1rem' }}>{story.author}</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--mocha-muted)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
              <MapPin size={12} color="var(--berry-bliss)" /> {story.country}
            </div>
          </div>
        </div>

        <span className="badge badge-mint" style={{ marginBottom: '1rem' }}>{story.category}</span>

        <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--mocha-dark)', marginBottom: '0.8rem', lineHeight: 1.3 }}>
          {story.title}
        </h3>
        <p style={{ fontSize: '0.92rem', color: 'var(--mocha-text)', lineHeight: 1.6, marginBottom: '1.5rem' }}>
          "{story.excerpt}"
        </p>
      </div>

      <div style={{ borderTop: '1px solid var(--mocha-border)', paddingTop: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: '0.8rem', color: 'var(--berry-bliss)', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <Heart size={14} fill="var(--berry-bliss)" /> {story.likes} Inspires
        </span>
        <button
          onClick={() => onRead ? onRead(story) : null}
          style={{
            background: 'transparent',
            border: 'none',
            color: 'var(--mocha-dark)',
            fontWeight: 800,
            fontSize: '0.82rem',
            cursor: 'pointer',
            textTransform: 'uppercase',
            letterSpacing: '0.04em'
          }}
        >
          READ FULL STORY →
        </button>
      </div>
    </div>
  );
};
