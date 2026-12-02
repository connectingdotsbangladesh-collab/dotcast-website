import { useState, useMemo, useEffect } from 'react';
import {
  Play,
  Search,
  ExternalLink,
  BookOpen,
  Video,
  Radio,
  Globe,
  ArrowUpRight,
  Clock,
  X,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  Award,
  Flame,
  Layers,
  CheckCircle2,
  Send,
} from 'lucide-react';
import Navbar, { DotcastLogo } from './components/Navbar';
import DotCanvas from './components/DotCanvas';
import EpisodeModal from './components/EpisodeModal';
import ResearchAgent from './components/ResearchAgent';
import CommunityWall from './components/CommunityWall';
import {
  EPISODES,
  CLIPS,
  PLAYBOOKS,
  CATEGORIES,
  TRANSLATIONS,
  FACEBOOK_PAGE_URL,
  YOUTUBE_CHANNEL_URL,
} from './data/episodes';

const CHART_DATA = {
  Weekly: {
    total: '46.4h',
    trend: '+12% vs last week',
    bars: [
      { label: 'Mon', val: 45 },
      { label: 'Tue', val: 72 },
      { label: 'Wed', val: 58 },
      { label: 'Thu', val: 92 },
      { label: 'Fri', val: 68 },
      { label: 'Sat', val: 85 },
      { label: 'Sun', val: 60 },
    ],
  },
  Monthly: {
    total: '185h',
    trend: '+18% vs last month',
    bars: [
      { label: 'Wk 1', val: 62 },
      { label: 'Wk 2', val: 78 },
      { label: 'Wk 3', val: 84 },
      { label: 'Wk 4', val: 95 },
    ],
  },
  Yearly: {
    total: '2,220h',
    trend: '+34% YoY studio output',
    bars: [
      { label: 'Q1', val: 48 },
      { label: 'Q2', val: 66 },
      { label: 'Q3', val: 82 },
      { label: 'Q4', val: 96 },
    ],
  },
};

const JOURNEY_MILESTONES = [
  {
    year: 'PHASE 01',
    title: 'The Unfiltered Idea',
    desc: 'Born from a frustration with surface-level talk shows—deciding to build a long-form space for real builders.',
  },
  {
    year: 'PHASE 02',
    title: 'Building the Studio',
    desc: 'Multi-camera 4K lighting, broadcast mics, and a dedicated production workflow engineered for high-retention video.',
  },
  {
    year: 'PHASE 03',
    title: 'First Episodes Drop',
    desc: 'Launching on YouTube (@Dotcast-b1x) and Facebook Video with raw conversations on ethics, AI, and startups.',
  },
  {
    year: 'PHASE 04',
    title: 'Shorts & Playbooks',
    desc: 'Turning every 45-minute episode into 60-second viral clips and actionable PDF playbooks for young builders.',
  },
  {
    year: '2026+',
    title: 'The Movement',
    desc: 'Scaling into Bangladesh’s go-to digital library for high-agency thinking, founder stories, and mindset shifts.',
  },
];

const ORIGIN_CHAPTERS = [
  {
    id: '01',
    railTitle: 'The Spark',
    badge: '• CHAPTER 01',
    headline: 'Tired of generic advice that doesn’t work in reality.',
    copy: 'Every feed was flooded with 15-second motivational clips—zero context, zero numbers, zero honesty. We wanted a studio where founders and thinkers actually unpack how things are built from scratch.',
    kpi: '0%',
    kpiLabel: 'SCRIPTED PR ANSWERS',
  },
  {
    id: '02',
    railTitle: 'The Studio',
    badge: '• CHAPTER 02',
    headline: 'Two mics, multi-cam 4K, and unasked questions.',
    copy: 'Instead of rushing guests through 5-minute interviews, dotcast gives every conversation 45+ minutes to breathe—digging into unit economics, failures, and personal turning points.',
    kpi: '45m+',
    kpiLabel: 'AVERAGE DEEP-DIVE',
  },
  {
    id: '03',
    railTitle: 'The Mission',
    badge: '• CHAPTER 03',
    headline: 'Turning every conversation into a playbook.',
    copy: 'Watching a great podcast should change how you act on Monday morning. That is why every dotcast episode ships with structured takeaways, chapters, and practical guides.',
    kpi: '100%',
    kpiLabel: 'ACTION-FIRST ARCHIVE',
  },
];

export default function App() {
  const [lang, setLang] = useState('en');
  const t = TRANSLATIONS[lang];

  // Hero carousel & hover
  const [heroSlide, setHeroSlide] = useState(0);
  const [hoveredGuest, setHoveredGuest] = useState(null);

  // Interactive Chart timeframe
  const [timeframe, setTimeframe] = useState('Weekly');

  // Journey timeline offset
  const [journeyIdx, setJourneyIdx] = useState(0);

  // Origin story active chapter
  const [originStep, setOriginStep] = useState(0);

  // Episode Vault
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedEpisode, setSelectedEpisode] = useState(null);

  // Playbook modal
  const [activePlaybook, setActivePlaybook] = useState(null);

  useEffect(() => {
    if (!activePlaybook) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setActivePlaybook(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activePlaybook]);

  // Collaborate form
  const [formTab, setFormTab] = useState('guest');
  const [formData, setFormData] = useState({ name: '', contact: '', target: '', reason: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const featuredSlides = [
    EPISODES.slice(0, 3),
    EPISODES.slice(3, 6),
    [EPISODES[6], EPISODES[0], EPISODES[1]],
  ];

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

  const handleGuestSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.target) return;
    setFormSubmitted(true);
    setFormData({ name: '', contact: '', target: '', reason: '' });
    setTimeout(() => setFormSubmitted(false), 5000);
  };

  const currentChart = CHART_DATA[timeframe];

  return (
    <div style={{ minHeight: '100vh', position: 'relative', background: '#050505' }}>
      {/* Fixed 3D Cosmic Starfield & Polyhedra Canvas */}
      <DotCanvas />

      <div style={{ position: 'relative', zIndex: 1 }}>
        <Navbar lang={lang} setLang={setLang} t={t} />

        {/* 1. HERO SECTION (Transparent over 3D Starfield, rajshamani.org editorial style) */}
        <section
          style={{
            minHeight: '88vh',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
            padding: '72px 24px 64px',
            position: 'relative',
          }}
        >
          <div style={{ maxWidth: 920, margin: '0 auto' }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                marginBottom: 22,
              }}
            >
              <span className="live-dot" />
              <span className="eyebrow">
                {lang === 'bn' ? 'বাংলাদেশের নেক্সট ওয়েভ পডকাস্ট' : 'UNFILTERED CONVERSATIONS • DHAKA'}
              </span>
            </div>

            <h1
              className="display-font"
              style={{
                fontSize: 'clamp(2.7rem, 6.4vw, 5.2rem)',
                fontWeight: 800,
                lineHeight: 1.06,
                letterSpacing: '-0.04em',
                marginBottom: 22,
                color: '#FFFFFF',
              }}
            >
              {lang === 'bn' ? 'আইডিয়া ও গ্রোথের ' : 'Figuring Out Ideas,'}
              <br />
              <span className="text-gradient-lime">
                {lang === 'bn' ? 'খোলামেলা আলোচনা।' : 'Together.'}
              </span>
            </h1>

            <p
              style={{
                color: '#9CA3AF',
                fontSize: 'clamp(1rem, 1.4vw, 1.15rem)',
                maxWidth: 620,
                margin: '0 auto 32px',
                lineHeight: 1.65,
              }}
            >
              {t.hero.subtitle}
            </p>

            {/* Primary CTAs */}
            <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 14, marginBottom: 48 }}>
              <button onClick={() => setSelectedEpisode(EPISODES[0])} className="btn-lime">
                <Play size={16} fill="#050505" />
                {t.hero.ctaPrimary}
              </button>
              <a href={YOUTUBE_CHANNEL_URL} target="_blank" rel="noreferrer" className="btn-outline">
                <Video size={16} color="#A3E635" />
                YouTube (@Dotcast-b1x)
              </a>
              <a href={FACEBOOK_PAGE_URL} target="_blank" rel="noreferrer" className="btn-outline">
                <Globe size={16} />
                Facebook Video
              </a>
            </div>

            {/* Interactive Studio Lineup Carousel (rajshamani.org Hero Guest Showcase) */}
            <div
              className="lux-card"
              style={{
                padding: '22px 24px',
                maxWidth: 880,
                margin: '0 auto 36px',
                position: 'relative',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
                <span className="eyebrow" style={{ fontSize: '0.7rem' }}>
                  STUDIO LINEUP • SLIDE {heroSlide + 1} / {featuredSlides.length}
                </span>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button
                    onClick={() => setHeroSlide((s) => (s === 0 ? featuredSlides.length - 1 : s - 1))}
                    aria-label="Previous lineup"
                    style={circleBtnStyle}
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    onClick={() => setHeroSlide((s) => (s === featuredSlides.length - 1 ? 0 : s + 1))}
                    aria-label="Next lineup"
                    style={circleBtnStyle}
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>

              <div className="grid-3" style={{ gap: 14 }}>
                {featuredSlides[heroSlide].map((ep) => {
                  const isHovered = hoveredGuest === ep.id;
                  return (
                    <div
                      key={ep.id}
                      onMouseEnter={() => setHoveredGuest(ep.id)}
                      onMouseLeave={() => setHoveredGuest(null)}
                      onClick={() => setSelectedEpisode(ep)}
                      style={{
                        background: isHovered
                          ? 'linear-gradient(135deg, rgba(163, 230, 53, 0.16), rgba(0, 59, 102, 0.45))'
                          : 'rgba(255, 255, 255, 0.03)',
                        border: isHovered
                          ? '1px solid rgba(163, 230, 53, 0.6)'
                          : '1px solid rgba(255, 255, 255, 0.08)',
                        borderRadius: 16,
                        padding: 16,
                        textAlign: 'left',
                        cursor: 'pointer',
                        transition: 'all 0.25s ease',
                        transform: isHovered ? 'translateY(-4px)' : 'none',
                      }}
                    >
                      <div
                        style={{
                          position: 'relative',
                          borderRadius: 12,
                          overflow: 'hidden',
                          marginBottom: 12,
                          aspectRatio: '16 / 9',
                          background: '#050505',
                        }}
                      >
                        <img
                          src={ep.thumbnail}
                          alt={ep.title}
                          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                        />
                        <span
                          style={{
                            position: 'absolute',
                            top: 8,
                            left: 8,
                            fontSize: '0.68rem',
                            fontWeight: 800,
                            color: '#050505',
                            background: '#A3E635',
                            padding: '2px 8px',
                            borderRadius: 999,
                          }}
                        >
                          {ep.number}
                        </span>
                        <span
                          style={{
                            position: 'absolute',
                            bottom: 8,
                            right: 8,
                            fontSize: '0.72rem',
                            fontWeight: 700,
                            color: '#FFFFFF',
                            background: 'rgba(0,0,0,0.78)',
                            padding: '2px 7px',
                            borderRadius: 6,
                          }}
                        >
                          {ep.duration}
                        </span>
                      </div>
                      <div style={{ fontSize: '0.74rem', color: '#A3E635', fontWeight: 700, marginBottom: 4 }}>
                        {ep.category}
                      </div>
                      <div style={{ fontSize: '0.88rem', fontWeight: 600, color: '#FFFFFF', lineHeight: 1.45 }}>
                        {lang === 'bn' ? ep.titleBn : ep.title}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Hero Footer Pull-Quote */}
            <p
              style={{
                color: '#9CA3AF',
                fontStyle: 'italic',
                fontSize: '0.96rem',
                maxWidth: 680,
                margin: '0 auto',
                lineHeight: 1.65,
              }}
            >
              “The next decade belongs to builders who ask better questions, stay consistent, and connect the right dots.”
            </p>
          </div>
        </section>

        {/* 2. GLOBAL IMPACT & STATS DASHBOARD (rajshamani.org Section 1) */}
        <section style={{ padding: '96px 0', background: '#050505' }}>
          <div className="container">
            <div style={{ marginBottom: 36 }}>
              <div className="eyebrow" style={{ marginBottom: 10 }}>IMPACT & TELEMETRY</div>
              <h2 style={{ fontSize: 'clamp(1.9rem, 3.6vw, 2.8rem)', marginBottom: 12 }}>
                Global Impact & <span className="text-gradient-lime">Studio Stats</span>
              </h2>
              <p style={{ color: '#9CA3AF', maxWidth: 640, lineHeight: 1.6 }}>
                Tracking every hour of conversation, studio output, and cross-platform momentum across YouTube and Facebook.
              </p>
            </div>

            {/* Stacked Rank Banners */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 24 }}>
              <div
                className="lux-card"
                style={{
                  padding: '20px 26px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: 16,
                  borderLeft: '3px solid #A3E635',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <Award size={26} color="#A3E635" />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '1.1rem' }}>Unfiltered Creator-Led Podcast</div>
                    <div style={{ color: '#9CA3AF', fontSize: '0.88rem' }}>
                      Deep-dive long-form conversations on business, AI, and high-agency youth mindset.
                    </div>
                  </div>
                </div>
                <span style={{ color: '#A3E635', fontWeight: 800, fontSize: '0.85rem', letterSpacing: '0.08em' }}>
                  DHAKA STUDIO
                </span>
              </div>

              <div
                className="lux-card"
                style={{
                  padding: '20px 26px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: 16,
                  borderLeft: '3px solid #38BDF8',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <Flame size={26} color="#38BDF8" />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '1.1rem' }}>Omnichannel Video & Shorts Engine</div>
                    <div style={{ color: '#9CA3AF', fontSize: '0.88rem' }}>
                      Every studio recording powers full YouTube episodes, Facebook Reels, and written playbooks.
                    </div>
                  </div>
                </div>
                <span style={{ color: '#38BDF8', fontWeight: 800, fontSize: '0.85rem', letterSpacing: '0.08em' }}>
                  MULTI-CAM 4K
                </span>
              </div>
            </div>

            {/* Interactive Chart + Platform Performance Table */}
            <div className="grid-2" style={{ marginBottom: 24 }}>
              {/* Interactive Avg Content Output Chart */}
              <div className="lux-card" style={{ padding: 26 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 22 }}>
                  <span className="eyebrow" style={{ fontSize: '0.72rem' }}>AVG CONTENT OUTPUT (HRS)</span>
                  <select
                    value={timeframe}
                    onChange={(e) => setTimeframe(e.target.value)}
                    style={{
                      background: '#111',
                      color: '#A3E635',
                      border: '1px solid rgba(163, 230, 53, 0.35)',
                      borderRadius: 999,
                      padding: '6px 14px',
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      outline: 'none',
                    }}
                  >
                    <option value="Weekly">Weekly</option>
                    <option value="Monthly">Monthly</option>
                    <option value="Yearly">Yearly</option>
                  </select>
                </div>

                <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 20, flexWrap: 'wrap' }}>
                  <div>
                    <div
                      className="display-font"
                      style={{ fontSize: '2.7rem', fontWeight: 800, color: '#FFFFFF', lineHeight: 1 }}
                    >
                      {currentChart.total}
                    </div>
                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                        color: '#A3E635',
                        fontSize: '0.82rem',
                        fontWeight: 600,
                        marginTop: 8,
                      }}
                    >
                      <TrendingUp size={15} /> {currentChart.trend}
                    </div>
                  </div>

                  {/* Vertical Gradient Bar Chart */}
                  <div style={{ display: 'flex', alignItems: 'flex-end', gap: 12, height: 120, flex: 1, justifyContent: 'flex-end' }}>
                    {currentChart.bars.map((b) => (
                      <div key={b.label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, height: '100%', justifyContent: 'flex-end' }}>
                        <div
                          style={{
                            width: 20,
                            height: `${b.val}%`,
                            borderRadius: '6px 6px 2px 2px',
                            background: 'linear-gradient(180deg, #A3E635 0%, rgba(163, 230, 53, 0.18) 100%)',
                            transition: 'height 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
                          }}
                        />
                        <span style={{ fontSize: '0.7rem', color: '#6B7280', fontWeight: 600 }}>{b.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Platform Performance Table */}
              <div className="lux-card" style={{ padding: 26, overflowX: 'auto' }}>
                <div className="eyebrow" style={{ fontSize: '0.72rem', marginBottom: 16 }}>
                  PLATFORM PERFORMANCE
                </div>
                <table style={{ width: '100%', minWidth: 420, borderCollapse: 'collapse', fontSize: '0.86rem' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.08)', color: '#6B7280', textAlign: 'left', fontSize: '0.72rem' }}>
                      <th style={{ paddingBottom: 10, paddingRight: 16 }}>PLATFORM</th>
                      <th style={{ paddingBottom: 10, paddingRight: 16 }}>FORMAT</th>
                      <th style={{ paddingBottom: 10 }}>HIGHLIGHT</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { name: 'YouTube (@Dotcast-b1x)', format: '4K Long-Form', highlight: 'Full Studio Episodes', href: YOUTUBE_CHANNEL_URL },
                      { name: 'Facebook Video', format: 'Episodes & Reels', highlight: 'Community Hub', href: FACEBOOK_PAGE_URL },
                      { name: 'Dotcast Shorts', format: '60s Vertical', highlight: 'High-Retention Clips', href: '#clips' },
                      { name: 'Audio & Notes', format: 'Takeaways', highlight: 'Actionable Playbooks', href: '#playbooks' },
                    ].map((row) => (
                      <tr key={row.name} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                        <td style={{ padding: '12px 16px 12px 0', fontWeight: 700, color: '#FFFFFF', whiteSpace: 'nowrap' }}>
                          <a
                            href={row.href}
                            target={row.href.startsWith('http') ? '_blank' : undefined}
                            rel={row.href.startsWith('http') ? 'noreferrer' : undefined}
                            style={{ color: '#A3E635', textDecoration: 'none' }}
                          >
                            {row.name}
                          </a>
                        </td>
                        <td style={{ padding: '12px 16px 12px 0', color: '#9CA3AF', whiteSpace: 'nowrap' }}>{row.format}</td>
                        <td style={{ padding: '12px 0', color: '#D1D5DB', whiteSpace: 'nowrap' }}>{row.highlight}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* 3. THE JOURNEY — HORIZONTAL MILESTONE TIMELINE (rajshamani.org Section 2) */}
        <section style={{ padding: '80px 0', background: '#050505' }}>
          <div className="container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 40, flexWrap: 'wrap', gap: 16 }}>
              <div>
                <div className="eyebrow" style={{ marginBottom: 8 }}>EVOLUTION</div>
                <h2 style={{ fontSize: 'clamp(1.8rem, 3.2vw, 2.5rem)', marginBottom: 6 }}>
                  The <span className="text-gradient-lime">Journey</span>
                </h2>
                <p style={{ color: '#9CA3AF' }}>Tracing the milestones from a raw studio idea to a growing creator ecosystem.</p>
              </div>
              <div style={{ display: 'flex', gap: 10 }}>
                <button
                  onClick={() => setJourneyIdx((i) => Math.max(0, i - 1))}
                  disabled={journeyIdx === 0}
                  style={{
                    ...circleBtnStyle,
                    opacity: journeyIdx === 0 ? 0.35 : 1,
                    cursor: journeyIdx === 0 ? 'not-allowed' : 'pointer',
                  }}
                  aria-label="Previous milestone"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  onClick={() => setJourneyIdx((i) => Math.min(JOURNEY_MILESTONES.length - 3, i + 1))}
                  disabled={journeyIdx >= JOURNEY_MILESTONES.length - 3}
                  style={{
                    ...circleBtnStyle,
                    opacity: journeyIdx >= JOURNEY_MILESTONES.length - 3 ? 0.35 : 1,
                    cursor: journeyIdx >= JOURNEY_MILESTONES.length - 3 ? 'not-allowed' : 'pointer',
                  }}
                  aria-label="Next milestone"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>

            {/* Glowing Axis */}
            <div style={{ position: 'relative', paddingTop: 18 }}>
              <div
                style={{
                  position: 'absolute',
                  top: 24,
                  left: 0,
                  right: 0,
                  height: 1,
                  background: 'linear-gradient(90deg, rgba(163,230,53,0.1), rgba(163,230,53,0.7), rgba(163,230,53,0.1))',
                }}
              />
              <div className="grid-3" style={{ gap: 20 }}>
                {JOURNEY_MILESTONES.slice(Math.min(journeyIdx, JOURNEY_MILESTONES.length - 3), Math.min(journeyIdx, JOURNEY_MILESTONES.length - 3) + 3).map((m) => (
                  <div key={m.year} style={{ position: 'relative', paddingTop: 26 }}>
                    <div
                      style={{
                        width: 13,
                        height: 13,
                        borderRadius: '50%',
                        background: '#A3E635',
                        boxShadow: '0 0 16px rgba(163, 230, 53, 0.8)',
                        position: 'absolute',
                        top: 0,
                        left: 24,
                      }}
                    />
                    <div className="lux-card" style={{ padding: 24 }}>
                      <div className="eyebrow" style={{ fontSize: '0.72rem', marginBottom: 8 }}>{m.year}</div>
                      <h3 style={{ fontSize: '1.15rem', marginBottom: 8 }}>{m.title}</h3>
                      <p style={{ color: '#9CA3AF', fontSize: '0.88rem', lineHeight: 1.55 }}>{m.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 4. ORIGIN STORY — STICKY SPLIT-SCREEN NARRATIVE (rajshamani.org Section 3) */}
        <section id="about" style={{ padding: '96px 0', background: '#000000' }}>
          <div className="container">
            <div className="origin-grid">
              {/* Left Sticky Rail */}
              <div style={{ position: 'sticky', top: 100 }}>
                <div className="eyebrow" style={{ marginBottom: 14 }}>ORIGIN STORY</div>
                <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', marginBottom: 28 }}>
                  Why <span className="text-gradient-lime">dotcast</span> Exists.
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  {ORIGIN_CHAPTERS.map((ch, idx) => {
                    const active = originStep === idx;
                    return (
                      <button
                        key={ch.id}
                        onClick={() => {
                          setOriginStep(idx);
                          document.getElementById(`origin-ch-${ch.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                        }}
                        style={{
                          textAlign: 'left',
                          background: 'transparent',
                          border: 'none',
                          borderBottom: active ? '2px solid #A3E635' : '1px solid rgba(255,255,255,0.08)',
                          padding: '12px 0',
                          cursor: 'pointer',
                          color: active ? '#FFFFFF' : '#6B7280',
                          fontSize: '1.05rem',
                          fontWeight: 700,
                          fontFamily: "'Space Grotesk', sans-serif",
                          transition: 'all 0.2s ease',
                        }}
                      >
                        <span style={{ color: active ? '#A3E635' : '#4B5563', marginRight: 10 }}>{ch.id}</span>
                        {ch.railTitle}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right Narrative Stage */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                {ORIGIN_CHAPTERS.map((ch, idx) => (
                  <div
                    key={ch.id}
                    id={`origin-ch-${ch.id}`}
                    onMouseEnter={() => setOriginStep(idx)}
                    className="lux-card"
                    style={{
                      padding: 32,
                      borderColor: originStep === idx ? 'rgba(163, 230, 53, 0.45)' : 'rgba(255,255,255,0.08)',
                    }}
                  >
                    <span
                      style={{
                        display: 'inline-block',
                        background: 'rgba(163, 230, 53, 0.14)',
                        color: '#A3E635',
                        fontSize: '0.72rem',
                        fontWeight: 800,
                        padding: '4px 12px',
                        borderRadius: 999,
                        marginBottom: 14,
                      }}
                    >
                      {ch.badge}
                    </span>
                    <h3 style={{ fontSize: '1.55rem', lineHeight: 1.25, marginBottom: 14 }}>{ch.headline}</h3>
                    <p
                      style={{
                        color: '#9CA3AF',
                        fontSize: '0.96rem',
                        lineHeight: 1.65,
                        borderLeft: '2px solid #A3E635',
                        paddingLeft: 16,
                        marginBottom: 22,
                      }}
                    >
                      {ch.copy}
                    </p>
                    <div>
                      <div className="display-font" style={{ fontSize: '2.2rem', fontWeight: 800, color: '#A3E635' }}>
                        {ch.kpi}
                      </div>
                      <div style={{ fontSize: '0.72rem', color: '#6B7280', fontWeight: 700, letterSpacing: '0.1em' }}>
                        {ch.kpiLabel}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 5. EPISODE VAULT & STUDIO PLAYER */}
        <section id="episodes" style={{ padding: '96px 0', background: '#050505' }}>
          <div className="container">
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-end',
                flexWrap: 'wrap',
                gap: 24,
                marginBottom: 32,
              }}
            >
              <div>
                <div className="eyebrow" style={{ marginBottom: 8 }}>{t.vault.eyebrow}</div>
                <h2 style={{ fontSize: 'clamp(1.8rem, 3.2vw, 2.6rem)', marginBottom: 8 }}>{t.vault.title}</h2>
                <p style={{ color: '#9CA3AF', maxWidth: 540 }}>{t.vault.subtitle}</p>
              </div>

              <div style={{ position: 'relative', width: '100%', maxWidth: 340 }}>
                <Search
                  size={17}
                  color="#6B7280"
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
                    background: '#0a0a0a',
                    border: '1px solid rgba(255, 255, 255, 0.14)',
                    color: '#FFFFFF',
                    fontSize: '0.9rem',
                    outline: 'none',
                  }}
                />
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 32 }}>
              {['All', ...CATEGORIES].map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    style={{
                      padding: '8px 18px',
                      borderRadius: 999,
                      border: active ? '1px solid #A3E635' : '1px solid rgba(255, 255, 255, 0.12)',
                      background: active ? '#A3E635' : 'rgba(255, 255, 255, 0.03)',
                      color: active ? '#050505' : '#D1D5DB',
                      fontWeight: 700,
                      fontSize: '0.84rem',
                      cursor: 'pointer',
                    }}
                  >
                    {cat === 'All' ? t.vault.all : cat}
                  </button>
                );
              })}
            </div>

            {filteredEpisodes.length === 0 ? (
              <div className="lux-card" style={{ padding: 48, textAlign: 'center', color: '#9CA3AF' }}>
                <p style={{ marginBottom: 16, fontSize: '1rem' }}>{t.vault.noResults}</p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('All');
                  }}
                  className="btn-outline"
                >
                  Reset Search & Filters
                </button>
              </div>
            ) : (
            <div className="grid-3">
              {filteredEpisodes.map((ep) => (
                <article
                  key={ep.id}
                  className="lux-card"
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
                    <div
                      style={{
                        aspectRatio: '16 / 9',
                        borderRadius: 16,
                        overflow: 'hidden',
                        border: '1px solid rgba(255,255,255,0.08)',
                        marginBottom: 16,
                        position: 'relative',
                        background: '#0a0a0a',
                      }}
                    >
                      <img
                        src={ep.thumbnail}
                        alt={ep.title}
                        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                      />
                      <div
                        style={{
                          position: 'absolute',
                          inset: 0,
                          background: 'linear-gradient(180deg, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.65) 100%)',
                          padding: 12,
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'space-between',
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span
                            style={{
                              fontSize: '0.7rem',
                              fontWeight: 800,
                              color: '#050505',
                              background: '#A3E635',
                              padding: '3px 10px',
                              borderRadius: 999,
                            }}
                          >
                            {ep.number}
                          </span>
                          <span
                            style={{
                              fontSize: '0.74rem',
                              fontWeight: 700,
                              color: '#FFFFFF',
                              background: 'rgba(0,0,0,0.75)',
                              padding: '3px 8px',
                              borderRadius: 6,
                            }}
                          >
                            {ep.duration}
                          </span>
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                          <span
                            style={{
                              width: 40,
                              height: 40,
                              borderRadius: '50%',
                              background: '#A3E635',
                              color: '#050505',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              boxShadow: '0 0 20px rgba(163, 230, 53, 0.5)',
                            }}
                          >
                            <Play size={16} fill="#050505" />
                          </span>
                        </div>
                      </div>
                    </div>

                    <div style={{ fontSize: '0.72rem', color: '#A3E635', fontWeight: 700, marginBottom: 6 }}>
                      {ep.category.toUpperCase()} • {ep.duration}
                    </div>
                    <h3 style={{ fontSize: '1.1rem', lineHeight: 1.38, marginBottom: 10 }}>
                      {lang === 'bn' ? ep.titleBn : ep.title}
                    </h3>
                    <p style={{ color: '#9CA3AF', fontSize: '0.88rem', lineHeight: 1.55, marginBottom: 16 }}>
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
                      fontSize: '0.82rem',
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

        {/* 6. DOTCAST SHORTS / CLIPS */}
        <section id="clips" style={{ padding: '72px 0', background: '#0a0a0a' }}>
          <div className="container">
            <div style={{ marginBottom: 34 }}>
              <div className="eyebrow" style={{ marginBottom: 8 }}>{t.clips.eyebrow}</div>
              <h2 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.35rem)', marginBottom: 8 }}>{t.clips.title}</h2>
              <p style={{ color: '#9CA3AF', maxWidth: 540 }}>{t.clips.subtitle}</p>
            </div>

            <div className="grid-4">
              {CLIPS.map((clip) => (
                <a
                  key={clip.id}
                  href={clip.url}
                  target="_blank"
                  rel="noreferrer"
                  className="lux-card"
                  style={{
                    aspectRatio: '9 / 14',
                    padding: 20,
                    background: clip.color,
                    textDecoration: 'none',
                    color: '#FFFFFF',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span
                      style={{
                        background: 'rgba(0,0,0,0.55)',
                        padding: '4px 10px',
                        borderRadius: 999,
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        color: '#A3E635',
                      }}
                    >
                      {clip.tag}
                    </span>
                    <span style={{ fontSize: '0.72rem', color: '#D1D5DB', fontWeight: 600 }}>FB REEL</span>
                  </div>

                  <div
                    style={{
                      width: 50,
                      height: 50,
                      borderRadius: '50%',
                      background: '#A3E635',
                      color: '#050505',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      alignSelf: 'center',
                      boxShadow: '0 0 24px rgba(163, 230, 53, 0.4)',
                    }}
                  >
                    <Play size={20} fill="#050505" />
                  </div>

                  <div>
                    <div style={{ fontSize: '0.74rem', color: '#A3E635', fontWeight: 700, marginBottom: 4 }}>
                      {clip.views}
                    </div>
                    <h3 style={{ fontSize: '0.98rem', lineHeight: 1.4 }}>{clip.title}</h3>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 7. THE DOTCAST OPERATING SYSTEM (Transparent over Starfield, rajshamani.org Section 8) */}
        <section style={{ padding: '96px 0', background: 'transparent' }}>
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: 44 }}>
              <div className="eyebrow" style={{ marginBottom: 10 }}>PRINCIPLES & SYSTEMS</div>
              <h2 style={{ fontSize: 'clamp(1.9rem, 3.6vw, 2.8rem)', marginBottom: 10 }}>
                The Dotcast <span className="text-gradient-lime">Operating System</span>
              </h2>
              <p style={{ color: '#9CA3AF', maxWidth: 560, margin: '0 auto' }}>
                Four non-negotiable standards that power every recording, edit, and guest conversation.
              </p>
            </div>

            <div className="grid-2">
              {[
                {
                  icon: Layers,
                  title: 'Build, Don’t Just Talk',
                  desc: 'Every guest is vetted for real-world proof of work—founders, engineers, and creators actively building.',
                },
                {
                  icon: Clock,
                  title: 'High-Retention Pacing',
                  desc: 'Zero filler intros. Every minute is edited for clarity, emotional truth, and instant rewatch value.',
                },
                {
                  icon: BookOpen,
                  title: 'Playbook Extraction',
                  desc: 'We distill 45-minute episodes into structured checklists and mental models you can apply immediately.',
                },
                {
                  icon: Radio,
                  title: 'Radical Authenticity',
                  desc: 'No scripted PR answers. We ask the hard questions audiences actually want answered.',
                },
              ].map((os) => {
                const Icon = os.icon;
                return (
                  <div key={os.title} className="lux-card" style={{ padding: 28 }}>
                    <div
                      style={{
                        width: 48,
                        height: 48,
                        borderRadius: 14,
                        background: 'rgba(163, 230, 53, 0.14)',
                        border: '1px solid rgba(163, 230, 53, 0.35)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#A3E635',
                        marginBottom: 18,
                      }}
                    >
                      <Icon size={22} />
                    </div>
                    <h3 style={{ fontSize: '1.25rem', marginBottom: 8 }}>{os.title}</h3>
                    <p style={{ color: '#9CA3AF', fontSize: '0.92rem', lineHeight: 1.6 }}>{os.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 8. CUSTOM GUEST RESEARCH AGENT TERMINAL (rajshamani.org Section 9) */}
        <ResearchAgent lang={lang} />

        {/* 9. COMMUNITY WALL + LEAVE A NOTE MODAL (rajshamani.org Section 10) */}
        <CommunityWall lang={lang} />

        {/* 10. DOWNLOADABLE RESOURCES BANNER & COLLABORATE (rajshamani.org Section 10 bottom) */}
        <section id="playbooks" style={{ padding: '48px 0 96px', background: '#050505' }}>
          <div className="container">
            {/* Wide Downloadable Resources Banner */}
            <div
              className="lux-card"
              style={{
                padding: '32px 36px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: 24,
                marginBottom: 48,
                border: '1px solid rgba(163, 230, 53, 0.3)',
                background: 'linear-gradient(135deg, rgba(163, 230, 53, 0.08), rgba(10, 10, 10, 0.95))',
              }}
            >
              <div style={{ maxWidth: 640 }}>
                <div className="eyebrow" style={{ marginBottom: 8 }}>DOWNLOADABLE RESOURCES</div>
                <h3 style={{ fontSize: '1.65rem', marginBottom: 8 }}>
                  <span className="text-gradient-lime">Dotcast AI & Creator Playbooks</span>
                </h3>
                <p style={{ color: '#9CA3AF', fontSize: '0.94rem', lineHeight: 1.6 }}>
                  {t.playbooks.subtitle}
                </p>
              </div>
              <button onClick={() => setActivePlaybook(PLAYBOOKS[0])} className="btn-lime">
                <BookOpen size={17} /> Preview Free Playbooks
              </button>
            </div>

            {/* Suggest a Guest / Brand Partnership */}
            <div id="suggest" className="lux-card" style={{ padding: 36 }}>
              <div className="grid-2" style={{ alignItems: 'center' }}>
                <div>
                  <div className="eyebrow" style={{ marginBottom: 8 }}>{t.guest.eyebrow}</div>
                  <h2 style={{ fontSize: '1.9rem', marginBottom: 10 }}>{t.guest.title}</h2>
                  <p style={{ color: '#9CA3AF', fontSize: '0.94rem', lineHeight: 1.65, marginBottom: 22 }}>
                    {t.guest.subtitle}
                  </p>
                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                    <a href={YOUTUBE_CHANNEL_URL} target="_blank" rel="noreferrer" className="btn-outline">
                      <Video size={16} color="#A3E635" /> YouTube Channel
                    </a>
                    <a href={FACEBOOK_PAGE_URL} target="_blank" rel="noreferrer" className="btn-outline">
                      <Globe size={16} /> Facebook Page
                    </a>
                  </div>
                </div>

                <div>
                  <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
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
                          color: formTab === tab.id ? '#050505' : '#D1D5DB',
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
                      <CheckCircle2 size={30} color="#A3E635" style={{ marginBottom: 8 }} />
                      <h4 style={{ fontSize: '1.1rem', marginBottom: 4 }}>{t.guest.successTitle}</h4>
                      <p style={{ color: '#D1D5DB', fontSize: '0.88rem' }}>{t.guest.successMsg}</p>
                    </div>
                  ) : (
                    <form onSubmit={handleGuestSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                      <input
                        type="text"
                        required
                        placeholder={t.guest.nameLabel}
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        style={inputStyle}
                      />
                      <input
                        type="email"
                        required
                        placeholder={lang === 'bn' ? 'আপনার ইমেইল (যোগাযোগের জন্য)' : 'Your Email (for follow-up)'}
                        value={formData.contact}
                        onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                        style={inputStyle}
                      />
                      <input
                        type="text"
                        required
                        placeholder={
                          formTab === 'guest'
                            ? lang === 'bn'
                              ? 'অতিথির নাম ও পরিচয়'
                              : 'Guest Name & Role'
                            : lang === 'bn'
                              ? 'ব্র্যান্ড বা কোম্পানির নাম'
                              : 'Brand / Company Name'
                        }
                        value={formData.target}
                        onChange={(e) => setFormData({ ...formData, target: e.target.value })}
                        style={inputStyle}
                      />
                      <textarea
                        rows={3}
                        placeholder={
                          formTab === 'guest'
                            ? lang === 'bn'
                              ? 'কেন তাকে আমন্ত্রণ জানানো উচিত?'
                              : 'Why should we invite them to dotcast?'
                            : lang === 'bn'
                              ? 'স্পনসরশিপ বা কোলাবোরেশন আইডিয়া'
                              : 'Describe your partnership or sponsorship idea'
                        }
                        value={formData.reason}
                        onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                        style={{ ...inputStyle, resize: 'vertical' }}
                      />
                      <button type="submit" className="btn-lime" style={{ width: '100%' }}>
                        <Send size={15} />{' '}
                        {formTab === 'guest'
                          ? lang === 'bn'
                            ? 'অতিথি প্রস্তাব পাঠান'
                            : 'Submit Guest Nomination'
                          : lang === 'bn'
                            ? 'পার্টনারশিপ প্রস্তাব পাঠান'
                            : 'Send Partnership Inquiry'}
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 11. EDITORIAL PULL-QUOTE FOOTER (rajshamani.org Section 11) */}
        <footer
          style={{
            borderTop: '1px solid rgba(255,255,255,0.1)',
            padding: '56px 24px 96px',
            background: '#0f0f0f',
            textAlign: 'center',
          }}
        >
          <div style={{ maxWidth: 700, margin: '0 auto' }}>
            <div style={{ marginBottom: 20 }}>
              <DotcastLogo size="md" />
            </div>
            <p
              style={{
                fontStyle: 'italic',
                color: '#D1D5DB',
                fontSize: '1.05rem',
                lineHeight: 1.65,
                marginBottom: 14,
              }}
            >
              “You don’t need to know every answer on Day 1; you just need the courage to start asking better questions, every single week.”
            </p>
            <div
              style={{
                color: '#A3E635',
                fontSize: '0.78rem',
                fontWeight: 800,
                letterSpacing: '0.18em',
                marginBottom: 20,
              }}
            >
              – DOTCAST STUDIO
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '12px 20px', fontSize: '0.84rem' }}>
              <a href={YOUTUBE_CHANNEL_URL} target="_blank" rel="noreferrer" style={{ color: '#9CA3AF', textDecoration: 'none', whiteSpace: 'nowrap' }}>
                YouTube ↗
              </a>
              <a href={FACEBOOK_PAGE_URL} target="_blank" rel="noreferrer" style={{ color: '#9CA3AF', textDecoration: 'none', whiteSpace: 'nowrap' }}>
                Facebook ↗
              </a>
              <a href="#episodes" style={{ color: '#9CA3AF', textDecoration: 'none', whiteSpace: 'nowrap' }}>
                Episodes
              </a>
              <a href="#research-agent" style={{ color: '#9CA3AF', textDecoration: 'none', whiteSpace: 'nowrap' }}>
                Research Agent
              </a>
            </div>
          </div>
        </footer>
      </div>

      {/* EPISODE MODAL */}
      <EpisodeModal
        episode={selectedEpisode}
        onClose={() => setSelectedEpisode(null)}
        lang={lang}
      />

      {/* PLAYBOOK PREVIEW MODAL */}
      {activePlaybook && (
        <div
          onClick={() => setActivePlaybook(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 110,
            background: 'rgba(0, 0, 0, 0.85)',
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
            style={{ width: '100%', maxWidth: 560, padding: 28, position: 'relative', background: '#0a0a0a' }}
          >
            <button
              onClick={() => setActivePlaybook(null)}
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

            <div style={{ display: 'flex', gap: 8, marginBottom: 16, paddingRight: 40, flexWrap: 'wrap' }}>
              {PLAYBOOKS.map((pb, idx) => (
                <button
                  key={pb.id}
                  onClick={() => setActivePlaybook(pb)}
                  style={{
                    padding: '6px 12px',
                    borderRadius: 999,
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '0.76rem',
                    fontWeight: 700,
                    background: activePlaybook.id === pb.id ? '#A3E635' : 'rgba(255,255,255,0.08)',
                    color: activePlaybook.id === pb.id ? '#050505' : '#D1D5DB',
                  }}
                >
                  Guide 0{idx + 1}: {pb.tag}
                </button>
              ))}
            </div>

            <span style={{ color: '#A3E635', fontSize: '0.75rem', fontWeight: 800 }}>
              {activePlaybook.tag} • {activePlaybook.pages}
            </span>
            <h3 style={{ fontSize: '1.4rem', marginTop: 6, marginBottom: 10 }}>{activePlaybook.title}</h3>
            <p style={{ color: '#9CA3AF', fontSize: '0.92rem', marginBottom: 18 }}>{activePlaybook.desc}</p>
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
                  <span style={{ fontSize: '0.9rem', color: '#E5E7EB' }}>{b}</span>
                </div>
              ))}
            </div>
            <a href={YOUTUBE_CHANNEL_URL} target="_blank" rel="noreferrer" className="btn-lime" style={{ width: '100%' }}>
              Watch Related Episodes on YouTube <ExternalLink size={15} />
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

const circleBtnStyle = {
  width: 36,
  height: 36,
  borderRadius: '50%',
  background: 'rgba(255,255,255,0.06)',
  border: '1px solid rgba(255,255,255,0.14)',
  color: '#FFFFFF',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer',
};

const inputStyle = {
  width: '100%',
  padding: '13px 16px',
  borderRadius: 12,
  background: '#050505',
  border: '1px solid rgba(255, 255, 255, 0.14)',
  color: '#FFFFFF',
  fontSize: '0.92rem',
  outline: 'none',
  fontFamily: 'inherit',
};
