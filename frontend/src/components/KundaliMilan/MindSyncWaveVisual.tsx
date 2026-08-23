import { useLanguage } from '../../context/LanguageContext';

export function MindSyncWaveVisual() {
  const { lang } = useLanguage();

  return (
    <div className="mindsync-visual-card" aria-label="Instinct Sync Wave Visual">
      <div className="mindsync-visual-header">
        <div className="mindsync-live-pill">
          <span className="live-wave-dot" />
          <span className="live-wave-text">
            {lang === 'hi' ? 'इंस्टिंक्ट टेलीपैथी सिंक' : 'INSTINCT TELEPATHY ENGINE'}
          </span>
        </div>
        <span className="mindsync-speed-tag">
          {lang === 'hi' ? '⚡ 0.2s इंस्टेंट चॉइस' : '⚡ 0.2s Instant Choices'}
        </span>
      </div>

      <div className="mindsync-wave-svg-wrap">
        <svg
          viewBox="0 0 380 90"
          className="mindsync-wave-svg"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="waveGradLeft" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FF3CAC" />
              <stop offset="100%" stopColor="#7B2FBE" />
            </linearGradient>

            <linearGradient id="waveGradRight" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#7B2FBE" />
              <stop offset="100%" stopColor="#00E5A0" />
            </linearGradient>

            <filter id="waveGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Background */}
          <rect x="0" y="0" width="380" height="90" rx="12" fill="#17032C" />

          {/* Waveform Left Player */}
          <path
            d="M 20 45 Q 50 15 80 45 T 140 45 T 190 45"
            stroke="url(#waveGradLeft)"
            strokeWidth="2.5"
            fill="none"
            filter="url(#waveGlow)"
          />

          {/* Waveform Right Player */}
          <path
            d="M 190 45 Q 240 75 290 45 T 350 45 T 370 45"
            stroke="url(#waveGradRight)"
            strokeWidth="2.5"
            fill="none"
            filter="url(#waveGlow)"
          />

          {/* Central Synchronized Resonance Node */}
          <g transform="translate(190, 45)">
            <circle r="18" fill="#2E0854" stroke="#00E5A0" strokeWidth="2" filter="url(#waveGlow)" />
            <circle r="10" fill="#FF3CAC" />
            <text x="0" y="4" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="900">⚡</text>
          </g>

          {/* Left Player Marker */}
          <g transform="translate(45, 45)">
            <circle r="14" fill="#2B054A" stroke="#FF3CAC" strokeWidth="1.5" />
            <text x="0" y="4" textAnchor="middle" fontSize="10">🧠</text>
            <text x="0" y="24" textAnchor="middle" fill="#FF80BF" fontSize="7.5" fontWeight="800" fontFamily="Outfit, sans-serif">
              {lang === 'hi' ? 'आप' : 'YOU'}
            </text>
          </g>

          {/* Right Player Marker */}
          <g transform="translate(335, 45)">
            <circle r="14" fill="#0D3B3D" stroke="#00E5A0" strokeWidth="1.5" />
            <text x="0" y="4" textAnchor="middle" fontSize="10">❤️</text>
            <text x="0" y="24" textAnchor="middle" fill="#A7FFEB" fontSize="7.5" fontWeight="800" fontFamily="Outfit, sans-serif">
              {lang === 'hi' ? 'दोस्त' : 'FRIEND'}
            </text>
          </g>
        </svg>
      </div>

      <div className="mindsync-footer-stats">
        <span className="sync-stat">🎯 {lang === 'hi' ? 'समान निर्णय = मैच' : 'Same Choice = Match'}</span>
        <span className="sync-stat">💭 {lang === 'hi' ? 'डीप साइकोलॉजी राउंड्स' : 'Deep Psychology Rounds'}</span>
        <span className="sync-stat">🔥 {lang === 'hi' ? 'लाइव स्ट्रीक पॉइंट्स' : 'Live Streak Points'}</span>
      </div>
    </div>
  );
}
