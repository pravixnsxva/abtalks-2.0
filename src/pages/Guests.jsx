import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { GUESTS } from '../data/guests';
import { GuestCard } from '../components/features/GuestCard';
import { SectionHeading } from '../components/common/SectionHeading';

export const Guests = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProfession, setSelectedProfession] = useState('ALL');

  const professions = ["ALL", "Entrepreneurs", "Public Figures", "Creators", "Leaders"];

  const filteredGuests = GUESTS.filter(g => {
    const matchesSearch = g.name.toLowerCase().includes(searchTerm.toLowerCase()) || g.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesProf = selectedProfession === 'ALL' || g.profession === selectedProfession;
    return matchesSearch && matchesProf;
  });

  return (
    <div style={{ paddingTop: '7rem' }}>
      <section className="section">
        <div className="container">
          <SectionHeading
            badge="GUEST DIRECTORY"
            badgeVariant="waffle"
            title="THE PEOPLE BEHIND THE ICON"
            subtitle="Explore the global leaders, icons, creators, and entrepreneurs who have shared their raw, unfiltered stories on #ABtalks."
          />

          {/* Filters Bar */}
          <div className="glass-panel" style={{ padding: '1.5rem', borderRadius: 'var(--radius-lg)', marginBottom: '3rem', background: 'var(--vanilla-light)' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.2rem', alignItems: 'center' }}>
              <div style={{ position: 'relative' }}>
                <Search size={18} color="var(--mocha-muted)" style={{ position: 'absolute', top: '50%', left: '14px', transform: 'translateY(-50%)' }} />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search guest by name or title..."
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

              <div>
                <select
                  value={selectedProfession}
                  onChange={(e) => setSelectedProfession(e.target.value)}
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
                  {professions.map(prof => (
                    <option key={prof} value={prof} style={{ background: '#ECE2D0', color: '#322726' }}>
                      Profession: {prof}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Guests Grid */}
          <div className="grid-3">
            {filteredGuests.map(guest => (
              <GuestCard key={guest.id} guest={guest} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
