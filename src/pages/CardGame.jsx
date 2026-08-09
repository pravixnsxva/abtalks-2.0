import React from 'react';
import { Sparkles, ShoppingBag } from 'lucide-react';
import { SectionHeading } from '../components/common/SectionHeading';
import { Button } from '../components/common/Button';
import { ActionCube } from '../components/features/ActionCube';

export const CardGame = () => {
  return (
    <div style={{ paddingTop: '7rem' }}>
      {/* Hero Header */}
      <section className="section">
        <div className="container">
          <div className="split-screen" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
            <div>
              <span className="badge badge-waffle" style={{ marginBottom: '1rem' }}>OFFICIAL MERCHANDISE</span>
              <h1 style={{ fontSize: 'clamp(2.5rem, 6vw, 4.8rem)', fontWeight: 900, textTransform: 'uppercase', marginBottom: '1.2rem', lineHeight: 1, color: 'var(--mocha-dark)' }}>
                THE OFFICIAL <br />
                <span className="text-gradient-berry">#ABTALKS CARD GAME</span>
              </h1>
              <p style={{ fontSize: '1.25rem', color: 'var(--mocha-text)', lineHeight: 1.7, marginBottom: '2rem' }}>
                We are bringing the show to our community beyond screens. This official card game invites people to really get to know their family, friends, themselves, and maybe even strangers the #ABtalks way.
              </p>

              <div style={{ display: 'flex', gap: '1.2rem', flexWrap: 'wrap' }}>
                <Button to="/shop/card-game-standard" variant="primary" size="lg" icon={ShoppingBag}>
                  BUY THE CARD GAME ($49 USD)
                </Button>
                <Button to="/card-game/digital" variant="secondary" size="lg" icon={Sparkles}>
                  TRY DIGITAL CARD DECK
                </Button>
              </div>
            </div>

            <div className="glass-panel-glow" style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', padding: '1rem', background: 'var(--vanilla-card)' }}>
              <img
                src="https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?auto=format&fit=crop&w=1000&q=80"
                alt="#ABtalks Card Game Box"
                style={{ width: '100%', height: '420px', objectFit: 'cover', borderRadius: 'var(--radius-md)' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* What's Inside the Box Breakdown */}
      <section className="section" style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--mocha-border)' }}>
        <div className="container">
          <SectionHeading
            badge="INCLUDED IN THE BOX"
            badgeVariant="mint"
            title="WHAT'S INSIDE THE CARD GAME?"
            subtitle="Carefully engineered to spark raw, unpredictable, and transformative conversations."
          />

          <div className="grid-3">
            <div className="glass-panel" style={{ padding: '2rem' }}>
              <div style={{ fontSize: '2.5rem', fontWeight: 900, color: 'var(--berry-bliss)', marginBottom: '0.5rem' }}>67</div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--mocha-dark)', marginBottom: '0.4rem' }}>QUESTION CARDS</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--mocha-text)' }}>
                Deep, personal, and provocative questions categorized into 3 intensity levels.
              </p>
            </div>

            <div className="glass-panel" style={{ padding: '2rem' }}>
              <div style={{ fontSize: '2.5rem', fontWeight: 900, color: '#3E8D77', marginBottom: '0.5rem' }}>10</div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--mocha-dark)', marginBottom: '0.4rem' }}>DIGITAL QUESTION CARDS</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--mocha-text)' }}>
                Exclusive QR codes unlocking updated online question packs and video prompts from Anas.
              </p>
            </div>

            <div className="glass-panel" style={{ padding: '2rem' }}>
              <div style={{ fontSize: '2.5rem', fontWeight: 900, color: '#8C5C3F', marginBottom: '0.5rem' }}>20</div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--mocha-dark)', marginBottom: '0.4rem' }}>#AB SIGNATURE CARDS</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--mocha-text)' }}>
                Special challenge and reflection cards inspired by iconic show moments.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Action Cube Simulator Section */}
      <section className="section">
        <div className="container" style={{ maxWidth: '800px' }}>
          <ActionCube />
        </div>
      </section>
    </div>
  );
};
