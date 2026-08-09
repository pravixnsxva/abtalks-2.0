import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, X, Send, Bot, Play } from 'lucide-react';
import { EPISODES } from '../../data/episodes';

export const AIChat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: "Hello! I am AB, your intelligent guide to #ABtalks conversations. Ask me anything like 'What should I watch about failure?' or 'Show me episodes on relationships'."
    }
  ]);

  const quickPrompts = [
    "What should I watch about failure?",
    "Show me episodes about relationships",
    "Recommend something on mindset & growth",
    "Which episode talks about entrepreneurship?"
  ];

  const handleSend = (textToSend) => {
    const query = textToSend || input;
    if (!query.trim()) return;

    const userMsg = { sender: 'user', text: query };
    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInput('');

    setTimeout(() => {
      const lower = query.toLowerCase();
      let matchedEps = [];

      if (lower.includes('failure') || lower.includes('mistake') || lower.includes('struggle')) {
        matchedEps = EPISODES.filter(ep => ep.keyThemes.includes('Vulnerability') || ep.keyThemes.includes('Resilience') || ep.title.includes('Fail'));
      } else if (lower.includes('relationship') || lower.includes('sister') || lower.includes('love') || lower.includes('family')) {
        matchedEps = EPISODES.filter(ep => ep.category === 'Relationships' || ep.keyThemes.includes('Sisterhood'));
      } else if (lower.includes('entrepreneur') || lower.includes('business') || lower.includes('success') || lower.includes('money')) {
        matchedEps = EPISODES.filter(ep => ep.category === 'Success' || ep.keyThemes.includes('Entrepreneurship'));
      } else {
        matchedEps = EPISODES.slice(0, 2);
      }

      const botReply = {
        sender: 'bot',
        text: `Based on your request regarding "${query}", here are the most powerful #ABtalks conversations you should watch:`,
        recommendations: matchedEps
      };

      setMessages(prev => [...prev, botReply]);
    }, 600);
  };

  return (
    <>
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="ai-widget-trigger"
        aria-label="Ask AB AI Companion"
      >
        <Sparkles size={18} />
        <span>ASK AB AI</span>
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="ai-chat-box">
          {/* Header */}
          <div style={{
            padding: '1rem 1.2rem',
            background: 'var(--vanilla-card)',
            borderBottom: '1px solid var(--mocha-border)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontWeight: 800, color: 'var(--mocha-dark)', fontSize: '0.95rem' }}>
              <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'var(--berry-bliss)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Bot size={16} color="#fff" />
              </div>
              <span>ASK AB — DISCOVERY AI</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="icon-btn" style={{ width: '32px', height: '32px' }}>
              <X size={16} />
            </button>
          </div>

          {/* Message List */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {messages.map((msg, i) => (
              <div
                key={i}
                style={{
                  alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                  maxWidth: '85%',
                  background: msg.sender === 'user' ? 'var(--berry-bliss)' : 'var(--vanilla-card)',
                  color: msg.sender === 'user' ? '#fff' : 'var(--mocha-dark)',
                  padding: '0.8rem 1rem',
                  borderRadius: '16px',
                  fontSize: '0.88rem',
                  lineHeight: 1.5,
                  boxShadow: 'var(--shadow-card)',
                  border: msg.sender === 'user' ? 'none' : '1px solid var(--mocha-border)'
                }}
              >
                <div>{msg.text}</div>
                {/* Recommendations */}
                {msg.recommendations && msg.recommendations.length > 0 && (
                  <div style={{ marginTop: '0.8rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {msg.recommendations.map(ep => (
                      <Link
                        key={ep.id}
                        to={`/episodes/${ep.id}`}
                        onClick={() => setIsOpen(false)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.6rem',
                          background: 'var(--vanilla-light)',
                          padding: '0.5rem 0.8rem',
                          borderRadius: '8px',
                          border: '1px solid var(--icy-mint)',
                          textDecoration: 'none',
                          color: 'var(--mocha-dark)'
                        }}
                      >
                        <Play size={14} color="var(--berry-bliss)" />
                        <span style={{ fontWeight: 700, fontSize: '0.82rem' }}>{ep.title}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Quick Prompt Chips */}
          <div style={{ padding: '0.5rem 1rem', background: 'rgba(211,165,136,0.12)', display: 'flex', gap: '0.4rem', overflowX: 'auto', borderTop: '1px solid var(--mocha-border)' }}>
            {quickPrompts.map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(prompt)}
                style={{
                  whiteSpace: 'nowrap',
                  fontSize: '0.72rem',
                  background: 'var(--vanilla-light)',
                  border: '1px solid var(--mocha-border)',
                  color: 'var(--mocha-text)',
                  padding: '0.3rem 0.6rem',
                  borderRadius: '12px',
                  cursor: 'pointer',
                  fontWeight: 600
                }}
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
            style={{
              padding: '0.8rem 1rem',
              background: 'var(--vanilla-light)',
              borderTop: '1px solid var(--mocha-border)',
              display: 'flex',
              gap: '0.6rem'
            }}
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about episodes, guests, topics..."
              style={{
                flex: 1,
                background: 'var(--vanilla-card)',
                border: '1px solid var(--mocha-border)',
                borderRadius: 'var(--radius-full)',
                padding: '0.5rem 1rem',
                color: 'var(--mocha-dark)',
                fontSize: '0.85rem'
              }}
            />
            <button
              type="submit"
              className="icon-btn"
              style={{ background: 'var(--berry-bliss)', borderColor: 'var(--berry-bliss)', color: '#fff', width: '36px', height: '36px' }}
            >
              <Send size={14} />
            </button>
          </form>
        </div>
      )}
    </>
  );
};
