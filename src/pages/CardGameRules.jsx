import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, BookOpen, CheckCircle } from 'lucide-react';
import { SectionHeading } from '../components/common/SectionHeading';

export const CardGameRules = () => {
  return (
    <div style={{ paddingTop: '7rem' }}>
      <section className="section">
        <div className="container" style={{ maxWidth: '800px' }}>
          <Link to="/card-game" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-red)', fontWeight: 800, fontSize: '0.85rem', marginBottom: '2rem', textTransform: 'uppercase' }}>
            <ArrowLeft size={16} /> BACK TO CARD GAME
          </Link>

          <SectionHeading
            badge="OFFICIAL RULEBOOK"
            title="HOW TO PLAY #ABTALKS CARD GAME"
            subtitle="Follow these official guidelines to ensure an authentic, respectful, and deeply connecting game night."
          />

          <div className="glass-panel" style={{ padding: '3rem', borderRadius: 'var(--radius-lg)' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <div>
                <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--accent-red)', marginBottom: '0.5rem' }}>RULE 01 — THE SACRED SAFE SPACE</h3>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                  What is shared in the circle stays in the circle. Every player agrees to listen attentively without judgment or interruptions.
                </p>
              </div>

              <div>
                <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--accent-red)', marginBottom: '0.5rem' }}>RULE 02 — DRAWING CARDS</h3>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                  Players take turns drawing a card from the deck. You must read the question aloud and take a moment to formulate an honest answer.
                </p>
              </div>

              <div>
                <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--accent-red)', marginBottom: '0.5rem' }}>RULE 03 — ROLLING THE ACTION CUBE</h3>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                  Before answering, roll the Action Cube! If it lands on STORY, you must expand with a 60-second backstory. If it lands on FLIP, pass the card to another player to answer.
                </p>
              </div>

              <div>
                <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--accent-red)', marginBottom: '0.5rem' }}>RULE 04 — PASS CARDS</h3>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                  Each player is allowed 1 PASS card per session. Use it wisely if a question feels too raw or personal for the moment.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
