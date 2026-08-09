import React from 'react';
import { Link } from 'react-router-dom';
import { Youtube, Instagram, Twitter } from 'lucide-react';

export const Footer = () => {
  return (
    <footer style={{
      background: 'var(--mocha-deep)',
      color: '#ECE2D0',
      borderTop: '1px solid rgba(211, 165, 136, 0.2)',
      paddingTop: '6rem',
      paddingBottom: '3rem',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <div className="container">
        {/* Large Statement Banner */}
        <div style={{
          textAlign: 'center',
          paddingBottom: '5rem',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
        }}>
          <h2 style={{
            fontSize: 'clamp(2.5rem, 8vw, 6.5rem)',
            fontWeight: 900,
            textTransform: 'uppercase',
            letterSpacing: '-0.03em',
            color: '#ECE2D0',
            lineHeight: 0.95,
            marginBottom: '1.5rem'
          }}>
            YOUR STORY <span style={{ color: 'var(--berry-bliss)' }}>MATTERS.</span>
          </h2>
          <p style={{ fontSize: '1.2rem', maxWidth: '650px', margin: '0 auto', color: '#D3A588', lineHeight: 1.65 }}>
            #ABtalks is an interview series built on human connection, unfiltered honesty, and discovering the raw stories behind the people the world already knows.
          </p>
        </div>

        {/* Footer Navigation Columns */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '3rem',
          padding: '4rem 0'
        }}>
          {/* Col 1: Brand */}
          <div>
            <Link to="/" className="brand-logo" style={{ fontSize: '1.8rem', marginBottom: '1rem', display: 'inline-block' }}>
              <span style={{ color: 'var(--berry-bliss)' }}>#AB</span>
              <span style={{ color: '#ECE2D0' }}>talks</span>
            </Link>
            <p style={{ fontSize: '0.9rem', color: '#BCA89F', marginBottom: '1.5rem' }}>
              Hosted by Anas Bukhash. Uncovering the raw, emotional, and authentic human spirit.
            </p>
            <div style={{ display: 'flex', gap: '0.8rem' }}>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="icon-btn" style={{ background: 'rgba(255,255,255,0.08)', color: '#ECE2D0', borderColor: 'rgba(255,255,255,0.15)' }} aria-label="YouTube">
                <Youtube size={18} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="icon-btn" style={{ background: 'rgba(255,255,255,0.08)', color: '#ECE2D0', borderColor: 'rgba(255,255,255,0.15)' }} aria-label="Instagram">
                <Instagram size={18} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="icon-btn" style={{ background: 'rgba(255,255,255,0.08)', color: '#ECE2D0', borderColor: 'rgba(255,255,255,0.15)' }} aria-label="Twitter">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h4 style={{ textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '0.1em', marginBottom: '1.2rem', color: 'var(--icy-mint)' }}>
              Navigation
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.7rem', fontSize: '0.95rem' }}>
              <li><Link to="/" style={{ color: '#ECE2D0' }}>Home</Link></li>
              <li><Link to="/about" style={{ color: '#ECE2D0' }}>About #ABtalks</Link></li>
              <li><Link to="/series" style={{ color: '#ECE2D0' }}>The 4 Series Formats</Link></li>
              <li><Link to="/episodes" style={{ color: '#ECE2D0' }}>All Episodes</Link></li>
              <li><Link to="/guests" style={{ color: '#ECE2D0' }}>Guests Directory</Link></li>
            </ul>
          </div>

          {/* Col 3: Experiences */}
          <div>
            <h4 style={{ textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '0.1em', marginBottom: '1.2rem', color: 'var(--icy-mint)' }}>
              Experiences
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.7rem', fontSize: '0.95rem' }}>
              <li><Link to="/untold-stories" style={{ color: '#ECE2D0' }}>Submit Your Story</Link></li>
              <li><Link to="/community" style={{ color: '#ECE2D0' }}>Community Stories</Link></li>
              <li><Link to="/card-game" style={{ color: '#ECE2D0' }}>The Card Game</Link></li>
              <li><Link to="/card-game/digital" style={{ color: '#ECE2D0' }}>Digital Question Deck</Link></li>
              <li><Link to="/shop" style={{ color: '#ECE2D0' }}>Official Merchandise</Link></li>
            </ul>
          </div>

          {/* Col 4: Enquiries */}
          <div>
            <h4 style={{ textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '0.1em', marginBottom: '1.2rem', color: 'var(--icy-mint)' }}>
              Direct Enquiries
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', fontSize: '0.9rem', color: '#ECE2D0' }}>
              <div>
                <span style={{ display: 'block', fontSize: '0.75rem', textTransform: 'uppercase', color: '#BCA89F' }}>General & Media</span>
                <a href="mailto:contact@abtalks.ae" style={{ color: 'var(--berry-bliss)', fontWeight: 700 }}>contact@abtalks.ae</a>
              </div>
              <div>
                <span style={{ display: 'block', fontSize: '0.75rem', textTransform: 'uppercase', color: '#BCA89F' }}>Music & Soundtrack</span>
                <a href="mailto:music@abtalks.ae" style={{ color: 'var(--berry-bliss)', fontWeight: 700 }}>music@abtalks.ae</a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Rights */}
        <div style={{
          paddingTop: '2.5rem',
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          fontSize: '0.85rem',
          color: '#BCA89F'
        }}>
          <div>
            © {new Date().getFullYear()} #ABtalks by Bukhash Brothers. All rights reserved.
          </div>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <Link to="/privacy" style={{ color: '#BCA89F' }}>Privacy Policy</Link>
            <Link to="/terms" style={{ color: '#BCA89F' }}>Terms of Service</Link>
            <Link to="/contact" style={{ color: '#BCA89F' }}>Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
