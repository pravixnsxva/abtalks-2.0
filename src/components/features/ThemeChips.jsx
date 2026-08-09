import React, { useState } from 'react';
import { EPISODES } from '../../data/episodes';
import { EpisodeCard } from './EpisodeCard';

export const ThemeChips = ({ onWatch }) => {
  const categories = [
    "ALL",
    "MINDSET",
    "RELATIONSHIPS",
    "SUCCESS",
    "FAILURE",
    "MOTIVATION",
    "BUSINESS",
    "LIFE",
    "IDENTITY",
    "CREATIVITY"
  ];

  const [activeCategory, setActiveCategory] = useState("ALL");

  const filteredEpisodes = activeCategory === "ALL"
    ? EPISODES
    : EPISODES.filter(ep =>
        ep.category.toUpperCase() === activeCategory ||
        ep.keyThemes.some(t => t.toUpperCase().includes(activeCategory))
      );

  return (
    <div>
      {/* Category Chips Scroll Bar */}
      <div style={{
        display: 'flex',
        gap: '0.8rem',
        overflowX: 'auto',
        paddingBottom: '1rem',
        marginBottom: '2.5rem',
        scrollbarWidth: 'none'
      }}>
        {categories.map((cat) => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              style={{
                padding: '0.66rem 1.4rem',
                borderRadius: 'var(--radius-full)',
                background: isActive ? 'var(--berry-bliss)' : 'var(--vanilla-light)',
                color: isActive ? '#fff' : 'var(--mocha-dark)',
                border: isActive ? '1px solid var(--berry-bliss)' : '1px solid var(--mocha-border)',
                fontWeight: 800,
                fontSize: '0.82rem',
                letterSpacing: '0.05em',
                cursor: 'pointer',
                transition: 'all 0.25s ease',
                whiteSpace: 'nowrap',
                boxShadow: isActive ? '0 8px 25px rgba(229,99,153,0.35)' : 'none'
              }}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Recommended Episodes Grid */}
      <div className="grid-3">
        {filteredEpisodes.map(ep => (
          <EpisodeCard key={ep.id} episode={ep} onWatch={onWatch} />
        ))}
      </div>
    </div>
  );
};
