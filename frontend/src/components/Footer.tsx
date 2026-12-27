import { useState, useEffect } from 'react';
import { api } from '../services/api';
import { SynqLogo } from './SynqLogo';
import { useLanguage } from '../context/LanguageContext';

interface FooterProps {
  onOpenHowToPlay?: () => void;
  onOpenAbout?: () => void;
  onShareApp?: () => void;
}

export function Footer({ onOpenHowToPlay, onOpenAbout, onShareApp }: FooterProps) {
  const { t, lang } = useLanguage();
  const shortDescription = lang === 'hi'
    ? 'दोस्तों के साथ तेज़ इंस्टिंक्ट मैचिंग.'
    : 'Fast instinct matching with friends.';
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
          title: 'THIS OR THAT — Free Online Game',
          text: lang === 'hi'
            ? 'THIS OR THAT खेलें — दोस्तों या पार्टनर के साथ लाइव माइंड-मैचिंग!'
            : 'Play THIS OR THAT — a free live mind-matching game for friends and couples!',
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
    <footer className="pro-footer pro-footer--minimal" role="contentinfo">
      <div className="pro-footer-top">
        <div className="pro-footer-brand-col">
          <div className="pro-footer-logo">
            <SynqLogo size="sm" showText={true} />
          </div>
          <p className="pro-footer-description">
            {shortDescription}
          </p>
        </div>

        <div className="pro-footer-live-stat" aria-label={`${visitorCount.toLocaleString()} ${t.footerMindsSynced}`}>
          <span className="pro-pulse-dot" aria-hidden="true" />
          <span className={`pro-count-number ${isIncrementing ? 'bump' : ''}`}>
            {visitorCount.toLocaleString()}
          </span>
          <span className="pro-count-sub">{t.footerMindsSynced}</span>
        </div>
      </div>

      <nav className="pro-footer-links-row" aria-label="Footer navigation">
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
        <button
          type="button"
          className="pro-link-btn"
          onClick={handleDefaultShare}
          id="pro-footer-share"
        >
          {lang === 'hi' ? 'ऐप शेयर करें' : 'Share'}
        </button>
      </nav>

      <div className="pro-footer-bottom">
        <span>© {new Date().getFullYear()} SYNQ</span>
      </div>
    </footer>
  );
}
