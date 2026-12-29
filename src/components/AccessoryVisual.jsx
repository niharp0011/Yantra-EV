import React from 'react';

const PHOTO_MAP = {
  battery: '/assets/ev-battery-cutaway.jpg',
  motor: '/assets/ev-hub-motor.jpg',
  charger: '/assets/ev-wall-charger.jpg',
};

export default function AccessoryVisual({ type, className = '' }) {
  const realPhoto = PHOTO_MAP[type];
  if (realPhoto) {
    return (
      <div className={`relative aspect-[4/3] w-full overflow-hidden rounded-[4px] bg-[#1E2429] ${className}`}>
        <img
          src={realPhoto}
          alt={type}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.04]"
        />
      </div>
    );
  }

  const isDark = type === 'battery' || type === 'charger';

  return (
    <div
      className={`relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-[4px] ${
        isDark
          ? 'bg-gradient-to-br from-[#232A30] to-[#151A1E]'
          : 'bg-gradient-to-br from-[#F6F2EA] to-[#E9E1D3]'
      } ${className}`}
    >
      {/* Subtle studio floor shadow */}
      <div
        className={`absolute bottom-5 h-4 w-3/5 rounded-full blur-md ${
          isDark ? 'bg-black/45' : 'bg-[#1C1A17]/12'
        }`}
      />

      {type === 'battery' && (
        <svg viewBox="0 0 240 180" className="relative h-36 w-48 drop-shadow-xl">
          <rect x="64" y="28" width="112" height="122" rx="14" fill="#2A3239" stroke="#46535E" strokeWidth="2" />
          <rect x="92" y="16" width="56" height="16" rx="5" fill="#1C2227" stroke="#53626E" strokeWidth="2" />
          <rect x="78" y="44" width="84" height="90" rx="8" fill="#14191D" />
          {/* Glowing Li-Ion cylindrical cells */}
          {[0, 1, 2].map((col) =>
            [0, 1, 2].map((row) => (
              <rect
                key={`${col}-${row}`}
                x={88 + col * 24}
                y={54 + row * 26}
                width="16"
                height="20"
                rx="4"
                fill="#2FB39B"
                fillOpacity={0.6 + (row + col) * 0.08}
              />
            ))
          )}
          <rect x="74" y="138" width="92" height="4" rx="2" fill="#2FB39B" />
        </svg>
      )}

      {type === 'charger' && (
        <svg viewBox="0 0 240 180" className="relative h-36 w-48 drop-shadow-xl">
          <rect x="76" y="24" width="88" height="128" rx="12" fill="#283037" stroke="#4A5560" strokeWidth="2" />
          <rect x="94" y="42" width="52" height="34" rx="6" fill="#13181C" />
          <circle cx="120" cy="59" r="9" fill="none" stroke="#2FB39B" strokeWidth="3" />
          <rect x="96" y="92" width="48" height="6" rx="3" fill="#9E6B40" />
          <path d="M120 152 C120 168 175 168 175 110 C175 88 164 88 164 88" fill="none" stroke="#111518" strokeWidth="6" strokeLinecap="round" />
        </svg>
      )}

      {(type === 'helmet-slate' || type === 'helmet-bronze') && (
        <svg viewBox="0 0 240 180" className="relative h-36 w-48 drop-shadow-lg">
          <path
            d="M52 118 C48 64 84 30 132 32 C176 34 196 68 192 108 L184 128 C176 138 158 140 132 140 L76 140 C60 140 54 132 52 118 Z"
            fill={type === 'helmet-slate' ? '#30363C' : '#8D7B61'}
            stroke={type === 'helmet-slate' ? '#1C2024' : '#6A5B46'}
            strokeWidth="2"
          />
          {/* Tinted Visor */}
          <path
            d="M112 68 C142 64 176 68 190 88 L184 114 C166 118 134 114 112 96 Z"
            fill="#14181C"
            fillOpacity="0.88"
          />
          <path d="M122 76 C144 74 166 77 176 88" fill="none" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="3" strokeLinecap="round" />
          {/* Rear Safety LED */}
          <rect x="52" y="102" width="12" height="6" rx="3" fill="#C94A38" />
        </svg>
      )}

      {type === 'motor' && (
        <svg viewBox="0 0 240 180" className="relative h-36 w-48 drop-shadow-lg">
          <circle cx="120" cy="90" r="60" fill="#2A3035" stroke="#1C1A17" strokeWidth="4" />
          <circle cx="120" cy="90" r="46" fill="#C5C5C3" stroke="#7A8188" strokeWidth="2" />
          <circle cx="120" cy="90" r="24" fill="#3B4248" stroke="#9E6B40" strokeWidth="2.5" />
          <circle cx="120" cy="90" r="8" fill="#1C1A17" />
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <line
              key={deg}
              x1="120"
              y1="90"
              x2={120 + Math.cos((deg * Math.PI) / 180) * 44}
              y2={90 + Math.sin((deg * Math.PI) / 180) * 44}
              stroke="#555C63"
              strokeWidth="4"
            />
          ))}
        </svg>
      )}

      {type === 'cover' && (
        <svg viewBox="0 0 240 180" className="relative h-36 w-48 drop-shadow-lg">
          <path
            d="M44 128 Q58 58 106 54 L152 62 Q188 70 198 128 Z"
            fill="#4F565D"
            stroke="#2E3338"
            strokeWidth="2"
          />
          <path d="M52 122 L190 122" stroke="#9E6B40" strokeWidth="2.5" strokeDasharray="8 6" />
          <path d="M98 58 Q112 95 106 126" fill="none" stroke="#FFFFFF" strokeOpacity="0.18" strokeWidth="3" />
        </svg>
      )}

      {type === 'mount' && (
        <svg viewBox="0 0 240 180" className="relative h-36 w-48 drop-shadow-lg">
          <rect x="86" y="34" width="68" height="106" rx="10" fill="#1E2226" stroke="#4D545B" strokeWidth="2.5" />
          <rect x="94" y="44" width="52" height="86" rx="6" fill="#2A3238" />
          <rect x="114" y="140" width="12" height="22" rx="3" fill="#9E6B40" />
          <circle cx="120" cy="88" r="14" fill="none" stroke="#2FB39B" strokeWidth="2.5" />
        </svg>
      )}

      {type === 'mat' && (
        <svg viewBox="0 0 240 180" className="relative h-36 w-48 drop-shadow-lg">
          <polygon points="56,112 110,58 188,68 134,128" fill="#35322E" stroke="#1C1A17" strokeWidth="2" />
          {[0, 1, 2, 3].map((i) => (
            <line
              key={i}
              x1={78 + i * 18}
              y1={108 - i * 12}
              x2={140 + i * 14}
              y2={118 - i * 12}
              stroke="#9E6B40"
              strokeOpacity="0.65"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          ))}
        </svg>
      )}

      {type === 'guard' && (
        <svg viewBox="0 0 240 180" className="relative h-36 w-48 drop-shadow-lg">
          <path
            d="M48 96 C48 64 90 48 138 56 C178 62 194 84 188 112 C182 132 146 138 104 134 C66 130 48 118 48 96 Z"
            fill="none"
            stroke="#2B2926"
            strokeWidth="8"
          />
          <path
            d="M58 96 C58 72 94 58 136 65"
            fill="none"
            stroke="#9E6B40"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      )}
    </div>
  );
}
