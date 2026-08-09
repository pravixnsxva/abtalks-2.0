import React, { useState } from 'react';
import { Mail, MapPin, Send, CheckCircle } from 'lucide-react';
import { Button } from '../components/common/Button';
import { SectionHeading } from '../components/common/SectionHeading';

export const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div style={{ paddingTop: '7rem' }}>
      <section className="section">
        <div className="container">
          <SectionHeading
            badge="LET'S TALK"
            badgeVariant="berry"
            title="LEAVE US A MESSAGE"
            subtitle="Reach out for media enquiries, guest suggestions, music submissions, or brand collaborations."
          />

          <div className="split-screen" style={{ display: 'grid', gridTemplateColumns: '1fr 1.3fr', gap: '4rem' }}>
            {/* Contact Details Column */}
            <div>
              <div className="glass-panel" style={{ padding: '2.5rem', borderRadius: 'var(--radius-lg)', marginBottom: '2rem', background: 'var(--vanilla-light)' }}>
                <h3 style={{ fontSize: '1.4rem', fontWeight: 900, color: 'var(--mocha-dark)', textTransform: 'uppercase', marginBottom: '1.5rem' }}>
                  DIRECT CHANNELS
                </h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                    <div style={{ width: '42px', height: '42px', borderRadius: '50%', background: 'var(--berry-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Mail size={18} color="var(--berry-bliss)" />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--mocha-muted)', textTransform: 'uppercase', fontWeight: 800 }}>General & Media</div>
                      <a href="mailto:contact@abtalks.ae" style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--mocha-dark)' }}>contact@abtalks.ae</a>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                    <div style={{ width: '42px', height: '42px', borderRadius: '50%', background: 'var(--berry-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Mail size={18} color="var(--berry-bliss)" />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--mocha-muted)', textTransform: 'uppercase', fontWeight: 800 }}>Music & Soundtracks</div>
                      <a href="mailto:music@abtalks.ae" style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--mocha-dark)' }}>music@abtalks.ae</a>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                    <div style={{ width: '42px', height: '42px', borderRadius: '50%', background: 'var(--berry-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <MapPin size={18} color="var(--berry-bliss)" />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--mocha-muted)', textTransform: 'uppercase', fontWeight: 800 }}>Studio Location</div>
                      <div style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--mocha-dark)' }}>Bukhash Brothers HQ, Dubai, UAE</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Form Column */}
            <div className="glass-panel-glow" style={{ padding: '3rem', borderRadius: 'var(--radius-lg)', background: 'var(--vanilla-card)' }}>
              {submitted ? (
                <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
                  <CheckCircle size={56} color="var(--berry-bliss)" style={{ margin: '0 auto 1.5rem auto' }} />
                  <h3 style={{ fontSize: '1.8rem', fontWeight: 900, color: 'var(--mocha-dark)', marginBottom: '0.6rem' }}>MESSAGE SENT!</h3>
                  <p style={{ color: 'var(--mocha-text)', fontSize: '1rem' }}>
                    Thank you for reaching out. Our team will review your message and respond shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div style={{ marginBottom: '1.5rem' }}>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 800, color: 'var(--mocha-dark)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Enter your name..."
                      style={{ width: '100%', padding: '0.85rem 1rem', background: 'var(--vanilla-light)', border: '1px solid var(--mocha-border-strong)', borderRadius: 'var(--radius-sm)', color: 'var(--mocha-dark)' }}
                    />
                  </div>

                  <div className="grid-2" style={{ gap: '1.5rem', marginBottom: '1.5rem' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 800, color: 'var(--mocha-dark)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="your@email.com"
                        style={{ width: '100%', padding: '0.85rem 1rem', background: 'var(--vanilla-light)', border: '1px solid var(--mocha-border-strong)', borderRadius: 'var(--radius-sm)', color: 'var(--mocha-dark)' }}
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 800, color: 'var(--mocha-dark)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+971 50 000 0000"
                        style={{ width: '100%', padding: '0.85rem 1rem', background: 'var(--vanilla-light)', border: '1px solid var(--mocha-border-strong)', borderRadius: 'var(--radius-sm)', color: 'var(--mocha-dark)' }}
                      />
                    </div>
                  </div>

                  <div style={{ marginBottom: '2rem' }}>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 800, color: 'var(--mocha-dark)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                      Message *
                    </label>
                    <textarea
                      rows={5}
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="How can we help you?"
                      style={{ width: '100%', padding: '0.85rem 1rem', background: 'var(--vanilla-light)', border: '1px solid var(--mocha-border-strong)', borderRadius: 'var(--radius-sm)', color: 'var(--mocha-dark)' }}
                    />
                  </div>

                  <Button type="submit" variant="primary" size="lg" icon={Send} style={{ width: '100%' }}>
                    SEND MESSAGE
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
