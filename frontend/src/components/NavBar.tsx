import { useLanguage } from '../context/LanguageContext';

interface NavBarProps {
  currentScreen?: string;
  onGoHome?: () => void;
  onOpenAbout: () => void;
  onOpenHowToPlay: () => void;
}

export function NavBar({
  currentScreen = 'HOME',
  onGoHome,
  onOpenAbout,
  onOpenHowToPlay,
}: NavBarProps) {
  const { lang, toggleLang, t } = useLanguage();

  return (
    <header className="navbar-container" role="navigation" aria-label="Main navigation">
      <div className="navbar-inner">
        <button type="button" className="brand-lockup" onClick={onGoHome} aria-label="SYNQ home">
          <span className="brand-mark">S</span>
          <span>SYNQ</span>
        </button>
        <nav className="navbar-desktop-links" aria-label="SYNQ pages">
          <button
            type="button"
            className={currentScreen === 'HOW_TO_PLAY' ? 'is-active' : ''}
            onClick={onOpenHowToPlay}
          >
            {t.navHowToPlay}
          </button>
          <button
            type="button"
            className={currentScreen === 'ABOUT' ? 'is-active' : ''}
            onClick={onOpenAbout}
          >
            {t.navAboutUs}
          </button>
          <button type="button" onClick={toggleLang}>
            {lang === 'en' ? 'हिन्दी' : 'EN'}
          </button>
        </nav>
      </div>
    </header>
  );
}
