import { useLanguage } from '../../context/LanguageContext';

export function LokiMultiverseTimeline() {
  const { lang } = useLanguage();

  return (
    <div className="loki-multiverse-divider" aria-label="Loki Sacred Timeline Multiverse Nexus">
      
      {/* Desktop Vertical Sacred Timeline Column */}
      <div className="loki-timeline-desktop">
        <svg
          viewBox="0 0 70 650"
          className="loki-timeline-svg"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Loki Emerald to Celestial Gold Timeline Gradient */}
            <linearGradient id="lokiTimelineGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#00E5A0" />
              <stop offset="25%" stopColor="#50FA7B" />
              <stop offset="50%" stopColor="#FFD700" />
              <stop offset="75%" stopColor="#FF3CAC" />
              <stop offset="100%" stopColor="#7B2FBE" />
            </linearGradient>

            <linearGradient id="branchGradLeft" x1="100%" y1="0%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#00E5A0" />
              <stop offset="100%" stopColor="#FF3CAC" stopOpacity="0" />
            </linearGradient>

            <linearGradient id="branchGradRight" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FFD700" />
              <stop offset="100%" stopColor="#7B2FBE" stopOpacity="0" />
            </linearGradient>

            <radialGradient id="nexusCoreGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#00E5A0" stopOpacity="0.8" />
              <stop offset="40%" stopColor="#FFD700" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#150228" stopOpacity="0" />
            </radialGradient>

            <filter id="lokiGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>

            <filter id="intenseGlow" x="-100%" y="-100%" width="300%" height="300%">
              <feGaussianBlur stdDeviation="6" result="blur2" />
              <feComposite in="SourceGraphic" in2="blur2" operator="over" />
            </filter>
          </defs>

          {/* Central Sacred Timeline Beam */}
          <path
            d="M 35 0 Q 38 150 35 325 Q 32 500 35 650"
            stroke="url(#lokiTimelineGrad)"
            strokeWidth="3.5"
            filter="url(#lokiGlow)"
          />
          <path
            d="M 35 0 Q 38 150 35 325 Q 32 500 35 650"
            stroke="#FFFFFF"
            strokeWidth="1.2"
            opacity="0.9"
          />

          {/* Multiverse Branching Strands (Loki Yggdrasil effect) */}
          {/* Top Left Branches towards Game */}
          <path d="M 35 80 Q 15 60 0 65" stroke="url(#branchGradLeft)" strokeWidth="2" strokeDasharray="3 2" />
          <path d="M 35 140 Q 10 125 0 135" stroke="url(#branchGradLeft)" strokeWidth="2.5" />
          <path d="M 35 220 Q 15 200 0 210" stroke="url(#branchGradLeft)" strokeWidth="2" />
          <path d="M 35 440 Q 15 420 0 430" stroke="url(#branchGradLeft)" strokeWidth="2.5" />
          <path d="M 35 520 Q 10 500 0 510" stroke="url(#branchGradLeft)" strokeWidth="2" strokeDasharray="3 2" />

          {/* Top Right Branches towards Kundali */}
          <path d="M 35 80 Q 55 60 70 65" stroke="url(#branchGradRight)" strokeWidth="2" strokeDasharray="3 2" />
          <path d="M 35 140 Q 60 125 70 135" stroke="url(#branchGradRight)" strokeWidth="2.5" />
          <path d="M 35 220 Q 55 200 70 210" stroke="url(#branchGradRight)" strokeWidth="2" />
          <path d="M 35 440 Q 55 420 70 430" stroke="url(#branchGradRight)" strokeWidth="2.5" />
          <path d="M 35 520 Q 60 500 70 510" stroke="url(#branchGradRight)" strokeWidth="2" strokeDasharray="3 2" />

          {/* Glowing Quantum Resonance Nodes along timeline */}
          <circle cx="35" cy="140" r="5" fill="#00E5A0" filter="url(#lokiGlow)" />
          <circle cx="35" cy="220" r="4" fill="#FFD700" filter="url(#lokiGlow)" />
          <circle cx="35" cy="440" r="4.5" fill="#FF3CAC" filter="url(#lokiGlow)" />
          <circle cx="35" cy="520" r="5" fill="#00E5A0" filter="url(#lokiGlow)" />

          {/* Central Multiverse Nexus Orb (Temporal Loom Core) */}
          <g transform="translate(35, 325)">
            <circle r="30" fill="url(#nexusCoreGlow)" />
            <circle r="22" fill="#140226" stroke="#00E5A0" strokeWidth="2" filter="url(#intenseGlow)" />
            <circle r="16" fill="#2D0652" stroke="#FFD700" strokeWidth="1.5" />
            
            {/* Spinning Temporal Rings */}
            <circle r="20" stroke="rgba(255, 60, 172, 0.7)" strokeWidth="1" strokeDasharray="4 3" />

            {/* Central Temporal Glyph */}
            <text x="0" y="4" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="900">
              ⚡
            </text>
          </g>
        </svg>

        <div className="loki-nexus-badge">
          <span className="nexus-text-top">MULTIVERSE</span>
          <span className="nexus-text-bot">TIMELINE SYNC</span>
        </div>
      </div>

      {/* Mobile Horizontal Multiverse Bridge */}
      <div className="loki-timeline-mobile">
        <div className="loki-mobile-line-left" />
        <div className="loki-mobile-core">
          <span className="mobile-core-pulse" />
          <span className="mobile-core-icon">🪐 ⚡ 🎮</span>
          <span className="mobile-core-title">
            {lang === 'hi' ? 'मल्टीवर्स टाइमलाइन • इंस्टिंक्ट + कुंडली' : 'MULTIVERSE NEXUS • INSTINCT + KUNDALI'}
          </span>
        </div>
        <div className="loki-mobile-line-right" />
      </div>

    </div>
  );
}
