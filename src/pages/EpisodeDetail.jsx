import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Bookmark, Share2, ArrowLeft, Sparkles, User } from 'lucide-react';
import { EPISODES } from '../data/episodes';
import { GUESTS } from '../data/guests';
import { useSaved } from '../context/SavedContext';
import { Button } from '../components/common/Button';
import { EpisodeCard } from '../components/features/EpisodeCard';
import { VideoPlayerModal } from '../components/modals/VideoPlayerModal';

export const EpisodeDetail = () => {
  const { id } = useParams();
  const { toggleSaveEpisode, isSaved } = useSaved();
  const [isPlayingModal, setIsPlayingModal] = useState(false);

  const episode = EPISODES.find(e => e.id === id) || EPISODES[0];
  const guest = GUESTS.find(g => g.name === episode.guestName) || GUESTS[0];

  const relatedEpisodes = EPISODES.filter(e => e.id !== episode.id).slice(0, 3);
  const saved = isSaved(episode.id);

  return (
    <div style={{ paddingTop: '7rem' }}>
      <section className="section" style={{ paddingBottom: '3rem' }}>
        <div className="container">
          <Link to="/episodes" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--berry-bliss)', fontWeight: 800, fontSize: '0.85rem', marginBottom: '1.5rem', textTransform: 'uppercase' }}>
            <ArrowLeft size={16} /> BACK TO EPISODES
          </Link>

          {/* Embedded Hero Video Player Screen */}
          <div className="glass-panel-glow" style={{ position: 'relative', width: '100%', paddingTop: '50%', borderRadius: 'var(--radius-lg)', overflow: 'hidden', marginBottom: '2.5rem', boxShadow: 'var(--shadow-soft)' }}>
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${episode.youtubeId}?rel=0`}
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

          {/* Episode Info Bar */}
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: '2rem', marginBottom: '3rem' }}>
            <div style={{ flex: 1, minWidth: '300px' }}>
              <span className="badge badge-mint" style={{ marginBottom: '0.8rem' }}>{episode.seriesName} • {episode.category}</span>
              <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.2rem)', fontWeight: 900, color: 'var(--mocha-dark)', marginBottom: '1rem', lineHeight: 1.1 }}>
                {episode.title}
              </h1>
              <div style={{ fontSize: '1.1rem', color: 'var(--berry-bliss)', fontWeight: 800, marginBottom: '1.5rem' }}>
                Featuring {episode.guestName} ({episode.guestRole})
              </div>
              <p style={{ fontSize: '1.1rem', color: 'var(--mocha-text)', lineHeight: 1.7, maxWidth: '800px' }}>
                {episode.description}
              </p>
            </div>

            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Button
                onClick={() => toggleSaveEpisode(episode.id)}
                variant={saved ? "primary" : "outline"}
                size="md"
                icon={Bookmark}
              >
                {saved ? 'SAVED TO WATCH LATER' : 'SAVE EPISODE'}
              </Button>
              <Button
                onClick={() => alert("Episode link copied to clipboard!")}
                variant="glass"
                size="md"
                icon={Share2}
              >
                SHARE
              </Button>
            </div>
          </div>

          {/* WHAT YOU'LL DISCOVER (3-5 Key Themes) */}
          <div className="glass-panel" style={{ padding: '3rem', borderRadius: 'var(--radius-lg)', marginBottom: '4rem', background: 'var(--vanilla-card)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.5rem' }}>
              <Sparkles size={22} color="var(--berry-bliss)" />
              <h3 style={{ fontSize: '1.4rem', fontWeight: 900, textTransform: 'uppercase', color: 'var(--mocha-dark)' }}>
                WHAT YOU'LL DISCOVER IN THIS CONVERSATION
              </h3>
            </div>

            <div className="grid-3" style={{ gap: '1.5rem' }}>
              {episode.keyThemes.map((theme, i) => (
                <div key={i} className="glass-panel" style={{ padding: '1.2rem', borderRadius: 'var(--radius-md)', borderLeft: '4px solid var(--berry-bliss)', background: 'var(--vanilla-light)' }}>
                  <div style={{ fontWeight: 800, color: 'var(--mocha-dark)', fontSize: '1.1rem', marginBottom: '0.4rem' }}>{theme}</div>
                  <p style={{ fontSize: '0.88rem', color: 'var(--mocha-text)' }}>
                    Deep exploration of {theme.toLowerCase()} in relation to personal growth and unfiltered life choices.
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* GUEST PROFILE MINI SPOTLIGHT */}
          <div className="glass-panel-glow" style={{ padding: '2.5rem', borderRadius: 'var(--radius-lg)', marginBottom: '4rem', display: 'flex', flexWrap: 'wrap', gap: '2rem', alignItems: 'center', background: 'var(--vanilla-card)' }}>
            <img src={guest.image} alt={guest.name} style={{ width: '120px', height: '120px', borderRadius: '50%', objectFit: 'cover', border: '3px solid var(--berry-bliss)' }} />
            <div style={{ flex: 1, minWidth: '250px' }}>
              <span className="badge badge-waffle" style={{ marginBottom: '0.5rem' }}>MORE FROM THIS GUEST</span>
              <h3 style={{ fontSize: '1.8rem', fontWeight: 900, color: 'var(--mocha-dark)', marginBottom: '0.4rem' }}>{guest.name}</h3>
              <p style={{ fontSize: '0.95rem', color: 'var(--mocha-text)', marginBottom: '1rem' }}>{guest.bio}</p>
              <Button to={`/guests/${guest.id}`} variant="outline" size="sm" icon={User}>
                VIEW FULL GUEST PROFILE
              </Button>
            </div>
          </div>

          {/* RELATED EPISODES */}
          <div>
            <h3 style={{ fontSize: '1.8rem', fontWeight: 900, textTransform: 'uppercase', marginBottom: '2rem', color: 'var(--mocha-dark)' }}>
              RECOMMENDED CONVERSATIONS
            </h3>
            <div className="grid-3">
              {relatedEpisodes.map(ep => (
                <EpisodeCard key={ep.id} episode={ep} onWatch={() => setIsPlayingModal(true)} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
