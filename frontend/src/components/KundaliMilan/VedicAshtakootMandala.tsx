import { useLanguage } from '../../context/LanguageContext';

export function VedicAshtakootMandala() {
  const { lang } = useLanguage();

  return (
    <div className="vedic-mandala-card" aria-label="36-Gun Vedic Ashtakoot Mandala">
      <div className="mandala-header">
        <div className="mandala-badge">
          <span className="mandala-badge-icon">🪐</span>
          <span className="mandala-badge-text">
            {lang === 'hi' ? 'वैदिक अष्टकूट चक्र (36 गुण)' : 'VEDIC ASHTAKOOT MANDALA (36 GUNAS)'}
          </span>
        </div>
        <span className="mandala-sub-pill">
          {lang === 'hi' ? 'खगोलीय सामंजस्य' : 'Astronomical Alignment'}
        </span>
      </div>

      <div className="mandala-svg-wrap">
        <svg
          viewBox="0 0 420 220"
          className="vedic-mandala-svg"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <radialGradient id="mandalaCenterGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFD700" stopOpacity="0.35" />
              <stop offset="50%" stopColor="#7B2FBE" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#150228" stopOpacity="0" />
            </radialGradient>

            <linearGradient id="goldRing" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F6D365" />
              <stop offset="50%" stopColor="#FDA085" />
              <stop offset="100%" stopColor="#F6D365" />
            </linearGradient>

            <linearGradient id="neonPinkViolet" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FF3CAC" />
              <stop offset="50%" stopColor="#7B2FBE" />
              <stop offset="100%" stopColor="#00E5A0" />
            </linearGradient>

            <filter id="goldenAura" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Background Card */}
          <rect x="2" y="2" width="416" height="216" rx="16" fill="#130324" stroke="rgba(212, 175, 55, 0.35)" strokeWidth="1.2" />

          {/* Central Radial Light Glow */}
          <circle cx="210" cy="110" r="100" fill="url(#mandalaCenterGlow)" />

          {/* Outer Astrological Orbital Track */}
          <circle cx="210" cy="110" r="88" stroke="rgba(255, 255, 255, 0.12)" strokeWidth="1" strokeDasharray="3 3" />
          <circle cx="210" cy="110" r="76" stroke="url(#goldRing)" strokeWidth="1.5" opacity="0.75" />
          <circle cx="210" cy="110" r="62" stroke="rgba(123, 47, 190, 0.4)" strokeWidth="1" strokeDasharray="4 2" />
          <circle cx="210" cy="110" r="48" stroke="url(#neonPinkViolet)" strokeWidth="2" opacity="0.85" />

          {/* Sacred Geometry 8-Pointed Star (Ashtakona Yantra) */}
          <g stroke="rgba(246, 211, 101, 0.45)" strokeWidth="1">
            <polygon points="210,64 242,110 210,156 178,110" />
            <polygon points="210,64 242,110 210,156 178,110" transform="rotate(45 210 110)" />
          </g>

          {/* 8 Kootas Node Markers with Points */}
          {/* 1. Varna (Top) */}
          <g transform="translate(210, 26)">
            <circle r="14" fill="#25053D" stroke="#00E5A0" strokeWidth="1.5" />
            <text x="0" y="4" textAnchor="middle" fill="#00E5A0" fontSize="9" fontWeight="900" fontFamily="Outfit, sans-serif">1V</text>
            <text x="0" y="-18" textAnchor="middle" fill="#FFFFFF" fontSize="7.5" fontWeight="700" fontFamily="Outfit, sans-serif">Varna</text>
          </g>

          {/* 2. Vashya (Top Right) */}
          <g transform="translate(276, 52)">
            <circle r="14" fill="#25053D" stroke="#FF3CAC" strokeWidth="1.5" />
            <text x="0" y="4" textAnchor="middle" fill="#FF3CAC" fontSize="9" fontWeight="900" fontFamily="Outfit, sans-serif">2V</text>
            <text x="18" y="-4" textAnchor="start" fill="#E2D9F3" fontSize="7.5" fontWeight="700" fontFamily="Outfit, sans-serif">Vashya</text>
          </g>

          {/* 3. Tara (Right) */}
          <g transform="translate(302, 110)">
            <circle r="14" fill="#25053D" stroke="#F6D365" strokeWidth="1.5" />
            <text x="0" y="4" textAnchor="middle" fill="#F6D365" fontSize="9" fontWeight="900" fontFamily="Outfit, sans-serif">3T</text>
            <text x="18" y="3" textAnchor="start" fill="#E2D9F3" fontSize="7.5" fontWeight="700" fontFamily="Outfit, sans-serif">Tara</text>
          </g>

          {/* 4. Yoni (Bottom Right) */}
          <g transform="translate(276, 168)">
            <circle r="14" fill="#25053D" stroke="#00E5A0" strokeWidth="1.5" />
            <text x="0" y="4" textAnchor="middle" fill="#00E5A0" fontSize="9" fontWeight="900" fontFamily="Outfit, sans-serif">4Y</text>
            <text x="18" y="10" textAnchor="start" fill="#E2D9F3" fontSize="7.5" fontWeight="700" fontFamily="Outfit, sans-serif">Yoni</text>
          </g>

          {/* 5. Graha Maitri (Bottom) */}
          <g transform="translate(210, 194)">
            <circle r="14" fill="#25053D" stroke="#FF3CAC" strokeWidth="1.5" />
            <text x="0" y="4" textAnchor="middle" fill="#FF3CAC" fontSize="9" fontWeight="900" fontFamily="Outfit, sans-serif">5G</text>
            <text x="0" y="24" textAnchor="middle" fill="#FFFFFF" fontSize="7.5" fontWeight="700" fontFamily="Outfit, sans-serif">Graha Maitri</text>
          </g>

          {/* 6. Gana (Bottom Left) */}
          <g transform="translate(144, 168)">
            <circle r="14" fill="#25053D" stroke="#F6D365" strokeWidth="1.5" />
            <text x="0" y="4" textAnchor="middle" fill="#F6D365" fontSize="9" fontWeight="900" fontFamily="Outfit, sans-serif">6G</text>
            <text x="-18" y="10" textAnchor="end" fill="#E2D9F3" fontSize="7.5" fontWeight="700" fontFamily="Outfit, sans-serif">Gana</text>
          </g>

          {/* 7. Bhakoot (Left) */}
          <g transform="translate(118, 110)">
            <circle r="14" fill="#25053D" stroke="#00E5A0" strokeWidth="1.5" />
            <text x="0" y="4" textAnchor="middle" fill="#00E5A0" fontSize="9" fontWeight="900" fontFamily="Outfit, sans-serif">7B</text>
            <text x="-18" y="3" textAnchor="end" fill="#E2D9F3" fontSize="7.5" fontWeight="700" fontFamily="Outfit, sans-serif">Bhakoot</text>
          </g>

          {/* 8. Nadi (Top Left) */}
          <g transform="translate(144, 52)">
            <circle r="14" fill="#25053D" stroke="#FF3CAC" strokeWidth="1.5" />
            <text x="0" y="4" textAnchor="middle" fill="#FF3CAC" fontSize="9" fontWeight="900" fontFamily="Outfit, sans-serif">8N</text>
            <text x="-18" y="-4" textAnchor="end" fill="#E2D9F3" fontSize="7.5" fontWeight="700" fontFamily="Outfit, sans-serif">Nadi</text>
          </g>

          {/* Central 36-Gun Glowing Core */}
          <g transform="translate(210, 110)">
            <circle r="26" fill="#1C0333" stroke="url(#goldRing)" strokeWidth="2" filter="url(#goldenAura)" />
            <circle r="20" fill="#2E0854" />
            
            <text x="0" y="-3" textAnchor="middle" fill="#FFF176" fontSize="13" fontWeight="900" fontFamily="Outfit, sans-serif">
              36
            </text>
            <text x="0" y="11" textAnchor="middle" fill="#00E5A0" fontSize="7.5" fontWeight="900" fontFamily="Outfit, sans-serif" letterSpacing="0.8">
              GUNAS
            </text>
          </g>

          {/* Left Decorative Astrological Tags */}
          <g transform="translate(45, 60)">
            <rect x="-35" y="-10" width="70" height="20" rx="10" fill="rgba(255,60,172,0.15)" stroke="rgba(255,60,172,0.5)" strokeWidth="1" />
            <text x="0" y="3" textAnchor="middle" fill="#FF80BF" fontSize="8" fontWeight="800" fontFamily="Outfit, sans-serif">
              ☀️ SURYA
            </text>
          </g>
          <g transform="translate(45, 160)">
            <rect x="-35" y="-10" width="70" height="20" rx="10" fill="rgba(0,229,160,0.15)" stroke="rgba(0,229,160,0.5)" strokeWidth="1" />
            <text x="0" y="3" textAnchor="middle" fill="#A7FFEB" fontSize="8" fontWeight="800" fontFamily="Outfit, sans-serif">
              🌙 CHANDRA
            </text>
          </g>

          {/* Right Decorative Planetary Tags */}
          <g transform="translate(375, 60)">
            <rect x="-35" y="-10" width="70" height="20" rx="10" fill="rgba(246,211,101,0.15)" stroke="rgba(246,211,101,0.5)" strokeWidth="1" />
            <text x="0" y="3" textAnchor="middle" fill="#FFE082" fontSize="8" fontWeight="800" fontFamily="Outfit, sans-serif">
              ⭐ NAKSHATRA
            </text>
          </g>
          <g transform="translate(375, 160)">
            <rect x="-35" y="-10" width="70" height="20" rx="10" fill="rgba(123,47,190,0.2)" stroke="rgba(123,47,190,0.6)" strokeWidth="1" />
            <text x="0" y="3" textAnchor="middle" fill="#E1BEE7" fontSize="8" fontWeight="800" fontFamily="Outfit, sans-serif">
              🧬 DNA WAVE
            </text>
          </g>
        </svg>
      </div>

      <div className="mandala-bottom-features">
        <div className="mandala-feat-item">
          <span className="feat-dot green-dot" />
          <span>{lang === 'hi' ? '1-8 अंक विभाजन (Total 36)' : '1-8 Scale Distribution (Total 36)'}</span>
        </div>
        <div className="mandala-feat-item">
          <span className="feat-dot gold-dot" />
          <span>{lang === 'hi' ? 'लाहिरी अयनांश गणना' : 'Lahiri Ayanamsa Precision'}</span>
        </div>
        <div className="mandala-feat-item">
          <span className="feat-dot pink-dot" />
          <span>{lang === 'hi' ? '27 नक्षत्र एवं 4 पद' : '27 Nakshatras & 4 Padas'}</span>
        </div>
      </div>
    </div>
  );
}
