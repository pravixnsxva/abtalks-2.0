import React, { useState } from 'react';
import { CheckCircle2, Film } from 'lucide-react';
import { Button } from '../components/common/Button';
import { SectionHeading } from '../components/common/SectionHeading';

export const UntoldStories = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    age: '',
    country: '',
    occupation: '',
    socialMedia: '',
    storyTitle: '',
    storyText: '',
    videoFile: null
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div style={{ paddingTop: '7rem' }}>
      <section className="section">
        <div className="container" style={{ maxWidth: '900px' }}>
          <SectionHeading
            badge="SERIES 03 — UNTOLD STORIES"
            badgeVariant="berry"
            title="YOUR STORY MATTERS."
            subtitle="Submit your 2-minute video. Our next guest on #ABtalks Untold Stories could be you."
            align="center"
          />

          {/* 4-Step Workflow Visual */}
          <div className="grid-4" style={{ marginBottom: '4rem' }}>
            <div className="glass-panel" style={{ padding: '1.5rem', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
              <div style={{ fontSize: '1.8rem', fontWeight: 900, color: 'var(--berry-bliss)', marginBottom: '0.3rem' }}>01</div>
              <div style={{ fontWeight: 800, color: 'var(--mocha-dark)', fontSize: '0.95rem' }}>RECORD</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--mocha-muted)', marginTop: '0.4rem' }}>2-min video pitch</div>
            </div>

            <div className="glass-panel" style={{ padding: '1.5rem', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
              <div style={{ fontSize: '1.8rem', fontWeight: 900, color: 'var(--berry-bliss)', marginBottom: '0.3rem' }}>02</div>
              <div style={{ fontWeight: 800, color: 'var(--mocha-dark)', fontSize: '0.95rem' }}>SUBMIT</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--mocha-muted)', marginTop: '0.4rem' }}>Fill out the form below</div>
            </div>

            <div className="glass-panel" style={{ padding: '1.5rem', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
              <div style={{ fontSize: '1.8rem', fontWeight: 900, color: 'var(--berry-bliss)', marginBottom: '0.3rem' }}>03</div>
              <div style={{ fontWeight: 800, color: 'var(--mocha-dark)', fontSize: '0.95rem' }}>REVIEW</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--mocha-muted)', marginTop: '0.4rem' }}>Production team review</div>
            </div>

            <div className="glass-panel" style={{ padding: '1.5rem', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
              <div style={{ fontSize: '1.8rem', fontWeight: 900, color: 'var(--berry-bliss)', marginBottom: '0.3rem' }}>04</div>
              <div style={{ fontWeight: 800, color: 'var(--mocha-dark)', fontSize: '0.95rem' }}>FEATURE</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--mocha-muted)', marginTop: '0.4rem' }}>Fly to Dubai Studio</div>
            </div>
          </div>

          {/* Submission Form Area */}
          <div className="glass-panel-glow" style={{ padding: '3.5rem 3rem', borderRadius: 'var(--radius-lg)', background: 'var(--vanilla-card)' }}>
            {submitted ? (
              <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
                <CheckCircle2 size={64} color="var(--berry-bliss)" style={{ margin: '0 auto 1.5rem auto' }} />
                <h2 style={{ fontSize: '2rem', fontWeight: 900, color: 'var(--mocha-dark)', textTransform: 'uppercase', marginBottom: '1rem' }}>
                  STORY SUBMITTED SUCCESSFULLY!
                </h2>
                <p style={{ fontSize: '1.1rem', color: 'var(--mocha-text)', maxWidth: '600px', margin: '0 auto 2rem auto', lineHeight: 1.6 }}>
                  Thank you, <strong style={{ color: 'var(--mocha-dark)' }}>{formData.fullName}</strong>. Anas Bukhash and our production team will review your 2-minute video pitch. If selected, our producers will reach out directly.
                </p>
                <Button onClick={() => setSubmitted(false)} variant="outline" size="md">
                  SUBMIT ANOTHER STORY
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--mocha-dark)', textTransform: 'uppercase', marginBottom: '2rem', borderBottom: '1px solid var(--mocha-border)', paddingBottom: '1rem' }}>
                  SUBMISSION FORM
                </h3>

                <div className="grid-2" style={{ gap: '1.5rem', marginBottom: '1.5rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 800, color: 'var(--mocha-dark)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="e.g. Sarah Al-Rashid"
                      style={{ width: '100%', padding: '0.85rem 1rem', background: 'var(--vanilla-light)', border: '1px solid var(--mocha-border-strong)', borderRadius: 'var(--radius-sm)', color: 'var(--mocha-dark)' }}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 800, color: 'var(--mocha-dark)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="sarah@example.com"
                      style={{ width: '100%', padding: '0.85rem 1rem', background: 'var(--vanilla-light)', border: '1px solid var(--mocha-border-strong)', borderRadius: 'var(--radius-sm)', color: 'var(--mocha-dark)' }}
                    />
                  </div>
                </div>

                <div className="grid-3" style={{ gap: '1.5rem', marginBottom: '1.5rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 800, color: 'var(--mocha-dark)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                      Age *
                    </label>
                    <input
                      type="number"
                      required
                      value={formData.age}
                      onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                      placeholder="e.g. 28"
                      style={{ width: '100%', padding: '0.85rem 1rem', background: 'var(--vanilla-light)', border: '1px solid var(--mocha-border-strong)', borderRadius: 'var(--radius-sm)', color: 'var(--mocha-dark)' }}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 800, color: 'var(--mocha-dark)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                      Country *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.country}
                      onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                      placeholder="e.g. UAE / Jordan"
                      style={{ width: '100%', padding: '0.85rem 1rem', background: 'var(--vanilla-light)', border: '1px solid var(--mocha-border-strong)', borderRadius: 'var(--radius-sm)', color: 'var(--mocha-dark)' }}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 800, color: 'var(--mocha-dark)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                      Occupation
                    </label>
                    <input
                      type="text"
                      value={formData.occupation}
                      onChange={(e) => setFormData({ ...formData, occupation: e.target.value })}
                      placeholder="e.g. Teacher / Engineer"
                      style={{ width: '100%', padding: '0.85rem 1rem', background: 'var(--vanilla-light)', border: '1px solid var(--mocha-border-strong)', borderRadius: 'var(--radius-sm)', color: 'var(--mocha-dark)' }}
                    />
                  </div>
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 800, color: 'var(--mocha-dark)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                    Story Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.storyTitle}
                    onChange={(e) => setFormData({ ...formData, storyTitle: e.target.value })}
                    placeholder="Give your personal story a compelling title..."
                    style={{ width: '100%', padding: '0.85rem 1rem', background: 'var(--vanilla-light)', border: '1px solid var(--mocha-border-strong)', borderRadius: 'var(--radius-sm)', color: 'var(--mocha-dark)' }}
                  />
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 800, color: 'var(--mocha-dark)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                    Tell Us About Your Journey *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.storyText}
                    onChange={(e) => setFormData({ ...formData, storyText: e.target.value })}
                    placeholder="What obstacle, triumph, or life lesson shaped who you are today?"
                    style={{ width: '100%', padding: '0.85rem 1rem', background: 'var(--vanilla-light)', border: '1px solid var(--mocha-border-strong)', borderRadius: 'var(--radius-sm)', color: 'var(--mocha-dark)' }}
                  />
                </div>

                {/* Upload Video Area */}
                <div style={{ marginBottom: '2.5rem' }}>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 800, color: 'var(--mocha-dark)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                    Upload 2-Minute Video Pitch *
                  </label>
                  <div style={{
                    border: '2px dashed var(--berry-bliss)',
                    borderRadius: 'var(--radius-md)',
                    padding: '2.5rem 1rem',
                    textAlign: 'center',
                    background: 'var(--berry-subtle)',
                    cursor: 'pointer'
                  }}>
                    <Film size={36} color="var(--berry-bliss)" style={{ margin: '0 auto 0.8rem auto' }} />
                    <div style={{ fontWeight: 800, color: 'var(--mocha-dark)', marginBottom: '0.3rem' }}>
                      Drag & Drop your 2-minute MP4 video file here
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--mocha-muted)', marginBottom: '1rem' }}>
                      Max file size: 100MB. Keep video under 2 minutes.
                    </div>
                    <input
                      type="file"
                      accept="video/*"
                      onChange={(e) => setFormData({ ...formData, videoFile: e.target.files[0] })}
                      style={{ display: 'none' }}
                      id="video-upload-input"
                    />
                    <label htmlFor="video-upload-input" className="badge badge-berry" style={{ cursor: 'pointer', padding: '0.6rem 1.4rem' }}>
                      {formData.videoFile ? `Selected: ${formData.videoFile.name}` : 'BROWSE FILES'}
                    </label>
                  </div>
                </div>

                <Button type="submit" variant="primary" size="lg" style={{ width: '100%' }}>
                  SUBMIT YOUR STORY TO ANAS BUKHASH
                </Button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
