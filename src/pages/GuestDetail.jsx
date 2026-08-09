import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Instagram, Twitter, Video } from 'lucide-react';
import { GUESTS } from '../data/guests';
import { EPISODES } from '../data/episodes';
import { EpisodeCard } from '../components/features/EpisodeCard';
import { GuestCard } from '../components/features/GuestCard';
import { VideoPlayerModal } from '../components/modals/VideoPlayerModal';

export const GuestDetail = () => {
  const { id } = useParams();
  const [activeVideo, setActiveVideo] = useState(null);

  const guest = GUESTS.find(g => g.id === id) || GUESTS[0];

  const guestEpisodes = EPISODES.filter(ep =>
    guest.episodeIds ? guest.episodeIds.includes(ep.id) : ep.guestName === guest.name
  );

  const relatedGuests = GUESTS.filter(g => g.id !== guest.id).slice(0, 3);

  return (
    <div style={{ paddingTop: '7rem' }}>
      <section className="section">
        <div className="container">
          <Link to="/guests" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--berry-bliss)', fontWeight: 800, fontSize: '0.85rem', marginBottom: '2rem', textTransform: 'uppercase' }}>
            <ArrowLeft size={16} /> BACK TO GUESTS
          </Link>

          {/* Guest Spotlight Hero Grid */}
          <div className="glass-panel-glow" style={{ padding: '3.5rem 3rem', borderRadius: 'var(--radius-lg)', marginBottom: '4rem', background: 'var(--vanilla-card)' }}>
            <div className="split-screen" style={{ display: 'grid', gridTemplateColumns: '320px 1fr', gap: '3rem', alignItems: 'center' }}>
              <img
                src={guest.image}
                alt={guest.name}
                style={{ width: '100%', height: '380px', objectFit: 'cover', borderRadius: 'var(--radius-md)', border: '3px solid var(--berry-bliss)' }}
              />

              <div>
                <span className="badge badge-waffle" style={{ marginBottom: '0.8rem' }}>{guest.profession}</span>
                <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 900, color: 'var(--mocha-dark)', marginBottom: '0.5rem' }}>
                  {guest.name}
                </h1>
                <div style={{ fontSize: '1.2rem', color: 'var(--berry-bliss)', fontWeight: 800, marginBottom: '1.5rem' }}>
                  {guest.title}
                </div>
                <p style={{ fontSize: '1.1rem', color: 'var(--mocha-text)', lineHeight: 1.7, marginBottom: '1.8rem' }}>
                  {guest.bio}
                </p>

                <blockquote style={{ fontSize: '1.25rem', fontFamily: 'var(--font-serif)', color: 'var(--mocha-dark)', fontStyle: 'italic', paddingLeft: '1.2rem', borderLeft: '3px solid var(--berry-bliss)', marginBottom: '2rem' }}>
                  "{guest.quote}"
                </blockquote>

                {/* Social Handles */}
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.85rem', color: 'var(--mocha-muted)', textTransform: 'uppercase', fontWeight: 700 }}>Connect:</span>
                  <a href={`https://instagram.com`} target="_blank" rel="noreferrer" className="icon-btn"><Instagram size={18} /></a>
                  <a href={`https://twitter.com`} target="_blank" rel="noreferrer" className="icon-btn"><Twitter size={18} /></a>
                </div>
              </div>
            </div>
          </div>

          {/* Guest Episodes */}
          <div style={{ marginBottom: '4rem' }}>
            <h3 style={{ fontSize: '1.8rem', fontWeight: 900, textTransform: 'uppercase', marginBottom: '2rem', color: 'var(--mocha-dark)', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <Video color="var(--berry-bliss)" /> EPISODES FEATURING {guest.name.toUpperCase()} ({guestEpisodes.length > 0 ? guestEpisodes.length : EPISODES.length})
            </h3>
            <div className="grid-3">
              {(guestEpisodes.length > 0 ? guestEpisodes : EPISODES.slice(0, 2)).map(ep => (
                <EpisodeCard key={ep.id} episode={ep} onWatch={(ep) => setActiveVideo(ep)} />
              ))}
            </div>
          </div>

          {/* Related Guests */}
          <div>
            <h3 style={{ fontSize: '1.8rem', fontWeight: 900, textTransform: 'uppercase', marginBottom: '2rem', color: 'var(--mocha-dark)' }}>
              DISCOVER OTHER GUESTS
            </h3>
            <div className="grid-3">
              {relatedGuests.map(g => (
                <GuestCard key={g.id} guest={g} />
              ))}
            </div>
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
