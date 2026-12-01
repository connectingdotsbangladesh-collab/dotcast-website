import { useState, useMemo } from 'react';
import {
  Play,
  Pause,
  Search,
  ExternalLink,
  Sparkles,
  BookOpen,
  Send,
  CheckCircle2,
  Mic,
  Video,
  Radio,
  Headphones,
  Globe,
  ArrowUpRight,
  Clock,
  Eye,
  X,
} from 'lucide-react';
import Navbar, { DotcastLogo } from './components/Navbar';
import DotCanvas from './components/DotCanvas';
import EpisodeModal from './components/EpisodeModal';
import {
  EPISODES,
  CLIPS,
  JOURNAL_POSTS,
  PLAYBOOKS,
  CATEGORIES,
  TRANSLATIONS,
  FACEBOOK_PAGE_URL,
  YOUTUBE_CHANNEL_URL,
} from './data/episodes';

export default function App() {
  const [lang, setLang] = useState('en');
  const t = TRANSLATIONS[lang];

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedEpisode, setSelectedEpisode] = useState(null);
  const [playingEpisode, setPlayingEpisode] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // Playbook & Journal preview state
  const [activePlaybook, setActivePlaybook] = useState(null);
  const [activeJournal, setActiveJournal] = useState(null);

  // Guest / Sponsor form state
  const [formTab, setFormTab] = useState('guest');
  const [formData, setFormData] = useState({ name: '', target: '', reason: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Newsletter state
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const featuredEpisode = EPISODES.find((ep) => ep.featured) || EPISODES[0];

  const filteredEpisodes = useMemo(() => {
    return EPISODES.filter((ep) => {
      const matchesCat = selectedCategory === 'All' || ep.category === selectedCategory;
      const q = searchQuery.toLowerCase();
      const matchesQuery =
        !q ||
        ep.title.toLowerCase().includes(q) ||
        ep.titleBn.toLowerCase().includes(q) ||
        ep.guest.toLowerCase().includes(q) ||
        ep.hook.toLowerCase().includes(q) ||
        ep.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [searchQuery, selectedCategory]);

  const handlePlayToggle = (episode) => {
    if (playingEpisode?.id === episode.id) {
      setIsPlaying(!isPlaying);
    } else {
      setPlayingEpisode(episode);
      setIsPlaying(true);
    }
  };

  const handleGuestSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.target) return;
    setFormSubmitted(true);
    setFormData({ name: '', target: '', reason: '' });
    setTimeout(() => setFormSubmitted(false), 5000);
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail('');
  };

  const marqueeTopics = [
    'Business & Strategy',
    'Youth Empowerment',
    'Ethical Branding',
    'Creator Economy',
    'Tech & AI',
    'Founder Playbooks',
    'High-Agency Mindset',
    'dotcast Originals',
  ];

  return (
    <div style={{ minHeight: '100vh', position: 'relative' }}>
      <Navbar lang={lang} setLang={setLang} t={t} />

      {/* HERO SECTION */}
      <section style={{ position: 'relative', overflow: 'hidden', padding: '72px 0 84px' }}>
        <DotCanvas />

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="hero-grid">
            {/* Left Copy */}
            <div>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '7px 14px',
                  borderRadius: 999,
                  background: 'rgba(163, 230, 53, 0.1)',
                  border: '1px solid rgba(163, 230, 53, 0.28)',
                  color: '#A3E635',
                  fontSize: '0.76rem',
                  fontWeight: 700,
                  letterSpacing: '0.06em',
                  marginBottom: 22,
                }}
              >
                <span className="live-dot" />
                {t.hero.badge}
              </div>

              <h1
                style={{
                  fontSize: 'clamp(2.25rem, 4.6vw, 3.65rem)',
                  lineHeight: 1.12,
                  fontWeight: 700,
                  marginBottom: 20,
                  color: '#FFFFFF',
                }}
              >
                {t.hero.titleStart}
                <span
                  style={{
                    color: '#A3E635',
                    textShadow: '0 0 32px rgba(163, 230, 53, 0.25)',
                  }}
                >
                  {t.hero.titleHighlight}
                </span>
                {t.hero.titleEnd}
              </h1>

              <p
                style={{
                  color: '#CBD5E1',
                  fontSize: '1.08rem',
                  lineHeight: 1.65,
                  maxWidth: 580,
                  marginBottom: 30,
                }}
              >
                {t.hero.subtitle}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, marginBottom: 36 }}>
                <button onClick={() => setSelectedEpisode(featuredEpisode)} className="btn-lime">
                  <Play size={17} fill="#001830" />
                  {t.hero.ctaPrimary}
                </button>
                <a
                  href={YOUTUBE_CHANNEL_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline"
                >
                  <Video size={17} />
                  {t.hero.ctaSecondary}
                </a>
              </div>

              {/* Platform Strip */}
              <div>
                <div
                  style={{
                    fontSize: '0.78rem',
                    color: '#94A3B8',
                    fontWeight: 600,
                    marginBottom: 12,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                  }}
                >
                  {t.hero.listenOn}
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  {[
                    { name: 'Facebook Video', icon: Globe, href: FACEBOOK_PAGE_URL, primary: true },
                    { name: 'YouTube', icon: Video, href: YOUTUBE_CHANNEL_URL, primary: true },
                    { name: 'Spotify', icon: Radio, href: '#episodes' },
                    { name: 'Apple Podcasts', icon: Headphones, href: '#episodes' },
                  ].map((plat) => {
                    const Icon = plat.icon;
                    return (
                      <a
                        key={plat.name}
                        href={plat.href}
                        target={plat.href.startsWith('http') ? '_blank' : undefined}
                        rel={plat.href.startsWith('http') ? 'noreferrer' : undefined}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 8,
                          padding: '8px 14px',
                          borderRadius: 10,
                          background: plat.primary
                            ? 'rgba(163, 230, 53, 0.12)'
                            : 'rgba(255, 255, 255, 0.04)',
                          border: plat.primary
                            ? '1px solid rgba(163, 230, 53, 0.35)'
                            : '1px solid rgba(255, 255, 255, 0.08)',
                          color: plat.primary ? '#A3E635' : '#E2E8F0',
                          textDecoration: 'none',
                          fontSize: '0.84rem',
                          fontWeight: 600,
                        }}
                      >
                        <Icon size={15} />
                        {plat.name}
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Featured Episode Spotlight */}
            <div
              className="glass-card"
              style={{
                padding: 24,
                position: 'relative',
                border: '1px solid rgba(163, 230, 53, 0.28)',
              }}
            >
              {/* Brand visual header with actual uploaded logo */}
              <div
                style={{
                  borderRadius: 14,
                  overflow: 'hidden',
                  position: 'relative',
                  marginBottom: 20,
                  background: '#00284D',
                  border: '1px solid rgba(255,255,255,0.1)',
                }}
              >
                <img
                  src="./dotcast-logo.jpg"
                  alt="dotcast Video Podcast"
                  style={{
                    width: '100%',
                    height: 210,
                    objectFit: 'cover',
                    display: 'block',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(180deg, rgba(0,20,40,0.15) 0%, rgba(0,18,36,0.92) 100%)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    padding: 16,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span
                      style={{
                        background: '#A3E635',
                        color: '#001830',
                        fontWeight: 800,
                        fontSize: '0.72rem',
                        padding: '4px 10px',
                        borderRadius: 999,
                        letterSpacing: '0.05em',
                      }}
                    >
                      {t.hero.featuredLabel} • {featuredEpisode.number}
                    </span>
                    <span
                      style={{
                        background: 'rgba(0, 18, 36, 0.75)',
                        color: '#F8FAFC',
                        fontSize: '0.76rem',
                        fontWeight: 600,
                        padding: '4px 10px',
                        borderRadius: 999,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 5,
                      }}
                    >
                      <Clock size={12} color="#A3E635" /> {featuredEpisode.duration}
                    </span>
                  </div>

                  {/* Animated Studio Bars */}
                  <div style={{ display: 'flex', alignItems: 'flex-end', gap: 4, height: 28 }}>
                    {[0.3, 0.65, 0.45, 0.9, 0.5, 0.8, 0.35, 0.7, 0.55, 0.95, 0.4, 0.6].map((d, i) => (
                      <div
                        key={i}
                        className="wave-bar"
                        style={{
                          animationDelay: `${i * 0.1}s`,
                          opacity: 0.9,
                          height: `${d * 100}%`,
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div style={{ fontSize: '0.8rem', color: '#A3E635', fontWeight: 700, marginBottom: 6 }}>
                {featuredEpisode.category.toUpperCase()} • {featuredEpisode.views}
              </div>
              <h3 style={{ fontSize: '1.25rem', lineHeight: 1.35, marginBottom: 10 }}>
                {lang === 'bn' ? featuredEpisode.titleBn : featuredEpisode.title}
              </h3>
              <p style={{ color: '#94A3B8', fontSize: '0.9rem', lineHeight: 1.55, marginBottom: 18 }}>
                {featuredEpisode.hook}
              </p>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
                <div>
                  <div style={{ fontSize: '0.86rem', fontWeight: 700, color: '#F8FAFC' }}>
                    {featuredEpisode.guest}
                  </div>
                  <div style={{ fontSize: '0.76rem', color: '#94A3B8' }}>{featuredEpisode.guestRole}</div>
                </div>
                <button
                  onClick={() => setSelectedEpisode(featuredEpisode)}
                  className="btn-lime"
                  style={{ padding: '10px 18px', fontSize: '0.85rem' }}
                >
                  {t.hero.watchNow}
                  <ArrowUpRight size={15} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* IMPACT METRICS BAR (Raj Shamani Style Authority Strip) */}
      <section
        style={{
          borderTop: '1px solid rgba(255,255,255,0.08)',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
          background: 'rgba(0, 22, 44, 0.65)',
          padding: '32px 0',
        }}
      >
        <div
          className="container"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: 24,
            textAlign: 'center',
          }}
        >
          {t.stats.map((st, idx) => (
            <div key={idx}>
              <div
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: 'clamp(1.8rem, 3vw, 2.4rem)',
                  fontWeight: 700,
                  color: '#A3E635',
                  lineHeight: 1.1,
                }}
              >
                {st.value}
              </div>
              <div style={{ color: '#94A3B8', fontSize: '0.86rem', fontWeight: 600, marginTop: 6 }}>
                {st.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PHILOSOPHY / ABOUT SECTION */}
      <section id="about" style={{ padding: '84px 0 64px' }}>
        <div className="container">
          <div style={{ maxWidth: 680, marginBottom: 40 }}>
            <div
              style={{
                color: '#A3E635',
                fontWeight: 700,
                fontSize: '0.8rem',
                letterSpacing: '0.08em',
                marginBottom: 8,
              }}
            >
              {t.about.eyebrow}
            </div>
            <h2 style={{ fontSize: 'clamp(1.8rem, 3.2vw, 2.6rem)', lineHeight: 1.18, marginBottom: 14 }}>
              {t.about.title}
            </h2>
            <p style={{ color: '#94A3B8', fontSize: '1.02rem', lineHeight: 1.65 }}>{t.about.subtitle}</p>
          </div>

          <div className="grid-playbooks">
            {t.about.pillars.map((pillar) => (
              <div key={pillar.num} className="glass-card" style={{ padding: 28 }}>
                <div
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: '1.5rem',
                    fontWeight: 700,
                    color: '#A3E635',
                    marginBottom: 14,
                  }}
                >
                  {pillar.num}
                </div>
                <h3 style={{ fontSize: '1.22rem', marginBottom: 10 }}>{pillar.title}</h3>
                <p style={{ color: '#94A3B8', fontSize: '0.92rem', lineHeight: 1.6 }}>{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TOPIC MARQUEE */}
      <div className="marquee-wrapper">
        <div className="marquee-track">
          {[...marqueeTopics, ...marqueeTopics].map((topic, idx) => (
            <div
              key={idx}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 14,
                fontSize: '0.95rem',
                fontWeight: 700,
                fontFamily: "'Space Grotesk', sans-serif",
                color: idx % 2 === 0 ? '#F8FAFC' : '#A3E635',
                letterSpacing: '0.03em',
                textTransform: 'uppercase',
              }}
            >
              <span
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: '50%',
                  background: '#A3E635',
                  display: 'inline-block',
                }}
              />
              {topic}
            </div>
          ))}
        </div>
      </div>

      {/* EPISODE VAULT SECTION */}
      <section id="episodes" style={{ padding: '88px 0' }}>
        <div className="container">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              flexWrap: 'wrap',
              gap: 24,
              marginBottom: 36,
            }}
          >
            <div>
              <div
                style={{
                  color: '#A3E635',
                  fontWeight: 700,
                  fontSize: '0.8rem',
                  letterSpacing: '0.08em',
                  marginBottom: 8,
                }}
              >
                {t.vault.eyebrow}
              </div>
              <h2 style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.5rem)', marginBottom: 8 }}>{t.vault.title}</h2>
              <p style={{ color: '#94A3B8', maxWidth: 540 }}>{t.vault.subtitle}</p>
            </div>

            {/* Search Input */}
            <div style={{ position: 'relative', width: '100%', maxWidth: 340 }}>
              <Search
                size={17}
                color="#94A3B8"
                style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)' }}
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.vault.searchPlaceholder}
                style={{
                  width: '100%',
                  padding: '12px 16px 12px 42px',
                  borderRadius: 999,
                  background: 'rgba(0, 30, 60, 0.7)',
                  border: '1px solid rgba(255, 255, 255, 0.14)',
                  color: '#F8FAFC',
                  fontSize: '0.9rem',
                  outline: 'none',
                }}
              />
            </div>
          </div>

          {/* Category Filter Pills */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 32 }}>
            {['All', ...CATEGORIES].map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  style={{
                    padding: '9px 18px',
                    borderRadius: 999,
                    border: active
                      ? '1px solid #A3E635'
                      : '1px solid rgba(255, 255, 255, 0.12)',
                    background: active ? '#A3E635' : 'rgba(255, 255, 255, 0.04)',
                    color: active ? '#001830' : '#CBD5E1',
                    fontWeight: 700,
                    fontSize: '0.84rem',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                  }}
                >
                  {cat === 'All' ? t.vault.all : cat}
                </button>
              );
            })}
          </div>

          {/* Episodes Grid */}
          {filteredEpisodes.length === 0 ? (
            <div
              className="glass-card"
              style={{ padding: 48, textAlign: 'center', color: '#94A3B8' }}
            >
              {t.vault.noResults}
            </div>
          ) : (
            <div className="grid-episodes">
              {filteredEpisodes.map((ep) => (
                <article
                  key={ep.id}
                  className="glass-card"
                  style={{
                    padding: 22,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    cursor: 'pointer',
                  }}
                  onClick={() => setSelectedEpisode(ep)}
                >
                  <div>
                    {/* Card Visual Banner */}
                    <div
                      style={{
                        height: 150,
                        borderRadius: 14,
                        background: `radial-gradient(circle at 80% 20%, ${ep.accent}33, transparent 60%), linear-gradient(135deg, #003566 0%, #001326 100%)`,
                        border: '1px solid rgba(255,255,255,0.08)',
                        padding: 16,
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        marginBottom: 16,
                        position: 'relative',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span
                          style={{
                            fontSize: '0.75rem',
                            fontWeight: 800,
                            color: '#001830',
                            background: '#A3E635',
                            padding: '3px 10px',
                            borderRadius: 999,
                          }}
                        >
                          {ep.number}
                        </span>
                        <span
                          style={{
                            fontSize: '0.75rem',
                            color: '#E2E8F0',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 4,
                          }}
                        >
                          <Eye size={13} color="#A3E635" /> {ep.views}
                        </span>
                      </div>

                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                        <div>
                          <div style={{ fontSize: '0.72rem', color: '#94A3B8', fontWeight: 600 }}>GUEST</div>
                          <div style={{ fontSize: '1.05rem', fontWeight: 700, color: '#FFFFFF' }}>
                            {ep.guest}
                          </div>
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handlePlayToggle(ep);
                          }}
                          aria-label={`Play ${ep.title}`}
                          style={{
                            width: 40,
                            height: 40,
                            borderRadius: '50%',
                            background: '#A3E635',
                            color: '#001830',
                            border: 'none',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                          }}
                        >
                          {playingEpisode?.id === ep.id && isPlaying ? (
                            <Pause size={16} fill="#001830" />
                          ) : (
                            <Play size={16} fill="#001830" />
                          )}
                        </button>
                      </div>
                    </div>

                    <div
                      style={{
                        fontSize: '0.74rem',
                        color: '#A3E635',
                        fontWeight: 700,
                        marginBottom: 6,
                        letterSpacing: '0.04em',
                      }}
                    >
                      {ep.category.toUpperCase()} • {ep.duration}
                    </div>

                    <h3 style={{ fontSize: '1.1rem', lineHeight: 1.38, marginBottom: 10 }}>
                      {lang === 'bn' ? ep.titleBn : ep.title}
                    </h3>
                    <p style={{ color: '#94A3B8', fontSize: '0.88rem', lineHeight: 1.55, marginBottom: 18 }}>
                      {ep.hook}
                    </p>
                  </div>

                  <div
                    style={{
                      paddingTop: 14,
                      borderTop: '1px solid rgba(255,255,255,0.08)',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      fontSize: '0.83rem',
                      fontWeight: 700,
                      color: '#A3E635',
                    }}
                  >
                    <span>{ep.takeaways.length} Key Takeaways</span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      Open Hub <ArrowUpRight size={15} />
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* DOTCAST SHORTS / CLIPS */}
      <section id="clips" style={{ padding: '72px 0', background: 'rgba(0, 26, 51, 0.45)' }}>
        <div className="container">
          <div style={{ marginBottom: 34 }}>
            <div style={{ color: '#A3E635', fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.08em', marginBottom: 8 }}>
              {t.clips.eyebrow}
            </div>
            <h2 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.35rem)', marginBottom: 8 }}>{t.clips.title}</h2>
            <p style={{ color: '#94A3B8', maxWidth: 540 }}>{t.clips.subtitle}</p>
          </div>

          <div className="grid-clips">
            {CLIPS.map((clip) => (
              <a
                key={clip.id}
                href={FACEBOOK_PAGE_URL}
                target="_blank"
                rel="noreferrer"
                className="glass-card"
                style={{
                  aspectRatio: '9 / 14',
                  padding: 20,
                  background: clip.color,
                  textDecoration: 'none',
                  color: '#FFFFFF',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span
                    style={{
                      background: 'rgba(0, 0, 0, 0.45)',
                      padding: '4px 10px',
                      borderRadius: 999,
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      color: '#A3E635',
                    }}
                  >
                    {clip.episodeRef}
                  </span>
                  <span style={{ fontSize: '0.75rem', color: '#CBD5E1', fontWeight: 600 }}>{clip.duration}</span>
                </div>

                <div
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: '50%',
                    background: 'rgba(163, 230, 53, 0.92)',
                    color: '#001830',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    alignSelf: 'center',
                    boxShadow: '0 0 28px rgba(163, 230, 53, 0.4)',
                  }}
                >
                  <Play size={22} fill="#001830" />
                </div>

                <div>
                  <div style={{ fontSize: '0.75rem', color: '#A3E635', fontWeight: 700, marginBottom: 4 }}>
                    {clip.views} REEL VIEWS
                  </div>
                  <h3 style={{ fontSize: '1.05rem', lineHeight: 1.35 }}>{clip.title}</h3>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* DOTCAST JOURNAL (Written Breakdowns) */}
      <section id="journal" style={{ padding: '84px 0 36px' }}>
        <div className="container">
          <div style={{ marginBottom: 34 }}>
            <div style={{ color: '#A3E635', fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.08em', marginBottom: 8 }}>
              {t.journal.eyebrow}
            </div>
            <h2 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.35rem)', marginBottom: 8 }}>{t.journal.title}</h2>
            <p style={{ color: '#94A3B8', maxWidth: 560 }}>{t.journal.subtitle}</p>
          </div>

          <div className="grid-playbooks">
            {JOURNAL_POSTS.map((post) => (
              <article
                key={post.id}
                onClick={() => setActiveJournal(post)}
                className="glass-card"
                style={{
                  padding: 26,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  cursor: 'pointer',
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                    <span style={{ color: '#A3E635', fontSize: '0.74rem', fontWeight: 800, letterSpacing: '0.05em' }}>
                      {post.tag}
                    </span>
                    <span style={{ color: '#64748B', fontSize: '0.78rem' }}>{post.readTime}</span>
                  </div>
                  <h3 style={{ fontSize: '1.18rem', lineHeight: 1.38, marginBottom: 10 }}>{post.title}</h3>
                  <p style={{ color: '#94A3B8', fontSize: '0.9rem', lineHeight: 1.55, marginBottom: 18 }}>
                    {post.excerpt}
                  </p>
                </div>
                <div style={{ color: '#A3E635', fontSize: '0.84rem', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  {t.journal.readMore} <ArrowUpRight size={15} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FREE PLAYBOOKS & RESOURCES */}
      <section id="playbooks" style={{ padding: '88px 0' }}>
        <div className="container">
          <div style={{ marginBottom: 34 }}>
            <div style={{ color: '#A3E635', fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.08em', marginBottom: 8 }}>
              {t.playbooks.eyebrow}
            </div>
            <h2 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.35rem)', marginBottom: 8 }}>{t.playbooks.title}</h2>
            <p style={{ color: '#94A3B8', maxWidth: 560 }}>{t.playbooks.subtitle}</p>
          </div>

          <div className="grid-playbooks">
            {PLAYBOOKS.map((pb) => (
              <div
                key={pb.id}
                className="glass-card"
                style={{
                  padding: 26,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                    <span
                      style={{
                        background: 'rgba(163, 230, 53, 0.14)',
                        color: '#A3E635',
                        fontSize: '0.72rem',
                        fontWeight: 800,
                        padding: '4px 10px',
                        borderRadius: 999,
                      }}
                    >
                      {pb.tag}
                    </span>
                    <span style={{ fontSize: '0.78rem', color: '#94A3B8' }}>{pb.pages}</span>
                  </div>
                  <h3 style={{ fontSize: '1.2rem', lineHeight: 1.35, marginBottom: 10 }}>{pb.title}</h3>
                  <p style={{ color: '#94A3B8', fontSize: '0.9rem', lineHeight: 1.55, marginBottom: 20 }}>{pb.desc}</p>
                </div>

                <button
                  onClick={() => setActivePlaybook(pb)}
                  className="btn-outline"
                  style={{ width: '100%', justifyContent: 'center' }}
                >
                  <BookOpen size={16} />
                  {t.playbooks.readGuide}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SUGGEST A GUEST & COMMUNITY */}
      <section id="suggest" style={{ padding: '72px 0 96px' }}>
        <div className="container">
          <div className="split-grid">
            {/* Guest / Collaborate Form */}
            <div className="glass-card" style={{ padding: 32 }}>
              <div style={{ color: '#A3E635', fontWeight: 700, fontSize: '0.78rem', letterSpacing: '0.08em', marginBottom: 8 }}>
                {t.guest.eyebrow}
              </div>
              <h2 style={{ fontSize: '1.75rem', marginBottom: 10 }}>{t.guest.title}</h2>
              <p style={{ color: '#94A3B8', fontSize: '0.94rem', lineHeight: 1.6, marginBottom: 22 }}>
                {t.guest.subtitle}
              </p>

              <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
                {[
                  { id: 'guest', label: t.guest.tabGuest },
                  { id: 'sponsor', label: t.guest.tabSponsor },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFormTab(tab.id)}
                    style={{
                      flex: 1,
                      padding: '10px 14px',
                      borderRadius: 10,
                      border: 'none',
                      cursor: 'pointer',
                      fontWeight: 700,
                      fontSize: '0.85rem',
                      background: formTab === tab.id ? '#A3E635' : 'rgba(255,255,255,0.06)',
                      color: formTab === tab.id ? '#001830' : '#CBD5E1',
                    }}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {formSubmitted ? (
                <div
                  style={{
                    background: 'rgba(163, 230, 53, 0.12)',
                    border: '1px solid rgba(163, 230, 53, 0.35)',
                    borderRadius: 14,
                    padding: 24,
                    textAlign: 'center',
                  }}
                >
                  <CheckCircle2 size={32} color="#A3E635" style={{ marginBottom: 10 }} />
                  <h4 style={{ fontSize: '1.1rem', marginBottom: 6 }}>{t.guest.successTitle}</h4>
                  <p style={{ color: '#CBD5E1', fontSize: '0.9rem' }}>{t.guest.successMsg}</p>
                </div>
              ) : (
                <form onSubmit={handleGuestSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  <input
                    type="text"
                    required
                    placeholder={t.guest.nameLabel}
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    style={inputStyle}
                  />
                  <input
                    type="text"
                    required
                    placeholder={t.guest.guestLabel}
                    value={formData.target}
                    onChange={(e) => setFormData({ ...formData, target: e.target.value })}
                    style={inputStyle}
                  />
                  <textarea
                    rows={3}
                    placeholder={t.guest.topicLabel}
                    value={formData.reason}
                    onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                    style={{ ...inputStyle, resize: 'vertical' }}
                  />
                  <button type="submit" className="btn-lime" style={{ width: '100%' }}>
                    <Send size={16} />
                    {t.guest.submitBtn}
                  </button>
                </form>
              )}
            </div>

            {/* Community & Newsletter Card */}
            <div
              className="glass-card"
              style={{
                padding: 32,
                background:
                  'radial-gradient(circle at 90% 10%, rgba(163, 230, 53, 0.14), transparent 55%), linear-gradient(145deg, rgba(0, 59, 102, 0.6), rgba(0, 20, 40, 0.9))',
              }}
            >
              <div style={{ color: '#A3E635', fontWeight: 700, fontSize: '0.78rem', letterSpacing: '0.08em', marginBottom: 8 }}>
                {t.community.eyebrow}
              </div>
              <h2 style={{ fontSize: '1.75rem', marginBottom: 10 }}>{t.community.title}</h2>
              <p style={{ color: '#CBD5E1', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: 24 }}>
                {t.community.subtitle}
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 24 }}>
                <a
                  href={YOUTUBE_CHANNEL_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-lime"
                  style={{ width: '100%' }}
                >
                  <Video size={18} />
                  dotcast — Official YouTube Channel
                  <ExternalLink size={15} />
                </a>
                <a
                  href={FACEBOOK_PAGE_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline"
                  style={{ width: '100%' }}
                >
                  <Globe size={18} color="#A3E635" />
                  dotcast — Official Facebook Page
                  <ExternalLink size={15} />
                </a>
              </div>

              <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 22 }}>
                {subscribed ? (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#A3E635', fontWeight: 600 }}>
                    <CheckCircle2 size={20} />
                    <span>{t.community.subscribedMsg}</span>
                  </div>
                ) : (
                  <form onSubmit={handleSubscribe} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    <input
                      type="email"
                      required
                      placeholder={t.community.emailPlaceholder}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      style={inputStyle}
                    />
                    <button type="submit" className="btn-outline" style={{ width: '100%' }}>
                      <Sparkles size={16} color="#A3E635" />
                      {t.community.subscribeBtn}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        style={{
          borderTop: '1px solid rgba(255,255,255,0.08)',
          padding: '40px 0 96px',
          background: '#000D1A',
        }}
      >
        <div
          className="container"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 20,
          }}
        >
          <div>
            <DotcastLogo size="md" />
            <p style={{ color: '#64748B', fontSize: '0.84rem', marginTop: 8 }}>
              Unfiltered Video Conversations on Business, Mindset & Growth • Dhaka
            </p>
          </div>

          <div style={{ display: 'flex', gap: 18, alignItems: 'center', flexWrap: 'wrap' }}>
            <a
              href={FACEBOOK_PAGE_URL}
              target="_blank"
              rel="noreferrer"
              style={{ color: '#A3E635', textDecoration: 'none', fontSize: '0.88rem', fontWeight: 600 }}
            >
              Facebook ↗
            </a>
            <a
              href={YOUTUBE_CHANNEL_URL}
              target="_blank"
              rel="noreferrer"
              style={{ color: '#A3E635', textDecoration: 'none', fontSize: '0.88rem', fontWeight: 600 }}
            >
              YouTube ↗
            </a>
            <a href="#episodes" style={{ color: '#94A3B8', textDecoration: 'none', fontSize: '0.88rem' }}>
              Episodes
            </a>
            <a href="#playbooks" style={{ color: '#94A3B8', textDecoration: 'none', fontSize: '0.88rem' }}>
              Playbooks
            </a>
          </div>
        </div>
      </footer>

      {/* EPISODE DETAIL & PLAYER MODAL */}
      <EpisodeModal
        episode={selectedEpisode}
        onClose={() => setSelectedEpisode(null)}
        onPlayChange={handlePlayToggle}
        isPlayingGlobal={playingEpisode?.id === selectedEpisode?.id && isPlaying}
        lang={lang}
      />

      {/* JOURNAL READER MODAL */}
      {activeJournal && (
        <div
          onClick={() => setActiveJournal(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 110,
            background: 'rgba(0, 10, 22, 0.85)',
            backdropFilter: 'blur(10px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 16,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="glass-card"
            style={{ width: '100%', maxWidth: 620, padding: 32, position: 'relative' }}
          >
            <button
              onClick={() => setActiveJournal(null)}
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
            <span style={{ color: '#A3E635', fontSize: '0.75rem', fontWeight: 800 }}>
              {activeJournal.tag} • {activeJournal.readTime}
            </span>
            <h3 style={{ fontSize: '1.5rem', lineHeight: 1.3, marginTop: 8, marginBottom: 16 }}>
              {activeJournal.title}
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, color: '#CBD5E1', lineHeight: 1.7, fontSize: '0.96rem' }}>
              {activeJournal.body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* PLAYBOOK PREVIEW MODAL */}
      {activePlaybook && (
        <div
          onClick={() => setActivePlaybook(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 110,
            background: 'rgba(0, 10, 22, 0.85)',
            backdropFilter: 'blur(10px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 16,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="glass-card"
            style={{ width: '100%', maxWidth: 540, padding: 28, position: 'relative' }}
          >
            <button
              onClick={() => setActivePlaybook(null)}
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
            <span style={{ color: '#A3E635', fontSize: '0.75rem', fontWeight: 800 }}>
              {activePlaybook.tag} • {activePlaybook.pages}
            </span>
            <h3 style={{ fontSize: '1.4rem', marginTop: 6, marginBottom: 10 }}>{activePlaybook.title}</h3>
            <p style={{ color: '#94A3B8', fontSize: '0.92rem', marginBottom: 18 }}>{activePlaybook.desc}</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 22 }}>
              {activePlaybook.bullets.map((b, i) => (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    background: 'rgba(255,255,255,0.04)',
                    padding: '10px 14px',
                    borderRadius: 10,
                  }}
                >
                  <CheckCircle2 size={16} color="#A3E635" />
                  <span style={{ fontSize: '0.9rem', color: '#E2E8F0' }}>{b}</span>
                </div>
              ))}
            </div>
            <a
              href={FACEBOOK_PAGE_URL}
              target="_blank"
              rel="noreferrer"
              className="btn-lime"
              style={{ width: '100%' }}
            >
              Get Full Guide on Our Facebook Page <ExternalLink size={15} />
            </a>
          </div>
        </div>
      )}

      {/* PERSISTENT BOTTOM MINI-PLAYER */}
      {playingEpisode && (
        <div
          style={{
            position: 'fixed',
            bottom: 16,
            left: '50%',
            transform: 'translateX(-50%)',
            width: 'calc(100% - 32px)',
            maxWidth: 720,
            zIndex: 90,
            background: 'rgba(0, 24, 48, 0.94)',
            backdropFilter: 'blur(18px)',
            border: '1px solid rgba(163, 230, 53, 0.4)',
            borderRadius: 16,
            padding: '12px 18px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 14,
            boxShadow: '0 20px 50px rgba(0,0,0,0.65)',
          }}
        >
          <div
            onClick={() => setSelectedEpisode(playingEpisode)}
            style={{ display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer', overflow: 'hidden' }}
          >
            <div
              style={{
                width: 38,
                height: 38,
                borderRadius: 10,
                background: '#A3E635',
                color: '#001830',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Mic size={18} />
            </div>
            <div style={{ overflow: 'hidden' }}>
              <div
                style={{
                  fontSize: '0.86rem',
                  fontWeight: 700,
                  color: '#F8FAFC',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {playingEpisode.number}: {playingEpisode.title}
              </div>
              <div style={{ fontSize: '0.76rem', color: '#A3E635' }}>{playingEpisode.guest}</div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              style={{
                width: 36,
                height: 36,
                borderRadius: '50%',
                background: '#A3E635',
                color: '#001830',
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              {isPlaying ? <Pause size={16} fill="#001830" /> : <Play size={16} fill="#001830" />}
            </button>
            <button
              onClick={() => {
                setPlayingEpisode(null);
                setIsPlaying(false);
              }}
              aria-label="Close mini player"
              style={{
                background: 'transparent',
                border: 'none',
                color: '#94A3B8',
                cursor: 'pointer',
                padding: 4,
              }}
            >
              <X size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

const inputStyle = {
  width: '100%',
  padding: '13px 16px',
  borderRadius: 12,
  background: 'rgba(0, 18, 36, 0.75)',
  border: '1px solid rgba(255, 255, 255, 0.14)',
  color: '#F8FAFC',
  fontSize: '0.92rem',
  outline: 'none',
  fontFamily: 'inherit',
};
