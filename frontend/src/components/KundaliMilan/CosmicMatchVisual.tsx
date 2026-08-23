export function CosmicMatchVisual() {
  return (
    <div className="cosmic-match-visual-wrap" aria-hidden="true">
      <svg
        viewBox="0 0 400 180"
        className="cosmic-match-svg"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="cosmicBgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2A0845" />
            <stop offset="50%" stopColor="#4B126E" />
            <stop offset="100%" stopColor="#1B0330" />
          </linearGradient>

          <linearGradient id="orbitPinkGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FF3CAC" />
            <stop offset="50%" stopColor="#7B2FBE" />
            <stop offset="100%" stopColor="#00E5A0" />
          </linearGradient>

          <linearGradient id="glowPulse" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF3CAC" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#00E5A0" stopOpacity="0.8" />
          </linearGradient>

          <filter id="cosmicGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>

          <filter id="starGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Outer Visual Container Card */}
        <rect
          x="4"
          y="4"
          width="392"
          height="172"
          rx="18"
          fill="url(#cosmicBgGrad)"
          stroke="rgba(255, 60, 172, 0.4)"
          strokeWidth="1.5"
        />

        {/* Ambient Stars Background */}
        <circle cx="45" cy="35" r="1.5" fill="#FFF176" opacity="0.7" />
        <circle cx="95" cy="22" r="1" fill="#FFFFFF" opacity="0.6" />
        <circle cx="160" cy="38" r="1.5" fill="#00E5A0" opacity="0.8" />
        <circle cx="240" cy="28" r="1" fill="#FFFFFF" opacity="0.6" />
        <circle cx="310" cy="32" r="1.5" fill="#FF3CAC" opacity="0.8" />
        <circle cx="360" cy="45" r="1.2" fill="#FFF176" opacity="0.7" />
        <circle cx="50" cy="145" r="1" fill="#FFFFFF" opacity="0.5" />
        <circle cx="120" cy="155" r="1.2" fill="#00E5A0" opacity="0.7" />
        <circle cx="280" cy="150" r="1" fill="#FFF176" opacity="0.6" />
        <circle cx="350" cy="135" r="1.5" fill="#FF3CAC" opacity="0.7" />

        {/* Orbit Rings Connecting Left and Right celestial avatars */}
        <path
          d="M 90 90 Q 200 20 310 90"
          stroke="url(#orbitPinkGrad)"
          strokeWidth="2.5"
          strokeDasharray="4 4"
          opacity="0.85"
        />
        <path
          d="M 90 90 Q 200 160 310 90"
          stroke="url(#orbitPinkGrad)"
          strokeWidth="2.5"
          strokeDasharray="4 4"
          opacity="0.85"
        />

        {/* Central Sync Orb / Heart Astrological Nexus */}
        <g transform="translate(200, 90)">
          <circle r="30" fill="#150228" stroke="url(#glowPulse)" strokeWidth="2" filter="url(#cosmicGlow)" />
          <circle r="22" fill="#2B054A" />
          
          {/* Central 36 Gun / Synergy Badge */}
          <text
            x="0"
            y="-4"
            textAnchor="middle"
            fill="#00E5A0"
            fontSize="11"
            fontWeight="900"
            fontFamily="Outfit, sans-serif"
            letterSpacing="0.5"
          >
            36 GUN
          </text>
          <text
            x="0"
            y="10"
            textAnchor="middle"
            fill="#FFF176"
            fontSize="8"
            fontWeight="800"
            fontFamily="Outfit, sans-serif"
          >
            MILAN ✨
          </text>
        </g>

        {/* Left Celestial Body (Partner 1 / Sun-Moon Archetype) */}
        <g transform="translate(90, 90)">
          <circle r="28" fill="rgba(255, 60, 172, 0.2)" filter="url(#cosmicGlow)" />
          <circle r="22" fill="#3D0B66" stroke="#FF3CAC" strokeWidth="2" />
          
          {/* Sun / Moon Symbol */}
          <text x="0" y="5" textAnchor="middle" fontSize="16">☀️</text>
          
          <rect x="-35" y="27" width="70" height="18" rx="9" fill="#1A0030" stroke="rgba(255,60,172,0.6)" strokeWidth="1" />
          <text x="0" y="39" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="800" fontFamily="Outfit, sans-serif">
            YOU / AAP
          </text>
        </g>

        {/* Right Celestial Body (Partner 2 / Moon-Venus Archetype) */}
        <g transform="translate(310, 90)">
          <circle r="28" fill="rgba(0, 229, 160, 0.2)" filter="url(#cosmicGlow)" />
          <circle r="22" fill="#0D3B3D" stroke="#00E5A0" strokeWidth="2" />
          
          {/* Moon / Star Symbol */}
          <text x="0" y="5" textAnchor="middle" fontSize="16">🌙</text>
          
          <rect x="-42" y="27" width="84" height="18" rx="9" fill="#1A0030" stroke="rgba(0,229,160,0.6)" strokeWidth="1" />
          <text x="0" y="39" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="800" fontFamily="Outfit, sans-serif">
            SAATHI / PARTNER
          </text>
        </g>

        {/* Floating Astrological Element Tags */}
        <g transform="translate(140, 48)">
          <rect x="-24" y="-8" width="48" height="16" rx="8" fill="#581845" stroke="#FF5733" strokeWidth="0.8" />
          <text x="0" y="3" textAnchor="middle" fill="#FFC300" fontSize="7.5" fontWeight="800" fontFamily="Outfit, sans-serif">
            🔥 AGNI
          </text>
        </g>

        <g transform="translate(260, 48)">
          <rect x="-24" y="-8" width="48" height="16" rx="8" fill="#0E3A53" stroke="#33B5E5" strokeWidth="0.8" />
          <text x="0" y="3" textAnchor="middle" fill="#80D8FF" fontSize="7.5" fontWeight="800" fontFamily="Outfit, sans-serif">
            💧 JALA
          </text>
        </g>

        <g transform="translate(140, 132)">
          <rect x="-26" y="-8" width="52" height="16" rx="8" fill="#1B4D3E" stroke="#00E5A0" strokeWidth="0.8" />
          <text x="0" y="3" textAnchor="middle" fill="#A7FFEB" fontSize="7.5" fontWeight="800" fontFamily="Outfit, sans-serif">
            🌿 PRITHVI
          </text>
        </g>

        <g transform="translate(260, 132)">
          <rect x="-24" y="-8" width="48" height="16" rx="8" fill="#3B1C52" stroke="#BA68C8" strokeWidth="0.8" />
          <text x="0" y="3" textAnchor="middle" fill="#E1BEE7" fontSize="7.5" fontWeight="800" fontFamily="Outfit, sans-serif">
            💨 VAYU
          </text>
        </g>
      </svg>
    </div>
  );
}
