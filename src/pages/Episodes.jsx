import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { EPISODES } from '../data/episodes';
import { EpisodeCard } from '../components/features/EpisodeCard';
import { VideoPlayerModal } from '../components/modals/VideoPlayerModal';
import { SectionHeading } from '../components/common/SectionHeading';

export const Episodes = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSeries, setSelectedSeries] = useState('ALL');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [activeVideo, setActiveVideo] = useState(null);

  const seriesOptions = ["ALL", "#ABtalks", "#ABtalks Together", "#ABtalks Untold Stories", "#ABtalks Specials"];
  const categoryOptions = ["ALL", "Mindset", "Life", "Identity", "Relationships", "Success", "Creativity"];

  const filteredEpisodes = EPISODES.filter(ep => {
    const matchesSearch =
      ep.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ep.guestName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ep.keyThemes.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesSeries = selectedSeries === 'ALL' || ep.seriesName === selectedSeries;
    const matchesCategory = selectedCategory === 'ALL' || ep.category === selectedCategory;

    return matchesSearch && matchesSeries && matchesCategory;
  });

  return (
    <div style={{ paddingTop: '7rem' }}>
      <section className="section">
        <div className="container">
          <SectionHeading
            badge="EPISODE ARCHIVE"
            badgeVariant="berry"
            title="EXPLORE ALL CONVERSATIONS"
            subtitle="Search through the full catalog of unfiltered interviews across mindset, failure, success, and human stories."
          />

          {/* Filter Controls Bar */}
          <div className="glass-panel" style={{ padding: '1.5rem', borderRadius: 'var(--radius-lg)', marginBottom: '3rem', background: 'var(--vanilla-light)' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.2rem', alignItems: 'center' }}>
              {/* Search Box */}
              <div style={{ position: 'relative' }}>
                <Search size={18} color="var(--mocha-muted)" style={{ position: 'absolute', top: '50%', left: '14px', transform: 'translateY(-50%)' }} />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search guest or topic..."
                  style={{
                    width: '100%',
                    padding: '0.75rem 1rem 0.75rem 2.6rem',
                    background: 'var(--vanilla-card)',
                    border: '1px solid var(--mocha-border)',
                    borderRadius: 'var(--radius-full)',
                    color: 'var(--mocha-dark)',
                    fontSize: '0.9rem'
                  }}
                />
              </div>

              {/* Series Filter Select */}
              <div>
                <select
                  value={selectedSeries}
                  onChange={(e) => setSelectedSeries(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.75rem 1rem',
                    background: 'var(--vanilla-card)',
                    border: '1px solid var(--mocha-border)',
                    borderRadius: 'var(--radius-full)',
                    color: 'var(--mocha-dark)',
                    fontSize: '0.9rem'
                  }}
                >
                  {seriesOptions.map(opt => (
                    <option key={opt} value={opt} style={{ background: '#ECE2D0', color: '#322726' }}>
                      Series: {opt}
                    </option>
                  ))}
                </select>
              </div>

              {/* Category Filter Select */}
              <div>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.75rem 1rem',
                    background: 'var(--vanilla-card)',
                    border: '1px solid var(--mocha-border)',
                    borderRadius: 'var(--radius-full)',
                    color: 'var(--mocha-dark)',
                    fontSize: '0.9rem'
                  }}
                >
                  {categoryOptions.map(cat => (
                    <option key={cat} value={cat} style={{ background: '#ECE2D0', color: '#322726' }}>
                      Category: {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Episodes Grid */}
          {filteredEpisodes.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '5rem 0', color: 'var(--mocha-muted)' }}>
              No episodes match your search filters. Try adjusting your search query.
            </div>
          ) : (
            <div className="grid-3">
              {filteredEpisodes.map(ep => (
                <EpisodeCard key={ep.id} episode={ep} onWatch={(ep) => setActiveVideo(ep)} />
              ))}
            </div>
          )}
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
