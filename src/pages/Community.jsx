import React, { useState } from 'react';
import { COMMUNITY_STORIES } from '../data/stories';
import { StoryCard } from '../components/features/StoryCard';
import { SectionHeading } from '../components/common/SectionHeading';
import { X, Heart, MapPin } from 'lucide-react';

export const Community = () => {
  const [selectedStory, setSelectedStory] = useState(null);

  return (
    <div style={{ paddingTop: '7rem' }}>
      <section className="section">
        <div className="container">
          <SectionHeading
            badge="STORIES FROM THE COMMUNITY"
            badgeVariant="mint"
            title="HUMAN TRIUMPHS FROM AROUND THE GLOBE"
            subtitle="#ABtalks is more than an interview show. It is a global community sharing raw, unfiltered life experiences."
          />

          <div className="grid-3">
            {COMMUNITY_STORIES.map(story => (
              <StoryCard key={story.id} story={story} onRead={(s) => setSelectedStory(s)} />
            ))}
          </div>
        </div>
      </section>

      {/* Story Reader Modal */}
      {selectedStory && (
        <div className="modal-overlay" onClick={() => setSelectedStory(null)}>
          <div
            className="glass-panel"
            style={{
              width: '100%',
              maxWidth: '700px',
              maxHeight: '85vh',
              background: 'var(--vanilla-light)',
              border: '1px solid var(--mocha-border-strong)',
              borderRadius: 'var(--radius-lg)',
              overflowY: 'auto',
              padding: '2.5rem',
              position: 'relative'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button onClick={() => setSelectedStory(null)} className="icon-btn" style={{ position: 'absolute', top: '1.5rem', right: '1.5rem' }}>
              <X size={20} />
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
              <img src={selectedStory.avatar} alt={selectedStory.author} style={{ width: '60px', height: '60px', borderRadius: '50%', objectFit: 'cover', border: '3px solid var(--berry-bliss)' }} />
              <div>
                <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--mocha-dark)' }}>{selectedStory.author}</h3>
                <div style={{ fontSize: '0.85rem', color: 'var(--mocha-muted)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <MapPin size={14} color="var(--berry-bliss)" /> {selectedStory.country} • {selectedStory.date}
                </div>
              </div>
            </div>

            <span className="badge badge-waffle" style={{ marginBottom: '1rem' }}>{selectedStory.category}</span>

            <h2 style={{ fontSize: '1.8rem', fontWeight: 900, color: 'var(--mocha-dark)', marginBottom: '1.5rem', lineHeight: 1.2 }}>
              {selectedStory.title}
            </h2>

            <div style={{ fontSize: '1.08rem', color: 'var(--mocha-text)', lineHeight: 1.8, marginBottom: '2rem' }}>
              {selectedStory.fullStory}
            </div>

            <div style={{ borderTop: '1px solid var(--mocha-border)', paddingTop: '1.2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.9rem', color: 'var(--berry-bliss)', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Heart size={18} fill="var(--berry-bliss)" /> {selectedStory.likes} Community Members Inspired
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
