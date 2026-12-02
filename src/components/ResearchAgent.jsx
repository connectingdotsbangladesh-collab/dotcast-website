import { useState, useEffect } from 'react';
import { Bot, Sparkles, Terminal, RotateCcw, CheckCircle2, Cpu, Search } from 'lucide-react';

const THOUGHT_STEPS = [
  'Initializing dotcast Producer Context Engine...',
  'Scanning 40+ public interviews, founder memos & podcast transcripts...',
  'Filtering out generic PR talking points & surface-level questions...',
  'Synthesizing 4 high-leverage, unasked questions for the studio mic...',
];

export default function ResearchAgent({ lang }) {
  const [prompt, setPrompt] = useState(
    'Research Bangladesh’s rising tech founders: unasked questions & overlooked angles.'
  );
  const [status, setStatus] = useState('idle'); // idle | running | done
  const [stepIdx, setStepIdx] = useState(0);

  useEffect(() => {
    if (status !== 'running') return;
    if (stepIdx < THOUGHT_STEPS.length) {
      const timer = setTimeout(() => setStepIdx((s) => s + 1), 650);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => setStatus('done'), 400);
      return () => clearTimeout(timer);
    }
  }, [status, stepIdx]);

  const handleDeploy = () => {
    if (!prompt.trim()) return;
    setStepIdx(0);
    setStatus('running');
  };

  return (
    <section
      id="research-agent"
      style={{
        padding: '96px 0',
        background: 'linear-gradient(180deg, #111111 0%, #050505 100%)',
        position: 'relative',
        zIndex: 1,
      }}
    >
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 42 }}>
          <div className="eyebrow" style={{ marginBottom: 10 }}>
            {lang === 'bn' ? 'স্টুডিও ইন্টেলিজেন্স • [ID: AGT-049]' : 'ELEVATING THE 1% • [ID: AGT-049]'}
          </div>
          <h2 style={{ fontSize: 'clamp(1.9rem, 3.6vw, 2.8rem)', marginBottom: 12 }}>
            {lang === 'bn' ? 'ডট কাস্ট ' : 'Meet Your '}
            <span className="text-gradient-lime">
              {lang === 'bn' ? 'গেস্ট রিসার্চ এজেন্ট' : 'Custom Guest Research Agent'}
            </span>
          </h2>
          <p style={{ color: '#9CA3AF', maxWidth: 620, margin: '0 auto', lineHeight: 1.6 }}>
            {lang === 'bn'
              ? 'প্রতিটি এপিসোডের আগে অতিথির অজানা গল্প ও গভীর প্রশ্ন খুঁজে বের করতে আমাদের এআই প্রোডিউসার অ্যাসিস্ট্যান্ট।'
              : 'Every great podcast starts with questions nobody else dared to ask. Test the studio research terminal below.'}
          </p>
        </div>

        {/* Gold/Lime Bordered Container (rajshamani.org style) */}
        <div
          style={{
            borderRadius: 28,
            padding: 1,
            background: 'linear-gradient(180deg, rgba(163, 230, 53, 0.75) 0%, rgba(255, 255, 255, 0.08) 100%)',
            position: 'relative',
          }}
        >
          <div
            style={{
              background: '#0a0a0a',
              borderRadius: 27,
              padding: 'clamp(22px, 4vw, 40px)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Ambient Lime Glow */}
            <div
              style={{
                position: 'absolute',
                top: -80,
                right: -80,
                width: 260,
                height: 260,
                borderRadius: '50%',
                background: 'rgba(163, 230, 53, 0.14)',
                filter: 'blur(90px)',
                pointerEvents: 'none',
              }}
            />

            {/* Header Row */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 14, marginBottom: 24 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 12,
                    background: 'rgba(163, 230, 53, 0.14)',
                    border: '1px solid rgba(163, 230, 53, 0.35)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#A3E635',
                  }}
                >
                  <Bot size={22} />
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '1.05rem', color: '#FFFFFF' }}>
                    Deep Research Agent
                  </div>
                  <div style={{ fontSize: '0.78rem', color: '#9CA3AF', fontFamily: 'monospace' }}>
                    PRODUCER DOSSIER ENGINE • READY
                  </div>
                </div>
              </div>

              {status !== 'idle' && (
                <button
                  onClick={() => setStatus('idle')}
                  className="btn-outline"
                  style={{ padding: '7px 14px', fontSize: '0.8rem' }}
                >
                  <RotateCcw size={14} /> Reset Terminal
                </button>
              )}
            </div>

            {/* 2-Column Capability Cards */}
            <div className="grid-2" style={{ marginBottom: 24 }}>
              <div
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: 16,
                  padding: 18,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#A3E635', fontWeight: 700, fontSize: '0.88rem', marginBottom: 6 }}>
                  <Cpu size={16} /> Deep Context Architecture
                </div>
                <p style={{ color: '#9CA3AF', fontSize: '0.86rem', lineHeight: 1.55 }}>
                  Maps every guest’s contrarian bets, silent failures, and turning points before they sit across the mic.
                </p>
              </div>
              <div
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: 16,
                  padding: 18,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#A3E635', fontWeight: 700, fontSize: '0.88rem', marginBottom: 6 }}>
                  <Search size={16} /> Unasked Questions Module
                </div>
                <p style={{ color: '#9CA3AF', fontSize: '0.86rem', lineHeight: 1.55 }}>
                  Eliminates repetitive surface-level prompts to unlock stories audiences have never heard before.
                </p>
              </div>
            </div>

            {/* Prompt Box OR Live Terminal */}
            {status === 'idle' ? (
              <div
                style={{
                  background: '#050505',
                  border: '1px solid rgba(255,255,255,0.12)',
                  borderRadius: 16,
                  padding: 16,
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 12,
                  alignItems: 'center',
                }}
              >
                <Terminal size={18} color="#A3E635" style={{ flexShrink: 0 }} />
                <input
                  type="text"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  style={{
                    flex: 1,
                    minWidth: 220,
                    background: 'transparent',
                    border: 'none',
                    color: '#FFFFFF',
                    fontSize: '0.94rem',
                    fontFamily: 'monospace',
                    outline: 'none',
                  }}
                />
                <button onClick={handleDeploy} className="btn-lime" style={{ padding: '10px 20px', fontSize: '0.86rem' }}>
                  <Sparkles size={15} /> Deploy Agent
                </button>
              </div>
            ) : (
              <div
                style={{
                  background: '#050505',
                  border: '1px solid rgba(163, 230, 53, 0.3)',
                  borderRadius: 16,
                  overflow: 'hidden',
                  fontFamily: 'monospace',
                }}
              >
                {/* macOS Terminal Header */}
                <div
                  style={{
                    background: '#141414',
                    padding: '10px 16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    borderBottom: '1px solid rgba(255,255,255,0.08)',
                  }}
                >
                  <div style={{ display: 'flex', gap: 7 }}>
                    <span style={{ width: 11, height: 11, borderRadius: '50%', background: '#EF4444' }} />
                    <span style={{ width: 11, height: 11, borderRadius: '50%', background: '#F59E0B' }} />
                    <span style={{ width: 11, height: 11, borderRadius: '50%', background: '#10B981' }} />
                  </div>
                  <div style={{ fontSize: '0.75rem', color: status === 'done' ? '#A3E635' : '#FACC15' }}>
                    {status === 'done' ? '● Completed' : '● Running Background Analysis...'}
                  </div>
                </div>

                {/* Terminal Body */}
                <div style={{ padding: 20, fontSize: '0.84rem', lineHeight: 1.65 }}>
                  <div style={{ color: '#A3E635', marginBottom: 12 }}>
                    dotcast-admin@studio:~$ deploy --agent "Deep Research" --target "{prompt}"
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 16 }}>
                    {THOUGHT_STEPS.slice(0, stepIdx).map((step, idx) => (
                      <div key={idx} style={{ color: '#9CA3AF', display: 'flex', alignItems: 'center', gap: 8 }}>
                        <CheckCircle2 size={14} color="#A3E635" />
                        <span>[Node 0{idx + 1}] {step}</span>
                      </div>
                    ))}
                  </div>

                  {status === 'done' && (
                    <div
                      style={{
                        borderTop: '1px solid rgba(255,255,255,0.1)',
                        paddingTop: 16,
                        color: '#E5E7EB',
                      }}
                    >
                      <div style={{ color: '#A3E635', fontWeight: 700, marginBottom: 10 }}>
                        ▶ PRODUCER DOSSIER GENERATED FOR: “{prompt}”
                      </div>
                      <div className="grid-2" style={{ gap: 14, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                        <div style={{ background: 'rgba(255,255,255,0.03)', padding: 14, borderRadius: 12 }}>
                          <div style={{ color: '#A3E635', fontSize: '0.74rem', fontWeight: 700, marginBottom: 4 }}>
                            01 • CONTRARIAN ANGLE
                          </div>
                          <div style={{ fontSize: '0.86rem', color: '#D1D5DB' }}>
                            Challenge the mainstream narrative around “{prompt.slice(0, 48)}{prompt.length > 48 ? '...' : ''}” by asking what conventional advice fails in practice.
                          </div>
                        </div>
                        <div style={{ background: 'rgba(255,255,255,0.03)', padding: 14, borderRadius: 12 }}>
                          <div style={{ color: '#A3E635', fontSize: '0.74rem', fontWeight: 700, marginBottom: 4 }}>
                            02 • UNASKED STUDIO QUESTION
                          </div>
                          <div style={{ fontSize: '0.86rem', color: '#D1D5DB' }}>
                            “What was the exact moment you realized the standard playbook for {prompt.split(' ').slice(0, 4).join(' ')} was broken?”
                          </div>
                        </div>
                        <div style={{ background: 'rgba(255,255,255,0.03)', padding: 14, borderRadius: 12 }}>
                          <div style={{ color: '#A3E635', fontSize: '0.74rem', fontWeight: 700, marginBottom: 4 }}>
                            03 • HARD NUMBERS & PROOF
                          </div>
                          <div style={{ fontSize: '0.86rem', color: '#D1D5DB' }}>
                            Request concrete unit economics, timeline milestones, and first-principles trade-offs rather than broad motivation.
                          </div>
                        </div>
                        <div style={{ background: 'rgba(255,255,255,0.03)', padding: 14, borderRadius: 12 }}>
                          <div style={{ color: '#A3E635', fontSize: '0.74rem', fontWeight: 700, marginBottom: 4 }}>
                            04 • ACTIONABLE PLAYBOOK HOOK
                          </div>
                          <div style={{ fontSize: '0.86rem', color: '#D1D5DB' }}>
                            Close with a 7-day execution checklist listeners can apply immediately after watching the episode.
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
