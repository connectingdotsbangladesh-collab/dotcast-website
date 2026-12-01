import { useState, useEffect } from 'react';
import {
  X,
  Play,
  Pause,
  ExternalLink,
  CheckCircle2,
  Clock,
  Quote,
  Copy,
  Check,
  Sparkles,
} from 'lucide-react';
import { YOUTUBE_CHANNEL_URL } from '../data/episodes';

export default function EpisodeModal({ episode, onClose, onPlayChange, isPlayingGlobal, lang }) {
  const [activeTab, setActiveTab] = useState('takeaways');
  const [progress, setProgress] = useState(18);
  const [speed, setSpeed] = useState('1x');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!episode) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [episode, onClose]);

  useEffect(() => {
    if (!isPlayingGlobal) return;
    const interval = setInterval(() => {
      setProgress((p) => (p >= 100 ? 0 : p + 0.4));
    }, 500);
    return () => clearInterval(interval);
  }, [isPlayingGlobal]);

  if (!episode) return null;

  const speeds = ['1x', '1.25x', '1.5x', '2x'];
  const cycleSpeed = () => {
    const next = speeds[(speeds.indexOf(speed) + 1) % speeds.length];
    setSpeed(next);
  };

  const copyQuote = () => {
    navigator.clipboard?.writeText(`"${episode.quote}" — ${episode.guest} on dotcast (${episode.number})`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100,
        background: 'rgba(0, 10, 22, 0.85)',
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
        className="glass-card"
        style={{
          width: '100%',
          maxWidth: 880,
          maxHeight: '92vh',
          overflowY: 'auto',
          padding: 28,
          position: 'relative',
          border: '1px solid rgba(163, 230, 53, 0.3)',
        }}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close modal"
          style={{
            position: 'absolute',
            top: 20,
            right: 20,
            background: 'rgba(255,255,255,0.08)',
            border: 'none',
            color: '#F8FAFC',
            width: 36,
            height: 36,
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          <X size={18} />
        </button>

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12, flexWrap: 'wrap' }}>
          <span
            style={{
              background: 'rgba(163, 230, 53, 0.15)',
              color: '#A3E635',
              fontWeight: 700,
              fontSize: '0.75rem',
              padding: '4px 10px',
              borderRadius: 999,
            }}
          >
            {episode.number}
          </span>
          <span style={{ color: '#94A3B8', fontSize: '0.82rem' }}>{episode.category}</span>
          <span style={{ color: '#64748B' }}>•</span>
          <span style={{ color: '#94A3B8', fontSize: '0.82rem' }}>{episode.duration}</span>
          <span style={{ color: '#64748B' }}>•</span>
          <span style={{ color: '#94A3B8', fontSize: '0.82rem' }}>{episode.views}</span>
        </div>

        <h2 style={{ fontSize: '1.65rem', lineHeight: 1.25, marginBottom: 8, paddingRight: 36 }}>
          {lang === 'bn' ? episode.titleBn : episode.title}
        </h2>
        <p style={{ color: '#94A3B8', fontSize: '0.95rem', marginBottom: 20 }}>
          Featuring <strong style={{ color: '#F8FAFC' }}>{episode.guest}</strong> — {episode.guestRole}
        </p>

        {/* Studio Video / Audio Player */}
        <div
          style={{
            background: 'linear-gradient(135deg, #002B54 0%, #001022 100%)',
            borderRadius: 16,
            padding: 22,
            border: '1px solid rgba(255,255,255,0.1)',
            marginBottom: 24,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 16,
              flexWrap: 'wrap',
              marginBottom: 18,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <button
                onClick={() => onPlayChange(episode)}
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: '50%',
                  background: '#A3E635',
                  color: '#001830',
                  border: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  boxShadow: '0 0 24px rgba(163, 230, 53, 0.45)',
                }}
              >
                {isPlayingGlobal ? <Pause size={22} fill="#001830" /> : <Play size={22} fill="#001830" />}
              </button>
              <div>
                <div style={{ fontSize: '0.8rem', color: '#A3E635', fontWeight: 700, letterSpacing: '0.05em' }}>
                  {isPlayingGlobal ? 'NOW STREAMING PREVIEW' : 'DOTCAST STUDIO PLAYER'}
                </div>
                <div style={{ fontSize: '0.95rem', fontWeight: 600, color: '#F8FAFC' }}>
                  {episode.guest} • {episode.number}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <button
                onClick={cycleSpeed}
                style={{
                  background: 'rgba(255,255,255,0.08)',
                  color: '#F8FAFC',
                  border: '1px solid rgba(255,255,255,0.15)',
                  borderRadius: 8,
                  padding: '6px 12px',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                {speed}
              </button>
              <a
                href={episode.facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-lime"
                style={{ padding: '8px 16px', fontSize: '0.82rem' }}
              >
                Facebook <ExternalLink size={14} />
              </a>
              <a
                href={YOUTUBE_CHANNEL_URL}
                target="_blank"
                rel="noreferrer"
                className="btn-outline"
                style={{ padding: '8px 14px', fontSize: '0.82rem' }}
              >
                YouTube <ExternalLink size={14} />
              </a>
            </div>
          </div>

          {/* Animated Waveform & Scrubber */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, height: 34, marginBottom: 12 }}>
            {Array.from({ length: 42 }).map((_, idx) => (
              <div
                key={idx}
                style={{
                  flex: 1,
                  height: `${25 + ((idx * 17) % 70)}%`,
                  borderRadius: 99,
                  background:
                    (idx / 42) * 100 <= progress ? '#A3E635' : 'rgba(255,255,255,0.16)',
                  transition: 'background 0.2s ease',
                  animation: isPlayingGlobal ? `wave ${0.7 + (idx % 5) * 0.15}s ease-in-out infinite` : 'none',
                }}
              />
            ))}
          </div>

          <input
            type="range"
            min="0"
            max="100"
            value={progress}
            onChange={(e) => setProgress(Number(e.target.value))}
            style={{ width: '100%', accentColor: '#A3E635', cursor: 'pointer' }}
          />
        </div>

        {/* Content Tabs (Takeaways / Chapters / Quote) */}
        <div style={{ display: 'flex', gap: 10, marginBottom: 18, borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: 12 }}>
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
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  background: active ? 'rgba(163, 230, 53, 0.18)' : 'transparent',
                  color: active ? '#A3E635' : '#94A3B8',
                }}
              >
                <Icon size={15} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {activeTab === 'takeaways' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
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
                <span style={{ color: '#E2E8F0', fontSize: '0.94rem', lineHeight: 1.55 }}>{item}</span>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'chapters' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {episode.chapters.map((ch, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setProgress(Math.min(95, (idx + 1) * 22));
                  if (!isPlayingGlobal) onPlayChange(episode);
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  background: 'rgba(255,255,255,0.03)',
                  padding: '12px 16px',
                  borderRadius: 12,
                  border: '1px solid rgba(255,255,255,0.06)',
                  color: '#F8FAFC',
                  cursor: 'pointer',
                  textAlign: 'left',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span style={{ color: '#A3E635', fontWeight: 700, fontFamily: 'Space Grotesk' }}>{ch.time}</span>
                  <span style={{ fontSize: '0.94rem' }}>{ch.label}</span>
                </div>
                <Play size={14} color="#94A3B8" />
              </button>
            ))}
          </div>
        )}

        {activeTab === 'quote' && (
          <div
            style={{
              background: 'linear-gradient(135deg, rgba(0, 59, 102, 0.6), rgba(0, 20, 40, 0.9))',
              border: '1px solid rgba(163, 230, 53, 0.25)',
              borderRadius: 16,
              padding: 24,
              textAlign: 'center',
            }}
          >
            <Quote size={28} color="#A3E635" style={{ marginBottom: 12 }} />
            <p style={{ fontSize: '1.15rem', fontWeight: 600, lineHeight: 1.5, color: '#F8FAFC', marginBottom: 14 }}>
              “{episode.quote}”
            </p>
            <p style={{ color: '#94A3B8', fontSize: '0.88rem', marginBottom: 18 }}>
              — {episode.guest} on <strong style={{ color: '#A3E635' }}>dotcast</strong> ({episode.number})
            </p>
            <button onClick={copyQuote} className="btn-outline" style={{ fontSize: '0.85rem', padding: '9px 18px' }}>
              {copied ? <Check size={15} color="#A3E635" /> : <Copy size={15} />}
              {copied ? 'Copied to Clipboard!' : 'Copy Shareable Quote'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
