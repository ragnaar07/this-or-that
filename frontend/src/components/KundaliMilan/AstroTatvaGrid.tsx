import { useLanguage } from '../../context/LanguageContext';

export function AstroTatvaGrid() {
  const { lang } = useLanguage();

  const tatvas = [
    {
      icon: '🔥',
      nameEn: 'Agni (Fire)',
      nameHi: 'अग्नि (Fire)',
      rashis: 'Aries • Leo • Sagittarius',
      traitEn: 'Passionate, bold & dynamic',
      traitHi: 'उत्साही, साहसी एवं ऊर्जावान',
      accent: '#ff7a45',
      tone: 'fire',
    },
    {
      icon: '🌿',
      nameEn: 'Prithvi (Earth)',
      nameHi: 'पृथ्वी (Earth)',
      rashis: 'Taurus • Virgo • Capricorn',
      traitEn: 'Grounded, loyal & dependable',
      traitHi: 'स्थिर, विश्वासी एवं व्यावहारिक',
      accent: '#48d597',
      tone: 'earth',
    },
    {
      icon: '💨',
      nameEn: 'Vayu (Air)',
      nameHi: 'वायु (Air)',
      rashis: 'Gemini • Libra • Aquarius',
      traitEn: 'Intellectual, social & curious',
      traitHi: 'विचारशील, बातूनी एवं स्वतंत्र',
      accent: '#a78bfa',
      tone: 'air',
    },
    {
      icon: '💧',
      nameEn: 'Jala (Water)',
      nameHi: 'जल (Water)',
      rashis: 'Cancer • Scorpio • Pisces',
      traitEn: 'Empathetic, intuitive & deep',
      traitHi: 'कोमल, भावुक एवं आत्मिक जुड़ाव',
      accent: '#38bdf8',
      tone: 'water',
    },
  ];

  return (
    <div className="tatva-grid-card" aria-label="4 Vedic Elements Compatibility Dynamics">
      <div className="tatva-header">
        <div className="tatva-badge">
          <span className="tatva-badge-icon">✨</span>
          <span className="tatva-badge-text">
            {lang === 'hi' ? '4 वैदिक तत्व एवं स्वभाव सिंक' : '4 VEDIC TATVAS & NATURE SYNC'}
          </span>
        </div>
        <span className="tatva-sub">
          {lang === 'hi' ? 'राशि तत्व सामंजस्य' : 'Elemental Synergy'}
        </span>
      </div>

      <div className="tatva-items-grid">
        {tatvas.map((t, idx) => (
          <div
            key={idx}
            className={`tatva-item-box tatva-item-box--${t.tone}`}
            style={{ borderLeftColor: t.accent }}
          >
            <div className="tatva-top-row">
              <span className="tatva-icon">{t.icon}</span>
              <strong className="tatva-name">{lang === 'hi' ? t.nameHi : t.nameEn}</strong>
            </div>
            <span className="tatva-rashis">{t.rashis}</span>
            <p className="tatva-trait">{lang === 'hi' ? t.traitHi : t.traitEn}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
