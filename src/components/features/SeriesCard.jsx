import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '../common/Button';

export const SeriesCard = ({ series }) => {
  return (
    <div className="glass-panel-glow" style={{
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
      borderRadius: 'var(--radius-lg)',
      background: 'var(--vanilla-card)',
      borderColor: 'var(--mocha-border-strong)'
    }}>
      {/* Banner */}
      <div style={{ position: 'relative', paddingTop: '50%', overflow: 'hidden' }}>
        <img
          src={series.image}
          alt={series.title}
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, var(--vanilla-card), transparent)' }} />
        <div style={{ position: 'absolute', top: '16px', left: '16px' }}>
          <span className="badge badge-berry">{series.subtitle}</span>
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: '2rem', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div>
          <h3 style={{ fontSize: '1.8rem', fontWeight: 900, textTransform: 'uppercase', marginBottom: '0.4rem', color: 'var(--mocha-dark)' }}>
            {series.title}
          </h3>
          <div style={{ fontSize: '0.95rem', color: 'var(--berry-bliss)', fontWeight: 800, fontStyle: 'italic', marginBottom: '1rem' }}>
            "{series.tagline}"
          </div>
          <p style={{ fontSize: '0.95rem', color: 'var(--mocha-text)', marginBottom: '1.5rem', lineHeight: 1.65 }}>
            {series.description}
          </p>

          {/* Feature Bullets */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginBottom: '2rem' }}>
            {series.features.map((feat, idx) => (
              <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.88rem', color: 'var(--mocha-dark)', fontWeight: 600 }}>
                <CheckCircle2 size={16} color="var(--berry-bliss)" />
                <span>{feat}</span>
              </div>
            ))}
          </div>
        </div>

        <Button to={`/series/${series.slug}`} variant="primary" icon={ArrowRight}>
          EXPLORE {series.title}
        </Button>
      </div>
    </div>
  );
};
