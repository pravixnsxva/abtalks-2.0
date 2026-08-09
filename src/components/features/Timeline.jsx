import React, { useState } from 'react';
import { TIMELINE_EVENTS } from '../../data/timeline';

export const Timeline = () => {
  const [activeYear, setActiveYear] = useState('2018');

  return (
    <div style={{ padding: '2rem 0' }}>
      {/* Year Selector Tabs */}
      <div style={{
        display: 'flex',
        gap: '1rem',
        overflowX: 'auto',
        paddingBottom: '1.5rem',
        marginBottom: '2.5rem',
        borderBottom: '1px solid var(--mocha-border)'
      }}>
        {TIMELINE_EVENTS.map(item => (
          <button
            key={item.year}
            onClick={() => setActiveYear(item.year)}
            style={{
              padding: '0.8rem 1.6rem',
              borderRadius: 'var(--radius-full)',
              background: activeYear === item.year ? 'var(--berry-bliss)' : 'var(--vanilla-light)',
              color: activeYear === item.year ? '#fff' : 'var(--mocha-dark)',
              border: activeYear === item.year ? '1px solid var(--berry-bliss)' : '1px solid var(--mocha-border)',
              fontWeight: 800,
              fontSize: '1rem',
              cursor: 'pointer',
              transition: 'all 0.25s ease',
              whiteSpace: 'nowrap',
              boxShadow: activeYear === item.year ? '0 8px 25px rgba(229,99,153,0.35)' : 'none'
            }}
          >
            {item.year}
          </button>
        ))}
      </div>

      {/* Selected Timeline Card */}
      {TIMELINE_EVENTS.map(item => {
        if (item.year !== activeYear) return null;
        return (
          <div
            key={item.year}
            className="glass-panel-glow"
            style={{
              padding: '3rem',
              borderRadius: 'var(--radius-lg)',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '2.5rem',
              alignItems: 'center',
              background: 'var(--vanilla-card)'
            }}
          >
            <div>
              <span className="badge badge-waffle" style={{ marginBottom: '1rem' }}>MILESTONE {item.year}</span>
              <h3 style={{ fontSize: '2.2rem', fontWeight: 900, color: 'var(--mocha-dark)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                {item.title}
              </h3>
              <h4 style={{ fontSize: '1.2rem', color: 'var(--berry-bliss)', fontWeight: 800, marginBottom: '1.2rem' }}>
                "{item.headline}"
              </h4>
              <p style={{ fontSize: '1.05rem', color: 'var(--mocha-text)', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                {item.description}
              </p>
              <div style={{
                display: 'inline-block',
                padding: '0.6rem 1.2rem',
                background: 'var(--berry-subtle)',
                border: '1px solid rgba(229,99,153,0.3)',
                borderRadius: '8px',
                color: 'var(--berry-bliss)',
                fontWeight: 800,
                fontSize: '0.9rem'
              }}>
                🏆 Key Achievement: {item.highlight}
              </div>
            </div>

            <div style={{
              background: 'var(--vanilla-light)',
              padding: '2.5rem',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--mocha-border)',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '4.5rem', fontWeight: 900, color: 'var(--waffle-dream)', opacity: 0.4, lineHeight: 1 }}>
                {item.year}
              </div>
              <div style={{ marginTop: '-2rem', fontSize: '1.3rem', fontWeight: 800, color: 'var(--mocha-dark)' }}>
                THE EVOLUTION OF ABTALKS
              </div>
              <p style={{ fontSize: '0.88rem', color: 'var(--mocha-muted)', marginTop: '0.8rem' }}>
                Stay tuned as we continue redefining unfiltered storytelling globally.
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};
