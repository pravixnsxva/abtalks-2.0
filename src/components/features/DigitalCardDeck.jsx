import React, { useState } from 'react';
import { Languages, RefreshCw, Sparkles } from 'lucide-react';
import { DIGITAL_CARDS } from '../../data/digitalCards';
import { Button } from '../common/Button';

export const DigitalCardDeck = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [lang, setLang] = useState('EN');
  const [isRevealed, setIsRevealed] = useState(false);
  const [isFlipping, setIsFlipping] = useState(false);

  const card = DIGITAL_CARDS[currentIndex];

  const handleNextCard = () => {
    setIsFlipping(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % DIGITAL_CARDS.length);
      setIsRevealed(true);
      setIsFlipping(false);
    }, 300);
  };

  return (
    <div style={{ maxWidth: '650px', margin: '0 auto', textAlign: 'center' }}>
      {/* Top Language Toggle Controls */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <span className="badge badge-waffle">QUESTION #{card.id} OF {DIGITAL_CARDS.length}</span>
        <button
          onClick={() => setLang(lang === 'EN' ? 'AR' : 'EN')}
          className="glass-panel"
          style={{
            padding: '0.4rem 1rem',
            borderRadius: 'var(--radius-full)',
            color: 'var(--mocha-dark)',
            fontWeight: 800,
            fontSize: '0.85rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            cursor: 'pointer',
            background: 'var(--vanilla-light)'
          }}
        >
          <Languages size={16} color="var(--berry-bliss)" />
          <span>LANGUAGE: <strong style={{ color: 'var(--berry-bliss)' }}>{lang === 'EN' ? 'ENGLISH' : 'عربي'}</strong></span>
        </button>
      </div>

      {/* The Physical Card Replica Container */}
      <div
        className="glass-panel-glow"
        style={{
          minHeight: '340px',
          padding: '3rem 2rem',
          borderRadius: 'var(--radius-lg)',
          display: 'flex',
          flexDirection: 'column',
          justify: 'space-between',
          alignItems: 'center',
          position: 'relative',
          transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.4s ease',
          transform: isFlipping ? 'rotateY(90deg) scale(0.95)' : 'rotateY(0deg) scale(1)',
          opacity: isFlipping ? 0.4 : 1,
          background: 'linear-gradient(145deg, var(--vanilla-card), #E6DAC7)',
          boxShadow: 'var(--shadow-soft)',
          borderColor: 'var(--mocha-border-strong)'
        }}
      >
        <div style={{ width: '100%' }}>
          <span className="badge badge-berry" style={{ marginBottom: '1.5rem' }}>
            {card.category}
          </span>
        </div>

        {/* Card Main Text */}
        <div style={{ padding: '1rem 0', width: '100%' }}>
          {!isRevealed ? (
            <div style={{ color: 'var(--mocha-muted)', fontSize: '1.2rem', fontStyle: 'italic' }}>
              Tap "REVEAL QUESTION" below to draw this card...
            </div>
          ) : (
            <div
              style={{
                fontSize: lang === 'AR' ? '1.8rem' : '1.5rem',
                fontFamily: lang === 'AR' ? 'var(--font-arabic)' : 'var(--font-sans)',
                fontWeight: 800,
                color: 'var(--mocha-dark)',
                lineHeight: 1.5,
                direction: lang === 'AR' ? 'rtl' : 'ltr'
              }}
            >
              "{lang === 'EN' ? card.questionEN : card.questionAR}"
            </div>
          )}
        </div>

        {/* Bottom Directive Prompt */}
        <div style={{ borderTop: '1px solid var(--mocha-border)', paddingTop: '1rem', width: '100%', fontSize: '0.85rem', color: '#8C5C3F', fontWeight: 800, letterSpacing: '0.05em' }}>
          {lang === 'EN' ? card.promptEN : card.promptAR}
        </div>
      </div>

      {/* Action Controls */}
      <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'center', gap: '1rem' }}>
        {!isRevealed ? (
          <Button
            onClick={() => setIsRevealed(true)}
            variant="primary"
            size="lg"
            icon={Sparkles}
          >
            REVEAL QUESTION
          </Button>
        ) : (
          <Button
            onClick={handleNextCard}
            variant="primary"
            size="lg"
            icon={RefreshCw}
          >
            DRAW NEXT QUESTION
          </Button>
        )}
      </div>
    </div>
  );
};
