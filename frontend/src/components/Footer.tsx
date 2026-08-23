import { useState, useEffect } from 'react';
import { api } from '../services/api';
import { SynqLogo } from './SynqLogo';
import { useLanguage } from '../context/LanguageContext';

interface FooterProps {
  onOpenHowToPlay?: () => void;
  onOpenAbout?: () => void;
  onOpenKundali?: () => void;
  onShareApp?: () => void;
}

export function Footer({ onOpenHowToPlay, onOpenAbout, onOpenKundali, onShareApp }: FooterProps) {
  const { t, lang } = useLanguage();
  const [visitorCount, setVisitorCount] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('tt_visitor_count');
      if (saved) {
        const parsed = parseInt(saved, 10);
        if (!isNaN(parsed) && parsed >= 10000) return parsed;
      }
    } catch {}
    return 10482;
  });
  const [isIncrementing, setIsIncrementing] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function fetchAndUpdateStats() {
      try {
        const res = await api.getStats();
        if (res && res.data && typeof res.data.visitorCount === 'number') {
          if (isMounted) {
            setVisitorCount((prev) => {
              if (prev !== res.data!.visitorCount) {
                setIsIncrementing(true);
                setTimeout(() => {
                  if (isMounted) setIsIncrementing(false);
                }, 1000);
              }
              return res.data!.visitorCount;
            });
            try {
              localStorage.setItem('tt_visitor_count', String(res.data.visitorCount));
            } catch {}
          }
        }
      } catch {
        if (isMounted) {
          setVisitorCount((prev) => {
            const next = prev + 1;
            try {
              localStorage.setItem('tt_visitor_count', String(next));
            } catch {}
            return next;
          });
        }
      }
    }

    fetchAndUpdateStats();
    const interval = setInterval(fetchAndUpdateStats, 25000);

    function handleVisibilityChange() {
      if (document.visibilityState === 'visible') {
        fetchAndUpdateStats();
      }
    }
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      isMounted = false;
      clearInterval(interval);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  async function handleDefaultShare() {
    if (onShareApp) {
      onShareApp();
      return;
    }
    const url = window.location.origin;
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'SYNQ — Instincts & Astrological Compatibility',
          text: lang === 'hi' ? 'मेरे साथ SYNQ खेलें और कुंडली मिलान चेक करें!' : 'Play THIS ⚡ THAT and check our Kundali compatibility on SYNQ!',
          url,
        });
        return;
      } catch {}
    }
    try {
      await navigator.clipboard.writeText(url);
    } catch {}
  }

  return (
    <footer className="pro-footer" role="contentinfo">
      {/* Top Banner: Brand + Live Synchronicity Counter */}
      <div className="pro-footer-top">
        <div className="pro-footer-brand-col">
          <div className="pro-footer-logo">
            <SynqLogo size="sm" showText={true} />
          </div>
          <p className="pro-footer-description">
            {t.footerDesc}
          </p>
        </div>

        <div className="pro-footer-counter-card">
          <div className="pro-counter-indicator">
            <span className="pro-pulse-dot" />
            <span className="pro-counter-label">{lang === 'hi' ? 'लाइव सिंक काउंटर' : 'LIVE SYNCHRONICITY'}</span>
          </div>
          <div className="pro-counter-number-row">
            <span className={`pro-count-number ${isIncrementing ? 'bump' : ''}`}>
              {visitorCount.toLocaleString()}
            </span>
            <span className="pro-count-sub">{t.footerMindsSynced}</span>
          </div>
        </div>
      </div>

      {/* Trust & Scientific Architecture Badges */}
      <div className="pro-footer-badges">
        <div className="pro-badge-item">
          <span className="pro-badge-icon">⚡</span>
          <span>{lang === 'hi' ? 'इंस्टिंक्ट साइकोलॉजी' : 'Instinct Psychology'}</span>
        </div>
        <div className="pro-badge-item">
          <span className="pro-badge-icon">🪐</span>
          <span>{lang === 'hi' ? 'लाहिरी अयनांश एस्ट्रोनॉमी' : 'Swiss Ephemeris Astronomy'}</span>
        </div>
        <div className="pro-badge-item">
          <span className="pro-badge-icon">🔒</span>
          <span>{lang === 'hi' ? '100% निजी एवं सुरक्षित' : 'End-to-End Private'}</span>
        </div>
        <div className="pro-badge-item">
          <span className="pro-badge-icon">🇮🇳</span>
          <span>{lang === 'hi' ? 'भारत में निर्मित' : 'Engineered in India'}</span>
        </div>
      </div>

      {/* Navigation Links */}
      <div className="pro-footer-links-row">
        {onOpenHowToPlay && (
          <button
            type="button"
            className="pro-link-btn"
            onClick={onOpenHowToPlay}
            id="pro-footer-howtoplay"
          >
            {t.navHowToPlay}
          </button>
        )}
        {onOpenAbout && (
          <button
            type="button"
            className="pro-link-btn"
            onClick={onOpenAbout}
            id="pro-footer-about"
          >
            {t.navAboutUs}
          </button>
        )}
        {onOpenKundali && (
          <button
            type="button"
            className="pro-link-btn"
            onClick={onOpenKundali}
            id="pro-footer-kundali"
          >
            🪐 {t.kundaliTitle}
          </button>
        )}
        <button
          type="button"
          className="pro-link-btn"
          onClick={handleDefaultShare}
          id="pro-footer-share"
        >
          🔗 {lang === 'hi' ? 'ऐप शेयर करें' : 'Share App'}
        </button>
      </div>

      {/* Bottom Meta & Copyright */}
      <div className="pro-footer-bottom">
        <span>© {new Date().getFullYear()} {t.footerRights}</span>
      </div>
    </footer>
  );
}
