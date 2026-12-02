import { Mic, ExternalLink, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { YOUTUBE_CHANNEL_URL } from '../data/episodes';

export function DotcastLogo({ size = 'md' }) {
  const fontSize = size === 'lg' ? '2rem' : '1.45rem';
  const circleSize = size === 'lg' ? 30 : 23;
  const iconSize = size === 'lg' ? 17 : 13;

  return (
    <a
      href="#"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        textDecoration: 'none',
        gap: '2px',
        fontFamily: "'Space Grotesk', sans-serif",
        fontWeight: 700,
        fontSize,
        color: '#FFFFFF',
        letterSpacing: '-0.04em',
        lineHeight: 1,
      }}
    >
      <span>d</span>
      <span
        style={{
          width: circleSize,
          height: circleSize,
          borderRadius: '50%',
          backgroundColor: '#A3E635',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 1px',
          boxShadow: '0 0 14px rgba(163, 230, 53, 0.45)',
        }}
      >
        <Mic size={iconSize} color="#002244" strokeWidth={2.7} />
      </span>
      <span>tcast</span>
    </a>
  );
}

export default function Navbar({ lang, setLang, t }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        background: 'rgba(0, 18, 36, 0.8)',
        backdropFilter: 'blur(18px)',
        WebkitBackdropFilter: 'blur(18px)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
      }}
    >
      <div
        className="container"
        style={{
          height: 74,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <DotcastLogo />
        </div>

        {/* Desktop Nav */}
        <nav
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 26,
          }}
          className="desktop-nav"
        >
          <a href="#about" className="nav-link">
            {t.nav.about}
          </a>
          <a href="#episodes" className="nav-link">
            {t.nav.episodes}
          </a>
          <a href="#clips" className="nav-link">
            {t.nav.clips || 'Reels'}
          </a>
          <a href="#research-agent" className="nav-link">
            {t.nav.agent || 'AI Agent'}
          </a>
          <a href="#playbooks" className="nav-link">
            {t.nav.playbooks}
          </a>
          <a href="#suggest" className="nav-link">
            {t.nav.suggest}
          </a>
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {/* Language Switcher */}
          <button
            onClick={() => setLang(lang === 'en' ? 'bn' : 'en')}
            aria-label="Toggle language"
            style={{
              background: 'rgba(255, 255, 255, 0.06)',
              border: '1px solid rgba(255, 255, 255, 0.14)',
              color: '#F8FAFC',
              padding: '7px 12px',
              borderRadius: 999,
              cursor: 'pointer',
              fontSize: '0.8rem',
              fontWeight: 700,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <span style={{ color: lang === 'en' ? '#A3E635' : '#94A3B8' }}>EN</span>
            <span style={{ opacity: 0.35 }}>/</span>
            <span style={{ color: lang === 'bn' ? '#A3E635' : '#94A3B8' }}>বাংলা</span>
          </button>

          <a
            href={YOUTUBE_CHANNEL_URL}
            target="_blank"
            rel="noreferrer"
            className="btn-lime desktop-cta"
            style={{ padding: '9px 18px', fontSize: '0.85rem' }}
          >
            <span>{t.nav.watchYt}</span>
            <ExternalLink size={14} />
          </a>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="mobile-menu-btn"
            aria-label="Menu"
            style={{
              background: 'transparent',
              border: '1px solid rgba(255,255,255,0.15)',
              color: '#fff',
              borderRadius: 10,
              padding: 8,
              cursor: 'pointer',
              display: 'none',
            }}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div
          style={{
            padding: '16px 24px 24px',
            borderTop: '1px solid rgba(255,255,255,0.08)',
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
            background: '#00152B',
          }}
        >
          <a href="#about" onClick={() => setMobileOpen(false)} className="nav-link">
            {t.nav.about}
          </a>
          <a href="#episodes" onClick={() => setMobileOpen(false)} className="nav-link">
            {t.nav.episodes}
          </a>
          <a href="#clips" onClick={() => setMobileOpen(false)} className="nav-link">
            {t.nav.clips || 'Reels'}
          </a>
          <a href="#research-agent" onClick={() => setMobileOpen(false)} className="nav-link">
            {t.nav.agent || 'AI Agent'}
          </a>
          <a href="#playbooks" onClick={() => setMobileOpen(false)} className="nav-link">
            {t.nav.playbooks}
          </a>
          <a href="#suggest" onClick={() => setMobileOpen(false)} className="nav-link">
            {t.nav.suggest}
          </a>
          <a
            href={YOUTUBE_CHANNEL_URL}
            target="_blank"
            rel="noreferrer"
            className="btn-lime"
            style={{ width: '100%' }}
          >
            {t.nav.watchYt} <ExternalLink size={15} />
          </a>
        </div>
      )}

      <style>{`
        .nav-link {
          color: #CBD5E1;
          text-decoration: none;
          font-size: 0.92rem;
          font-weight: 500;
          transition: color 0.2s ease;
        }
        .nav-link:hover {
          color: #A3E635;
        }
        @media (max-width: 860px) {
          .desktop-nav, .desktop-cta {
            display: none !important;
          }
          .mobile-menu-btn {
            display: inline-flex !important;
          }
        }
      `}</style>
    </header>
  );
}
