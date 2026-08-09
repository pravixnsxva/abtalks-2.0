import React, { useState } from 'react';
import { Mail, CheckCircle } from 'lucide-react';
import { Button } from '../common/Button';

export const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
  };

  return (
    <div className="glass-panel-glow" style={{
      padding: '4rem 2rem',
      borderRadius: 'var(--radius-lg)',
      textAlign: 'center',
      maxWidth: '900px',
      margin: '0 auto',
      background: 'linear-gradient(135deg, var(--vanilla-card), #E6DAC7)',
      borderColor: 'var(--mocha-border-strong)'
    }}>
      {submitted ? (
        <div style={{ padding: '2rem 0' }}>
          <CheckCircle size={56} color="var(--berry-bliss)" style={{ margin: '0 auto 1rem auto' }} />
          <h3 style={{ fontSize: '1.8rem', fontWeight: 900, textTransform: 'uppercase', marginBottom: '0.6rem', color: 'var(--mocha-dark)' }}>
            YOU'RE IN. WELCOME TO THE CONVERSATION.
          </h3>
          <p style={{ color: 'var(--mocha-text)', fontSize: '1.05rem' }}>
            We've sent a confirmation to <strong style={{ color: 'var(--mocha-dark)' }}>{email}</strong>. Stay tuned for new episode drops and exclusive community stories.
          </p>
        </div>
      ) : (
        <div>
          <span className="badge badge-berry" style={{ marginBottom: '1rem' }}>STAY CONNECTED</span>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 900, textTransform: 'uppercase', marginBottom: '1rem', color: 'var(--mocha-dark)' }}>
            STAY IN THE <span style={{ color: 'var(--berry-bliss)' }}>CONVERSATION.</span>
          </h2>
          <p style={{ fontSize: '1.1rem', color: 'var(--mocha-text)', maxWidth: '600px', margin: '0 auto 2.5rem auto' }}>
            Get new episodes, untold stories, and #ABtalks community updates delivered directly to your inbox.
          </p>

          <form onSubmit={handleSubmit} style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.8rem',
            justifyContent: 'center',
            maxWidth: '550px',
            margin: '0 auto'
          }}>
            <div style={{ position: 'relative', flex: 1, minWidth: '260px' }}>
              <Mail size={18} color="var(--mocha-muted)" style={{ position: 'absolute', top: '50%', left: '16px', transform: 'translateY(-50%)' }} />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address..."
                style={{
                  width: '100%',
                  padding: '0.9rem 1rem 0.9rem 2.8rem',
                  background: 'var(--vanilla-light)',
                  border: '1px solid var(--mocha-border-strong)',
                  borderRadius: 'var(--radius-full)',
                  color: 'var(--mocha-dark)',
                  fontSize: '0.95rem'
                }}
              />
            </div>
            <Button type="submit" variant="primary" size="md">
              SUBSCRIBE
            </Button>
          </form>
        </div>
      )}
    </div>
  );
};
