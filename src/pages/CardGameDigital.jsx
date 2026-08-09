import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Sparkles } from 'lucide-react';
import { DigitalCardDeck } from '../components/features/DigitalCardDeck';
import { SectionHeading } from '../components/common/SectionHeading';

export const CardGameDigital = () => {
  return (
    <div style={{ paddingTop: '7rem' }}>
      <section className="section">
        <div className="container">
          <Link to="/card-game" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-red)', fontWeight: 800, fontSize: '0.85rem', marginBottom: '2rem', textTransform: 'uppercase' }}>
            <ArrowLeft size={16} /> BACK TO CARD GAME OVERVIEW
          </Link>

          <SectionHeading
            badge="DIGITAL QUESTION EXPERIENCE"
            title="#ABTALKS DIGITAL DECK"
            subtitle="Take a moment. Answer honestly. Switch seamlessly between English and Arabic."
            align="center"
          />

          <DigitalCardDeck />
        </div>
      </section>
    </div>
  );
};
