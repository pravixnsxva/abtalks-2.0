import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Video } from 'lucide-react';

export const GuestCard = ({ guest }) => {
  return (
    <div className="glass-panel" style={{
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      borderRadius: 'var(--radius-md)',
      position: 'relative',
      background: 'var(--vanilla-light)',
      borderColor: 'var(--mocha-border)'
    }}>
      {/* Guest Portrait */}
      <div style={{ position: 'relative', paddingTop: '110%', overflow: 'hidden' }}>
        <img
          src={guest.image}
          alt={guest.name}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.5s ease'
          }}
        />
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to top, var(--vanilla-light) 10%, transparent 60%)'
        }} />
        <div style={{ position: 'absolute', top: '12px', left: '12px' }}>
          <span className="badge badge-waffle">{guest.profession}</span>
        </div>
      </div>

      {/* Guest Details */}
      <div style={{ padding: '1.5rem', marginTop: '-2rem', position: 'relative', zIndex: 2 }}>
        <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--mocha-dark)', marginBottom: '0.2rem' }}>
          {guest.name}
        </h3>
        <div style={{ fontSize: '0.85rem', color: 'var(--berry-bliss)', fontWeight: 800, marginBottom: '0.8rem' }}>
          {guest.title}
        </div>
        <p style={{ fontSize: '0.88rem', color: 'var(--mocha-text)', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', marginBottom: '1.2rem' }}>
          "{guest.quote}"
        </p>

        <div style={{ borderTop: '1px solid var(--mocha-border)', paddingTop: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--mocha-muted)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <Video size={14} color="var(--rich-mocha)" /> {guest.episodesCount} {guest.episodesCount === 1 ? 'Episode' : 'Episodes'}
          </span>
          <Link
            to={`/guests/${guest.id}`}
            style={{ fontSize: '0.82rem', color: 'var(--mocha-dark)', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.3rem', textTransform: 'uppercase' }}
          >
            VIEW PROFILE <ArrowRight size={14} color="var(--berry-bliss)" />
          </Link>
        </div>
      </div>
    </div>
  );
};
