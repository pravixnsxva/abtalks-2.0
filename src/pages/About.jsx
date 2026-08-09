import React from 'react';
import { Instagram, Twitter, Youtube, Heart, Shield, Sparkles, Award } from 'lucide-react';
import { SectionHeading } from '../components/common/SectionHeading';

export const About = () => {
  return (
    <div style={{ paddingTop: '7rem' }}>
      {/* Hero Header */}
      <section className="section" style={{ borderBottom: '1px solid var(--mocha-border)' }}>
        <div className="container">
          <span className="badge badge-berry" style={{ marginBottom: '1rem' }}>ABOUT #ABTALKS</span>
          <h1 style={{ fontSize: 'clamp(2.8rem, 7vw, 5.5rem)', fontWeight: 900, textTransform: 'uppercase', marginBottom: '1.5rem', lineHeight: 1, color: 'var(--mocha-dark)' }}>
            DISCOVER THE PERSON <br />
            <span className="text-gradient-berry">BEHIND THE ICON.</span>
          </h1>
          <p style={{ fontSize: '1.3rem', color: 'var(--mocha-text)', maxWidth: '800px', lineHeight: 1.7 }}>
            #ABtalks is an interview series created around deep, honest, and unfiltered conversations. The platform focuses on discovering the deeper and often unseen sides of influential people across different industries.
          </p>
        </div>
      </section>

      {/* Meet Anas Bukhash Section */}
      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className="split-screen" style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '4rem', alignItems: 'center' }}>
            {/* Host Portrait Card */}
            <div className="glass-panel-glow" style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', background: 'var(--vanilla-card)' }}>
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=80"
                alt="Anas Bukhash"
                style={{ width: '100%', height: '480px', objectFit: 'cover' }}
              />
              <div style={{ padding: '2rem' }}>
                <h3 style={{ fontSize: '1.8rem', fontWeight: 900, color: 'var(--mocha-dark)', marginBottom: '0.3rem' }}>ANAS BUKHASH</h3>
                <div style={{ fontSize: '0.95rem', color: 'var(--berry-bliss)', fontWeight: 800, textTransform: 'uppercase', marginBottom: '1rem' }}>
                  Interviewer, Serial Entrepreneur & Speaker
                </div>
                <div style={{ display: 'flex', gap: '0.8rem' }}>
                  <a href="https://instagram.com/anasbukhash" target="_blank" rel="noreferrer" className="icon-btn"><Instagram size={18} /></a>
                  <a href="https://twitter.com/anasbukhash" target="_blank" rel="noreferrer" className="icon-btn"><Twitter size={18} /></a>
                  <a href="https://youtube.com" target="_blank" rel="noreferrer" className="icon-btn"><Youtube size={18} /></a>
                </div>
              </div>
            </div>

            {/* Biography & Philosophy Breakdown */}
            <div>
              <span className="badge badge-waffle" style={{ marginBottom: '1rem' }}>THE HOST & PHILOSOPHY</span>
              <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 900, textTransform: 'uppercase', marginBottom: '1.5rem', color: 'var(--mocha-dark)' }}>
                CHALLENGING THE STATUS QUO WITH HONEST INTENTION
              </h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', fontSize: '1.08rem', color: 'var(--mocha-text)', lineHeight: 1.7 }}>
                <p>
                  "With ambition, integrity and unshakeable passion, I make an impact on the world by consistently staying relevant to individuals, businesses, brands and society at large."
                </p>
                <p>
                  "Challenging the status-quo comes naturally to me as I consciously break traditional codes to bring human courage and fallibility to the fore."
                </p>
                <p>
                  "Through honesty and clear intention, I strive to stimulate thought and conversation to drive a deeper understanding of subjects most people tend to shy away from."
                </p>
              </div>

              {/* Core Values Bullets */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.2rem', marginTop: '2.5rem' }}>
                <div className="glass-panel" style={{ padding: '1.2rem', borderRadius: 'var(--radius-md)' }}>
                  <Heart size={24} color="var(--berry-bliss)" style={{ marginBottom: '0.5rem' }} />
                  <div style={{ fontWeight: 800, color: 'var(--mocha-dark)', fontSize: '0.95rem' }}>HUMAN VULNERABILITY</div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--mocha-muted)' }}>Normalizing emotional openness without judgment.</div>
                </div>
                <div className="glass-panel" style={{ padding: '1.2rem', borderRadius: 'var(--radius-md)' }}>
                  <Shield size={24} color="var(--berry-bliss)" style={{ marginBottom: '0.5rem' }} />
                  <div style={{ fontWeight: 800, color: 'var(--mocha-dark)', fontSize: '0.95rem' }}>UNFILTERED TRUTH</div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--mocha-muted)' }}>No rehearsed PR answers or script boundaries.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Values Section */}
      <section className="section">
        <div className="container">
          <SectionHeading
            badge="THE BRAND PILLARS"
            badgeVariant="mint"
            title="HUMAN. HONEST. BOLD. EMOTIONAL."
            subtitle="The core values that guide every episode, guest interaction, and community feature."
            align="center"
          />

          <div className="grid-3">
            <div className="glass-panel" style={{ padding: '2.5rem', textAlign: 'center' }}>
              <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'var(--berry-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem auto' }}>
                <Sparkles size={28} color="var(--berry-bliss)" />
              </div>
              <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--mocha-dark)', marginBottom: '0.8rem' }}>CURIOUS</h3>
              <p style={{ fontSize: '0.95rem', color: 'var(--mocha-text)' }}>
                Asking the questions others shy away from to uncover what lies behind public success.
              </p>
            </div>

            <div className="glass-panel" style={{ padding: '2.5rem', textAlign: 'center' }}>
              <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'var(--mint-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem auto' }}>
                <Award size={28} color="#3E8D77" />
              </div>
              <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--mocha-dark)', marginBottom: '0.8rem' }}>PREMIUM</h3>
              <p style={{ fontSize: '0.95rem', color: 'var(--mocha-text)' }}>
                World-class cinematography, sound design, and studio production standards.
              </p>
            </div>

            <div className="glass-panel" style={{ padding: '2.5rem', textAlign: 'center' }}>
              <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'var(--waffle-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem auto' }}>
                <Heart size={28} color="#8C5C3F" />
              </div>
              <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--mocha-dark)', marginBottom: '0.8rem' }}>EMPATHETIC</h3>
              <p style={{ fontSize: '0.95rem', color: 'var(--mocha-text)' }}>
                Creating a safe space where guests feel comfortable dropping their protective guards.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
