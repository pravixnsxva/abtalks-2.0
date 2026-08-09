import React from 'react';
import { SectionHeading } from '../components/common/SectionHeading';
import { SeriesCard } from '../components/features/SeriesCard';
import { SERIES_LIST } from '../data/series';

export const Series = () => {
  return (
    <div style={{ paddingTop: '7rem' }}>
      <section className="section">
        <div className="container">
          <SectionHeading
            badge="THE FORMATS"
            title="THE 4 SERIES FORMATS"
            subtitle="#ABtalks offers four distinct storytelling formats tailored for deep human discovery, relationship dynamics, everyday triumphs, and expert panels."
          />

          <div className="grid-2" style={{ gap: '3rem' }}>
            {SERIES_LIST.map(series => (
              <SeriesCard key={series.id} series={series} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
