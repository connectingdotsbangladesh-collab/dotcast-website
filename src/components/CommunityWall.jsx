import { useState, useEffect } from 'react';
import { MessageSquarePlus, BadgeCheck, X, Send } from 'lucide-react';

const INITIAL_NOTES = [
  {
    id: 1,
    name: 'Tahmid Hasan',
    handle: '@tahmid_builds',
    time: '2h ago',
    text: 'EP. 01 on ethical branding completely changed how I price my freelance design retainers. Zero fluff, pure execution.',
  },
  {
    id: 2,
    name: 'Nusrat Jahan',
    handle: '@nusrat_ux',
    time: '5h ago',
    text: 'Finally a video podcast from Dhaka that asks real, uncomfortable business questions instead of generic motivational quotes.',
  },
  {
    id: 3,
    name: 'Rafiqul Islam',
    handle: '@rafiq_d2c',
    time: '1d ago',
    text: 'The D2C logistics breakdown in EP. 05 saved us thousands in COD return losses. Subscribed on YouTube!',
  },
  {
    id: 4,
    name: 'Farhana Akter',
    handle: '@farhana_ai',
    time: '2d ago',
    text: 'Love the chapters & key takeaways inside every episode hub. Makes re-visiting insights effortless.',
  },
  {
    id: 5,
    name: 'Sadman Sakib',
    handle: '@sadman_dev',
    time: '3d ago',
    text: 'EP. 02 inspired me and two friends from uni to actually ship our AI tool instead of overthinking for 6 months.',
  },
  {
    id: 6,
    name: 'Mehedi Miraz',
    handle: '@mehedi_media',
    time: '4d ago',
    text: 'The studio lighting, audio clarity, and pacing on dotcast Shorts are world-class. Keep raising the bar!',
  },
];

export default function CommunityWall({ lang }) {
  const [notes, setNotes] = useState(INITIAL_NOTES);
  const [modalOpen, setModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [handle, setHandle] = useState('');
  const [text, setText] = useState('');

  useEffect(() => {
    if (!modalOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setModalOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modalOpen]);

  const handlePost = (e) => {
    e.preventDefault();
    if (!name.trim() || !text.trim()) return;
    const cleanHandle = handle.trim()
      ? handle.startsWith('@')
        ? handle.trim()
        : `@${handle.trim()}`
      : `@${name.toLowerCase().replace(/\s+/g, '_')}`;

    setNotes([
      {
        id: Date.now(),
        name: name.trim(),
        handle: cleanHandle,
        time: 'Just now',
        text: text.trim(),
      },
      ...notes,
    ]);
    setName('');
    setHandle('');
    setText('');
    setModalOpen(false);
  };

  return (
    <section
      id="community"
      style={{
        padding: '96px 0',
        background: '#050505',
        position: 'relative',
        zIndex: 1,
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: 20,
            marginBottom: 40,
          }}
        >
          <div>
            <div className="eyebrow" style={{ marginBottom: 10 }}>
              {lang === 'bn' ? 'লিসেনার কমিউনিটি' : 'THE DOTCAST COMMUNITY WALL'}
            </div>
            <h2 style={{ fontSize: 'clamp(1.8rem, 3.4vw, 2.7rem)', marginBottom: 8 }}>
              <span className="text-gradient-lime">
                {lang === 'bn' ? 'দর্শকদের ভালোবাসা ও মতামত' : 'Voices From the Community'}
              </span>
            </h2>
            <p style={{ color: '#9CA3AF' }}>
              {lang === 'bn'
                ? 'ডট কাস্ট নিয়ে আমাদের শ্রোতা ও বিল্ডারদের অভিজ্ঞতা।'
                : 'A live wall of notes, takeaways, and thoughts from our listeners.'}
            </p>
          </div>

          <button onClick={() => setModalOpen(true)} className="btn-lime">
            <MessageSquarePlus size={17} />
            {lang === 'bn' ? 'আপনার মতামত লিখুন' : 'Leave a Note'}
          </button>
        </div>

        {/* Masonry Wall */}
        <div className="community-masonry">
          {notes.map((n) => (
            <div
              key={n.id}
              className="lux-card community-card"
              style={{
                padding: 22,
                borderRadius: 20,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div
                    style={{
                      width: 38,
                      height: 38,
                      borderRadius: '50%',
                      background: '#A3E635',
                      color: '#050505',
                      fontWeight: 800,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '0.9rem',
                    }}
                  >
                    {n.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontWeight: 700, fontSize: '0.92rem' }}>
                      {n.name}
                      <BadgeCheck size={15} color="#A3E635" />
                    </div>
                    <div style={{ fontSize: '0.78rem', color: '#6B7280' }}>{n.handle}</div>
                  </div>
                </div>
                <span style={{ fontSize: '0.75rem', color: '#6B7280' }}>{n.time}</span>
              </div>
              <p style={{ color: '#D1D5DB', fontSize: '0.92rem', lineHeight: 1.6 }}>{n.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Leave a Note Modal */}
      {modalOpen && (
        <div
          onClick={() => setModalOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 120,
            background: 'rgba(0,0,0,0.85)',
            backdropFilter: 'blur(10px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 16,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="lux-card"
            style={{ width: '100%', maxWidth: 480, padding: 28, position: 'relative', background: '#0a0a0a' }}
          >
            <button
              onClick={() => setModalOpen(false)}
              aria-label="Close modal"
              style={{
                position: 'absolute',
                top: 18,
                right: 18,
                background: 'rgba(255,255,255,0.08)',
                border: 'none',
                color: '#fff',
                width: 34,
                height: 34,
                borderRadius: '50%',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <X size={16} />
            </button>
            <h3 style={{ fontSize: '1.35rem', marginBottom: 6 }}>Share Your Thoughts</h3>
            <p style={{ color: '#9CA3AF', fontSize: '0.88rem', marginBottom: 20 }}>
              Pin your favorite takeaway or message to the dotcast community wall.
            </p>
            <form onSubmit={handlePost} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <input
                type="text"
                required
                placeholder="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={modalInput}
              />
              <input
                type="text"
                placeholder="Handle (Optional, e.g. @rahim)"
                value={handle}
                onChange={(e) => setHandle(e.target.value)}
                style={modalInput}
              />
              <textarea
                rows={4}
                required
                placeholder="Your takeaway or note..."
                value={text}
                onChange={(e) => setText(e.target.value)}
                style={{ ...modalInput, resize: 'vertical' }}
              />
              <button type="submit" className="btn-lime" style={{ width: '100%' }}>
                <Send size={15} /> Post to Community Wall
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}

const modalInput = {
  width: '100%',
  padding: '12px 15px',
  borderRadius: 12,
  background: '#050505',
  border: '1px solid rgba(255,255,255,0.14)',
  color: '#FFFFFF',
  fontSize: '0.92rem',
  outline: 'none',
  fontFamily: 'inherit',
};
