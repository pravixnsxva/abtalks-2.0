import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Play, ArrowLeft } from 'lucide-react';
import { SERIES_LIST } from '../data/series';
import { EPISODES } from '../data/episodes';
import { EpisodeCard } from '../components/features/EpisodeCard';
import { Button } from '../components/common/Button';
import { VideoPlayerModal } from '../components/modals/VideoPlayerModal';

export const SeriesDetail = () => {
  const { slug } = useParams();
  const [activeVideo, setActiveVideo] = useState(null);

  const series = SERIES_LIST.find(s => s.slug === slug || s.id === slug) || SERIES_LIST[0];

  const seriesEpisodes = EPISODES.filter(ep =>
    ep.seriesId === series.id || ep.seriesName.toLowerCase().includes(series.title.toLowerCase())
  );

  return (
    <div style={{ paddingTop: '7rem' }}>
      {/* Series Header Banner */}
      <section className="section" style={{ borderBottom: '1px solid var(--border-subtle)', position: 'relative' }}>
        <div className="container">
          <Link to="/series" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-red)', fontWeight: 800, fontSize: '0.85rem', marginBottom: '1.5rem', textTransform: 'uppercase' }}>
            <ArrowLeft size={16} /> BACK TO ALL SERIES
          </Link>

          <span className="badge badge-gold" style={{ marginBottom: '1rem', display: 'block' }}>{series.subtitle}</span>
          <h1 style={{ fontSize: 'clamp(2.8rem, 6vw, 5rem)', fontWeight: 900, textTransform: 'uppercase', marginBottom: '1rem', color: '#fff' }}>
            {series.title}
          </h1>
          <p style={{ fontSize: '1.25rem', color: 'var(--accent-red)', fontWeight: 700, fontStyle: 'italic', marginBottom: '1.5rem' }}>
            "{series.tagline}"
          </p>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', maxWidth: '750px', lineHeight: 1.7 }}>
            {series.description}
          </p>
        </div>
      </section>

      {/* Series Episodes List */}
      <section className="section">
        <div className="container">
          <h3 style={{ fontSize: '1.8rem', fontWeight: 900, textTransform: 'uppercase', marginBottom: '2rem', color: '#fff' }}>
            EPISODES IN THIS SERIES ({seriesEpisodes.length > 0 ? seriesEpisodes.length : EPISODES.length})
          </h3>

          <div className="grid-3">
            {(seriesEpisodes.length > 0 ? seriesEpisodes : EPISODES).map(ep => (
              <EpisodeCard key={ep.id} episode={ep} onWatch={(ep) => setActiveVideo(ep)} />
            ))}
          </div>
        </div>
      </section>

      {activeVideo && (
        <VideoPlayerModal
          episode={activeVideo}
          isOpen={!!activeVideo}
          onClose={() => setActiveVideo(null)}
        />
      )}
    </div>
  );
};
