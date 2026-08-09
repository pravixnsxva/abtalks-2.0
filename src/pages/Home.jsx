import React, { useState } from 'react';
import { Play, ArrowRight, ChevronDown } from 'lucide-react';
import { Button } from '../components/common/Button';
import { SectionHeading } from '../components/common/SectionHeading';
import { SeriesCard } from '../components/features/SeriesCard';
import { ThemeChips } from '../components/features/ThemeChips';
import { Timeline } from '../components/features/Timeline';
import { Newsletter } from '../components/features/Newsletter';
import { EPISODES } from '../data/episodes';
import { SERIES_LIST } from '../data/series';
import { VideoPlayerModal } from '../components/modals/VideoPlayerModal';

export const Home = () => {
  const [activeVideoEpisode, setActiveVideoEpisode] = useState(null);
  const featuredEp = EPISODES[0]; // Mona Kattan episode

  return (
    <div>
      {/* 1. FULL-SCREEN EDGE-TO-EDGE HERO SECTION */}
      <section style={{
        minHeight: '100vh',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '8rem 0 4rem 0',
        overflow: 'hidden',
        background: 'var(--vanilla-velvet)'
      }}>
        {/* Full-Screen Edge-to-Edge Background Photo */}
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url(${featuredEp.image})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center center',
          opacity: 0.85,
          filter: 'none'
        }} />

        {/* Very Subtle Pastel Overlay (Image remains fully visible, text legible) */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, rgba(236, 226, 208, 0.4) 0%, rgba(236, 226, 208, 0.2) 50%, rgba(236, 226, 208, 0.85) 100%)'
        }} />

        {/* Floating Hero Content Centered Directly Over Full Image */}
        <div className="container" style={{ position: 'relative', zIndex: 2, textAlign: 'center', maxWidth: '920px' }}>
          <span className="badge badge-berry" style={{
            marginBottom: '1.5rem',
            padding: '0.55rem 1.4rem',
            fontSize: '0.82rem',
            boxShadow: '0 4px 15px rgba(229, 99, 153, 0.25)',
            background: 'rgba(247, 243, 236, 0.9)'
          }}>
            ANAS BUKHASH PRESENTS
          </span>

          {/* Headline Floating Directly Over Photo */}
          <h1 style={{
            fontSize: 'clamp(3rem, 8vw, 6.2rem)',
            fontWeight: 800,
            textTransform: 'uppercase',
            letterSpacing: '-0.02em',
            lineHeight: 0.95,
            color: 'var(--mocha-dark)',
            marginBottom: '1.4rem',
            textShadow: '0 2px 25px rgba(247, 243, 236, 0.95)'
          }}>
            BEYOND THE PERSON <br />
            <span className="text-gradient-berry" style={{ fontWeight: 900 }}>YOU KNOW.</span>
          </h1>

          {/* Subtitle Floating Directly Over Photo */}
          <p style={{
            fontSize: 'clamp(1.15rem, 2.2vw, 1.4rem)',
            color: 'var(--mocha-dark)',
            maxWidth: '740px',
            margin: '0 auto 2.5rem auto',
            lineHeight: 1.6,
            fontWeight: 600,
            textShadow: '0 2px 20px rgba(247, 243, 236, 0.95)'
          }}>
            Discover the raw stories, struggles, perspectives, and unseen human sides behind the people the world already knows.
          </p>

          {/* CTAs Floating Directly */}
          <div className="hero-buttons" style={{ display: 'flex', gap: '1.2rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button
              onClick={() => setActiveVideoEpisode(featuredEp)}
              variant="primary"
              size="lg"
              icon={Play}
            >
              WATCH LATEST EPISODE
            </Button>
            <Button
              to="/episodes"
              variant="secondary"
              size="lg"
              icon={ArrowRight}
            >
              EXPLORE #ABTALKS
            </Button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div style={{
          position: 'absolute',
          bottom: '22px',
          left: '50%',
          transform: 'translateX(-50%)',
          color: 'var(--mocha-dark)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.4rem',
          fontSize: '0.75rem',
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          fontWeight: 800,
          zIndex: 3
        }}>
          <span>SCROLL TO DISCOVER</span>
          <ChevronDown size={18} color="var(--berry-bliss)" style={{ animation: 'bounce 2s infinite' }} />
        </div>
      </section>

      {/* 2. FEATURED EPISODE SPOTLIGHT */}
      <section className="section" style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--mocha-border)' }}>
        <div className="container">
          <SectionHeading
            badge="FEATURED CONVERSATION"
            badgeVariant="berry"
            title="THE PERSON BEHIND THE SUCCESS"
            subtitle="An unfiltered dive into fame, fragrance, wealth, and inner tranquility with Mona Kattan."
          />

          <div className="glass-panel-glow" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            borderRadius: 'var(--radius-lg)',
            overflow: 'hidden',
            background: 'var(--vanilla-card)'
          }}>
            <div style={{ position: 'relative', minHeight: '380px' }}>
              <img src={featuredEp.image} alt={featuredEp.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, transparent 50%, var(--vanilla-card))' }} />
            </div>

            <div style={{ padding: '3rem 2.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <span className="badge badge-mint" style={{ marginBottom: '1rem' }}>{featuredEp.seriesName} • {featuredEp.category}</span>
                <h3 style={{ fontSize: '2rem', fontWeight: 900, color: 'var(--mocha-dark)', marginBottom: '0.8rem', lineHeight: 1.2 }}>
                  "{featuredEp.title}"
                </h3>
                <div style={{ fontSize: '1rem', color: 'var(--berry-bliss)', fontWeight: 800, marginBottom: '1.2rem' }}>
                  Guest: {featuredEp.guestName} ({featuredEp.guestRole})
                </div>
                <p style={{ fontSize: '1.05rem', color: 'var(--mocha-text)', lineHeight: 1.65, marginBottom: '1.5rem' }}>
                  "{featuredEp.quote}"
                </p>

                {/* Key theme chips */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '2rem' }}>
                  {featuredEp.keyThemes.map((theme, i) => (
                    <span key={i} className="badge badge-waffle">{theme}</span>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1.2rem', flexWrap: 'wrap' }}>
                <Button
                  onClick={() => setActiveVideoEpisode(featuredEp)}
                  variant="primary"
                  size="md"
                  icon={Play}
                >
                  WATCH EPISODE ({featuredEp.duration})
                </Button>
                <Button
                  to={`/guests/mona-kattan`}
                  variant="outline"
                  size="md"
                >
                  VIEW GUEST PROFILE
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ABOUT ABTALKS — EDITORIAL SPLIT SCREEN */}
      <section className="section">
        <div className="container">
          <div className="split-screen" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
            <div>
              <span className="badge badge-waffle" style={{ marginBottom: '1rem' }}>THE ETHOS</span>
              <h2 style={{ fontSize: 'clamp(2.2rem, 4vw, 3.8rem)', fontWeight: 900, textTransform: 'uppercase', lineHeight: 1.05, marginBottom: '1.5rem', color: 'var(--mocha-dark)' }}>
                THE PERSON <br />
                <span className="text-gradient-berry">BEHIND THE PERSON.</span>
              </h2>
              <p style={{ fontSize: '1.15rem', color: 'var(--mocha-text)', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                #ABtalks is an interview series that uncovers the deeper, often unseen sides of influential figures across various industries.
              </p>
              <p style={{ fontSize: '1.15rem', color: 'var(--mocha-text)', lineHeight: 1.7, marginBottom: '2rem' }}>
                Through insightful and unfiltered conversations, Anas Bukhash explores the personal journeys of his guests in a unique way, shedding light on the real human experiences that shape them.
              </p>
              <Button to="/about" variant="outline" size="md">
                READ OUR FULL STORY
              </Button>
            </div>

            <div className="glass-panel" style={{ padding: '3rem', borderRadius: 'var(--radius-lg)', position: 'relative', background: 'var(--vanilla-card)' }}>
              <div style={{ fontSize: '5rem', color: 'var(--berry-bliss)', opacity: 0.25, position: 'absolute', top: '1rem', left: '2rem', fontFamily: 'var(--font-serif)' }}>“</div>
              <blockquote style={{ fontSize: '1.4rem', fontFamily: 'var(--font-serif)', color: 'var(--mocha-dark)', fontStyle: 'italic', lineHeight: 1.6, marginBottom: '1.8rem', position: 'relative', zIndex: 2 }}>
                "We don't interview celebrity personas. We sit down with human beings to talk about struggle, failure, triumph, and what it truly means to be alive."
              </blockquote>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80" alt="Anas Bukhash" style={{ width: '50px', height: '50px', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--berry-bliss)' }} />
                <div>
                  <div style={{ fontWeight: 800, color: 'var(--mocha-dark)' }}>ANAS BUKHASH</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--mocha-muted)' }}>Creator & Host of #ABtalks</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. THE 4 SERIES FORMATS */}
      <section className="section" style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--mocha-border)' }}>
        <div className="container">
          <SectionHeading
            badge="EXPLORE FORMATS"
            badgeVariant="mint"
            title="THE 4 SERIES FORMATS"
            subtitle="Discover raw 1-on-1 interviews, dual-guest exchanges, everyday hero stories, and expert panels."
          />

          <div className="grid-2">
            {SERIES_LIST.map(series => (
              <SeriesCard key={series.id} series={series} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. "WHAT SHOULD YOU WATCH?" RECOMMENDATION ENGINE */}
      <section className="section">
        <div className="container">
          <SectionHeading
            badge="DISCOVERY MATRIX"
            badgeVariant="berry"
            title="WHAT SHOULD YOU WATCH?"
            subtitle="Select a theme that speaks to your current stage of life to explore recommended conversations."
          />
          <ThemeChips onWatch={(ep) => setActiveVideoEpisode(ep)} />
        </div>
      </section>

      {/* 6. "LET'S REWIND" TIMELINE PREVIEW */}
      <section className="section" style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--mocha-border)' }}>
        <div className="container">
          <SectionHeading
            badge="OUR JOURNEY"
            badgeVariant="waffle"
            title="LET'S REWIND"
            subtitle="From a single camera in 2018 to a global media platform. Explore the milestones of #ABtalks."
          />
          <Timeline />
        </div>
      </section>

      {/* 7. UNTOLD STORIES CALLOUT */}
      <section className="section" style={{ background: 'linear-gradient(135deg, var(--vanilla-card), #E6DAC7)' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: '880px' }}>
          <span className="badge badge-berry" style={{ marginBottom: '1.5rem' }}>SERIES 03 — UNTOLD STORIES</span>
          <h2 style={{ fontSize: 'clamp(2.5rem, 6vw, 4.8rem)', fontWeight: 900, textTransform: 'uppercase', color: 'var(--mocha-dark)', marginBottom: '1rem' }}>
            YOUR STORY <span style={{ color: 'var(--berry-bliss)' }}>MATTERS.</span>
          </h2>
          <p style={{ fontSize: '1.25rem', color: 'var(--mocha-text)', marginBottom: '2.5rem', lineHeight: 1.6 }}>
            Submit your 2-minute video. Our next guest on #ABtalks Untold Stories could be you.
          </p>

          <div className="grid-4" style={{ marginBottom: '3rem', textAlign: 'left' }}>
            <div className="glass-panel" style={{ padding: '1.5rem', borderRadius: 'var(--radius-md)' }}>
              <div style={{ fontSize: '1.8rem', fontWeight: 900, color: 'var(--berry-bliss)', marginBottom: '0.4rem' }}>01</div>
              <div style={{ fontWeight: 800, color: 'var(--mocha-dark)', marginBottom: '0.3rem' }}>RECORD</div>
              <p style={{ fontSize: '0.85rem', color: 'var(--mocha-muted)' }}>Capture a raw 2-minute video pitch detailing your journey.</p>
            </div>
            <div className="glass-panel" style={{ padding: '1.5rem', borderRadius: 'var(--radius-md)' }}>
              <div style={{ fontSize: '1.8rem', fontWeight: 900, color: 'var(--berry-bliss)', marginBottom: '0.4rem' }}>02</div>
              <div style={{ fontWeight: 800, color: 'var(--mocha-dark)', marginBottom: '0.3rem' }}>SUBMIT</div>
              <p style={{ fontSize: '0.85rem', color: 'var(--mocha-muted)' }}>Fill out our simple form with your video link or file.</p>
            </div>
            <div className="glass-panel" style={{ padding: '1.5rem', borderRadius: 'var(--radius-md)' }}>
              <div style={{ fontSize: '1.8rem', fontWeight: 900, color: 'var(--berry-bliss)', marginBottom: '0.4rem' }}>03</div>
              <div style={{ fontWeight: 800, color: 'var(--mocha-dark)', marginBottom: '0.3rem' }}>REVIEW</div>
              <p style={{ fontSize: '0.85rem', color: 'var(--mocha-muted)' }}>Anas Bukhash and our production team review every story.</p>
            </div>
            <div className="glass-panel" style={{ padding: '1.5rem', borderRadius: 'var(--radius-md)' }}>
              <div style={{ fontSize: '1.8rem', fontWeight: 900, color: 'var(--berry-bliss)', marginBottom: '0.4rem' }}>04</div>
              <div style={{ fontWeight: 800, color: 'var(--mocha-dark)', marginBottom: '0.3rem' }}>FEATURE</div>
              <p style={{ fontSize: '0.85rem', color: 'var(--mocha-muted)' }}>Travel to Dubai studio for your full #ABtalks episode.</p>
            </div>
          </div>

          <Button to="/untold-stories" variant="primary" size="lg">
            SUBMIT YOUR STORY NOW
          </Button>
        </div>
      </section>

      {/* 8. NEWSLETTER SECTION */}
      <section className="section" style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--mocha-border)' }}>
        <div className="container">
          <Newsletter />
        </div>
      </section>

      {/* Video Player Modal */}
      {activeVideoEpisode && (
        <VideoPlayerModal
          episode={activeVideoEpisode}
          isOpen={!!activeVideoEpisode}
          onClose={() => setActiveVideoEpisode(null)}
        />
      )}
    </div>
  );
};
