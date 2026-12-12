import React from 'react';

export const MehndiBackgroundWatermark: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Top-Left Grand Bridal Mandala Watermark */}
      <svg
        viewBox="0 0 400 400"
        fill="none"
        className="absolute -top-24 -left-24 h-[420px] w-[420px] sm:h-[520px] sm:w-[520px] text-[#D4AF37] opacity-[0.12]"
      >
        <circle cx="200" cy="200" r="180" stroke="currentColor" strokeWidth="1.6" strokeDasharray="6 4" />
        <circle cx="200" cy="200" r="145" stroke="currentColor" strokeWidth="1.9" />
        <circle cx="200" cy="200" r="102" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="200" cy="200" r="52" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="200" cy="200" r="16" stroke="currentColor" strokeWidth="1.6" />
        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
          <g key={deg} transform={`rotate(${deg} 200 200)`}>
            <path d="M200 55 C215 80, 215 95, 200 105 C185 95, 185 80, 200 55 Z" stroke="currentColor" strokeWidth="1.5" />
            <path d="M200 120 C208 134, 208 144, 200 150 C192 144, 192 134, 200 120 Z" stroke="currentColor" strokeWidth="1.3" />
            <circle cx="200" cy="36" r="3" fill="currentColor" />
          </g>
        ))}
      </svg>

      {/* Top-Right Henna Hand & Paisley Vine Watermark */}
      <svg
        viewBox="0 0 360 440"
        fill="none"
        className="absolute top-10 -right-16 h-[400px] w-[340px] sm:h-[500px] sm:w-[420px] text-[#C9971A] opacity-[0.12]"
      >
        <path
          d="M140 370 L140 245 C115 232, 90 198, 95 174 C99 158, 118 164, 130 186 L138 202 L138 102 C138 86, 156 86, 156 102 L156 182 L166 76 C166 58, 186 58, 186 76 L186 178 L198 84 C198 68, 218 68, 218 84 L218 186 L230 112 C230 96, 248 96, 248 112 L244 245 L244 370 Z"
          stroke="currentColor"
          strokeWidth="2.1"
        />
        <circle cx="192" cy="245" r="32" stroke="currentColor" strokeWidth="1.7" />
        <circle cx="192" cy="245" r="15" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="192" cy="245" r="4" fill="currentColor" />
        <line x1="140" y1="305" x2="244" y2="305" stroke="currentColor" strokeWidth="1.8" />
        <line x1="140" y1="324" x2="244" y2="324" stroke="currentColor" strokeWidth="1.5" strokeDasharray="5 4" />
        <line x1="140" y1="344" x2="244" y2="344" stroke="currentColor" strokeWidth="1.8" />
        <path d="M168 202 C178 186, 198 186, 208 202" stroke="currentColor" strokeWidth="1.4" />
        <path d="M74 340 C98 290, 112 275, 130 265" stroke="currentColor" strokeWidth="1.6" strokeDasharray="4 4" />
        <path d="M62 356 C44 334, 54 304, 78 312 C90 316, 82 342, 62 356 Z" stroke="currentColor" strokeWidth="1.6" />
      </svg>

      {/* Center-Left Flowing Arabic Vine & Paisley Watermark */}
      <svg
        viewBox="0 0 380 380"
        fill="none"
        className="absolute top-[42%] -left-20 h-[360px] w-[360px] sm:h-[440px] sm:w-[440px] text-[#D4AF37] opacity-[0.11]"
      >
        <path
          d="M40 340 C95 270, 135 240, 190 190 C245 140, 290 110, 345 45"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <path d="M105 262 C72 240, 82 195, 118 208 C134 214, 122 246, 105 262 Z" stroke="currentColor" strokeWidth="1.7" />
        <path d="M172 212 C196 234, 232 212, 214 184 C202 168, 178 190, 172 212 Z" stroke="currentColor" strokeWidth="1.7" />
        <path d="M236 144 C206 122, 216 80, 250 92 C264 98, 254 128, 236 144 Z" stroke="currentColor" strokeWidth="1.7" />
        <circle cx="290" cy="100" r="24" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 3" />
        <circle cx="145" cy="295" r="18" stroke="currentColor" strokeWidth="1.5" />
      </svg>

      {/* Bottom-Right Rajasthani Jharokha & Peacock Lotus Watermark */}
      <svg
        viewBox="0 0 400 400"
        fill="none"
        className="absolute -bottom-24 -right-20 h-[400px] w-[400px] sm:h-[500px] sm:w-[500px] text-[#C9971A] opacity-[0.12]"
      >
        <circle cx="200" cy="200" r="170" stroke="currentColor" strokeWidth="1.7" strokeDasharray="8 5" />
        <circle cx="200" cy="200" r="130" stroke="currentColor" strokeWidth="1.7" />
        <path
          d="M125 280 L125 180 C125 142, 158 118, 200 94 C242 118, 275 142, 275 180 L275 280 Z"
          stroke="currentColor"
          strokeWidth="1.9"
        />
        <circle cx="200" cy="195" r="34" stroke="currentColor" strokeWidth="1.6" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <path
            key={deg}
            d="M200 144 C208 158, 208 168, 200 174 C192 168, 192 158, 200 144 Z"
            stroke="currentColor"
            strokeWidth="1.4"
            transform={`rotate(${deg} 200 195)`}
          />
        ))}
      </svg>

      {/* Subtle Repeating Gold Henna Tile Pattern */}
      <svg
        className="absolute inset-0 h-full w-full text-[#D4AF37] opacity-[0.05]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="mehndi-tile" width="160" height="160" patternUnits="userSpaceOnUse">
            <circle cx="80" cy="80" r="22" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
            <circle cx="80" cy="80" r="6" fill="none" stroke="currentColor" strokeWidth="1" />
            <path d="M80 48 C84 56, 84 62, 80 65 C76 62, 76 56, 80 48 Z" fill="none" stroke="currentColor" strokeWidth="1" />
            <path d="M80 112 C84 104, 84 98, 80 95 C76 98, 76 104, 80 112 Z" fill="none" stroke="currentColor" strokeWidth="1" />
            <path d="M48 80 C56 84, 62 84, 65 80 C62 76, 56 76, 48 80 Z" fill="none" stroke="currentColor" strokeWidth="1" />
            <path d="M112 80 C104 84, 98 84, 95 80 C98 76, 104 76, 112 80 Z" fill="none" stroke="currentColor" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#mehndi-tile)" />
      </svg>
    </div>
  );
};
