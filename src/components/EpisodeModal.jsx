import { useState, useEffect } from 'react';
import {
  X,
  ExternalLink,
  CheckCircle2,
  Clock,
  Quote,
  Copy,
  Check,
  Sparkles,
} from 'lucide-react';

export default function EpisodeModal({ episode, onClose, lang }) {
  const [activeTab, setActiveTab] = useState('takeaways');
  const [copied, setCopied] = useState(false);

  // Reset tab & copy state whenever switching to a different episode
  useEffect(() => {
    setActiveTab('takeaways');
    setCopied(false);
  }, [episode?.id]);

  useEffect(() => {
    if (!episode) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [episode, onClose]);

  if (!episode) return null;

  const copyQuote = async () => {
    const quoteText = `"${episode.quote}" — dotcast (${episode.number})`;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(quoteText);
      } else {
        const ta = document.createElement('textarea');
        ta.value = quoteText;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
    } catch {
      // Clipboard API may be blocked in some contexts; still provide visual feedback
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100,
        background: 'rgba(0, 0, 0, 0.88)',
        backdropFilter: 'blur(12px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
        overflowY: 'auto',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="lux-card"
        style={{
          width: '100%',
          maxWidth: 900,
          maxHeight: '92vh',
          overflowY: 'auto',
          overflowX: 'hidden',
          padding: 'clamp(18px, 3vw, 28px)',
          position: 'relative',
          background: '#0a0a0a',
          border: '1px solid rgba(163, 230, 53, 0.35)',
        }}
      >
        <button
          onClick={onClose}
          aria-label="Close modal"
          style={{
            position: 'absolute',
            top: 16,
            right: 16,
            background: 'rgba(255,255,255,0.1)',
            border: 'none',
            color: '#FFFFFF',
            width: 36,
            height: 36,
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            zIndex: 2,
          }}
        >
          <X size={18} />
        </button>

        {/* Header Badges (paddingRight prevents overlap with Close button on 390px mobile) */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            marginBottom: 10,
            flexWrap: 'wrap',
            paddingRight: 46,
          }}
        >
          <span
            style={{
              background: '#A3E635',
              color: '#050505',
              fontWeight: 800,
              fontSize: '0.74rem',
              padding: '3px 10px',
              borderRadius: 999,
            }}
          >
            {episode.number}
          </span>
          <span style={{ color: '#9CA3AF', fontSize: '0.82rem' }}>{episode.category}</span>
          <span style={{ color: '#4B5563' }}>•</span>
          <span style={{ color: '#9CA3AF', fontSize: '0.82rem' }}>{episode.duration}</span>
        </div>

        <h2 style={{ fontSize: 'clamp(1.2rem, 2.5vw, 1.65rem)', lineHeight: 1.3, marginBottom: 16, paddingRight: 38 }}>
          {lang === 'bn' ? episode.titleBn : episode.title}
        </h2>

        {/* REAL EMBEDDED YOUTUBE VIDEO PLAYER */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            paddingBottom: '56.25%',
            borderRadius: 16,
            overflow: 'hidden',
            background: '#000000',
            border: '1px solid rgba(255,255,255,0.12)',
            marginBottom: 18,
          }}
        >
          <iframe
            src={`https://www.youtube.com/embed/${episode.youtubeId}?rel=0`}
            title={episode.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              border: 'none',
            }}
          />
        </div>

        {/* Direct Platform Links */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 22 }}>
          <a
            href={episode.youtubeUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-lime"
            style={{ padding: '9px 18px', fontSize: '0.84rem' }}
          >
            Open on YouTube <ExternalLink size={14} />
          </a>
          <a
            href={episode.facebookUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-outline"
            style={{ padding: '9px 18px', fontSize: '0.84rem' }}
          >
            Watch on Facebook <ExternalLink size={14} />
          </a>
        </div>

        {/* Tabs (flexWrap prevents clipping on narrow 390px mobile screens) */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 8,
            marginBottom: 16,
            borderBottom: '1px solid rgba(255,255,255,0.08)',
            paddingBottom: 12,
          }}
        >
          {[
            { id: 'takeaways', label: 'Key Takeaways', icon: Sparkles },
            { id: 'chapters', label: 'Chapters', icon: Clock },
            { id: 'quote', label: 'Shareable Quote', icon: Quote },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '8px 14px',
                  borderRadius: 999,
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '0.84rem',
                  fontWeight: 600,
                  background: active ? 'rgba(163, 230, 53, 0.18)' : 'transparent',
                  color: active ? '#A3E635' : '#9CA3AF',
                }}
              >
                <Icon size={15} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {activeTab === 'takeaways' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {episode.takeaways.map((item, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 12,
                  background: 'rgba(255,255,255,0.03)',
                  padding: '12px 16px',
                  borderRadius: 12,
                  border: '1px solid rgba(255,255,255,0.06)',
                }}
              >
                <CheckCircle2 size={18} color="#A3E635" style={{ flexShrink: 0, marginTop: 2 }} />
                <span style={{ color: '#E5E7EB', fontSize: '0.94rem', lineHeight: 1.55 }}>{item}</span>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'chapters' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {episode.chapters.map((ch, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  background: 'rgba(255,255,255,0.03)',
                  padding: '12px 16px',
                  borderRadius: 12,
                  border: '1px solid rgba(255,255,255,0.06)',
                }}
              >
                <span style={{ color: '#A3E635', fontWeight: 700, fontFamily: 'Space Grotesk' }}>{ch.time}</span>
                <span style={{ fontSize: '0.94rem', color: '#F3F4F6' }}>{ch.label}</span>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'quote' && (
          <div
            style={{
              background: 'rgba(163, 230, 53, 0.06)',
              border: '1px solid rgba(163, 230, 53, 0.25)',
              borderRadius: 16,
              padding: 24,
              textAlign: 'center',
            }}
          >
            <Quote size={26} color="#A3E635" style={{ marginBottom: 10 }} />
            <p style={{ fontSize: '1.12rem', fontWeight: 600, lineHeight: 1.55, color: '#FFFFFF', marginBottom: 12 }}>
              “{episode.quote}”
            </p>
            <p style={{ color: '#9CA3AF', fontSize: '0.86rem', marginBottom: 16 }}>
              — <strong style={{ color: '#A3E635' }}>dotcast</strong> ({episode.number})
            </p>
            <button onClick={copyQuote} className="btn-outline" style={{ fontSize: '0.84rem', padding: '9px 18px' }}>
              {copied ? <Check size={15} color="#A3E635" /> : <Copy size={15} />}
              {copied ? 'Copied to Clipboard!' : 'Copy Shareable Quote'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
