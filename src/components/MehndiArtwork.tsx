import React from 'react';
import { MotifArtworkId } from '../data/mehndiData';

interface MehndiMotifSvgProps {
  motif: MotifArtworkId;
  className?: string;
}

export const MehndiMotifSvg: React.FC<MehndiMotifSvgProps> = ({ motif, className = 'w-full h-full' }) => {
  switch (motif) {
    case 'bridal':
      return (
        <svg viewBox="0 0 240 160" fill="none" className={className} aria-hidden="true">
          <circle cx="120" cy="80" r="56" stroke="currentColor" strokeWidth="1.2" strokeDasharray="4 3" opacity="0.65" />
          <circle cx="120" cy="80" r="42" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="120" cy="80" r="18" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="120" cy="80" r="5" fill="currentColor" />
          {/* 8-petal lotus ring */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <path
              key={deg}
              d="M120 38 C129 52, 129 60, 120 62 C111 60, 111 52, 120 38 Z"
              stroke="currentColor"
              strokeWidth="1.2"
              transform={`rotate(${deg} 120 80)`}
            />
          ))}
          {/* Side paisley filigree */}
          <path d="M52 108 C42 88, 56 62, 74 70 C80 74, 72 90, 62 96" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M188 108 C198 88, 184 62, 166 70 C160 74, 168 90, 178 96" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="48" cy="116" r="2.5" fill="currentColor" />
          <circle cx="192" cy="116" r="2.5" fill="currentColor" />
        </svg>
      );

    case 'arabic':
      return (
        <svg viewBox="0 0 240 160" fill="none" className={className} aria-hidden="true">
          {/* Flowing diagonal vine */}
          <path d="M40 132 C84 118, 114 84, 146 56 C168 38, 188 32, 204 28" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          {/* Shaded floral blossoms */}
          <path d="M84 108 C64 98, 66 72, 86 78 C98 82, 94 100, 84 108 Z" stroke="currentColor" strokeWidth="1.4" />
          <path d="M128 72 C110 56, 118 32, 138 42 C148 48, 140 66, 128 72 Z" stroke="currentColor" strokeWidth="1.4" />
          <path d="M150 66 C168 78, 186 64, 176 48 C168 38, 154 52, 150 66 Z" stroke="currentColor" strokeWidth="1.4" />
          <path d="M104 94 C122 108, 140 96, 130 80" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
          <circle cx="72" cy="126" r="2.5" fill="currentColor" />
          <circle cx="164" cy="40" r="2" fill="currentColor" />
          <circle cx="192" cy="36" r="2.5" fill="currentColor" />
        </svg>
      );

    case 'indian':
      return (
        <svg viewBox="0 0 240 160" fill="none" className={className} aria-hidden="true">
          <circle cx="120" cy="80" r="52" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="120" cy="80" r="34" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 3" />
          <circle cx="120" cy="80" r="14" stroke="currentColor" strokeWidth="1.5" />
          {/* Traditional scalloped edges */}
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
            <path
              key={deg}
              d="M113 28 Q120 18 127 28"
              stroke="currentColor"
              strokeWidth="1.3"
              transform={`rotate(${deg} 120 80)`}
            />
          ))}
          {/* Jaali criss-cross accents */}
          <path d="M40 45 L68 45 M40 60 L68 60 M46 38 L46 68 M60 38 L60 68" stroke="currentColor" strokeWidth="1" opacity="0.6" />
          <path d="M172 95 L200 95 M172 110 L200 110 M178 88 L178 118 M192 88 L192 118" stroke="currentColor" strokeWidth="1" opacity="0.6" />
        </svg>
      );

    case 'rajasthani':
      return (
        <svg viewBox="0 0 240 160" fill="none" className={className} aria-hidden="true">
          {/* Jharokha Palace Arch */}
          <path
            d="M72 132 L72 72 C72 52, 92 40, 120 26 C148 40, 168 52, 168 72 L168 132 Z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M84 132 L84 76 C84 60, 100 50, 120 38 C140 50, 156 60, 156 76 L156 132"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeDasharray="3 3"
          />
          {/* Lotus pinnacle & central chandelier motif */}
          <circle cx="120" cy="82" r="16" stroke="currentColor" strokeWidth="1.4" />
          <path d="M120 38 L120 66 M120 98 L120 124" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="120" cy="82" r="4" fill="currentColor" />
          <circle cx="120" cy="20" r="3" fill="currentColor" />
        </svg>
      );

    case 'moroccan':
      return (
        <svg viewBox="0 0 240 160" fill="none" className={className} aria-hidden="true">
          {/* Geometric Diamond Lattice */}
          <polygon points="120,24 176,80 120,136 64,80" stroke="currentColor" strokeWidth="1.5" />
          <polygon points="120,40 160,80 120,120 80,80" stroke="currentColor" strokeWidth="1.2" />
          <polygon points="120,56 144,80 120,104 96,80" stroke="currentColor" strokeWidth="1.4" />
          <path d="M40 80 L64 80 M176 80 L200 80" stroke="currentColor" strokeWidth="1.4" />
          <path d="M52 68 L64 80 L52 92 M188 68 L176 80 L188 92" stroke="currentColor" strokeWidth="1.3" />
          <circle cx="120" cy="80" r="3.5" fill="currentColor" />
        </svg>
      );

    case 'fusion':
      return (
        <svg viewBox="0 0 240 160" fill="none" className={className} aria-hidden="true">
          {/* Haathphool jewelry chain + floral cuff */}
          <circle cx="120" cy="96" r="24" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="120" cy="96" r="10" stroke="currentColor" strokeWidth="1.2" />
          <path d="M120 72 L120 34" stroke="currentColor" strokeWidth="1.3" strokeDasharray="3 3" />
          <path d="M104 78 L80 42" stroke="currentColor" strokeWidth="1.3" strokeDasharray="3 3" />
          <path d="M136 78 L160 42" stroke="currentColor" strokeWidth="1.3" strokeDasharray="3 3" />
          <circle cx="120" cy="30" r="5" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="77" cy="39" r="4.5" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="163" cy="39" r="4.5" stroke="currentColor" strokeWidth="1.4" />
          <path d="M62 128 Q120 140 178 128" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case 'glitter':
    case 'kids':
    default:
      return (
        <svg viewBox="0 0 240 160" fill="none" className={className} aria-hidden="true">
          {/* Starburst Mandala & Shimmer Diamonds */}
          <path d="M120 32 L130 68 L166 80 L130 92 L120 128 L110 92 L74 80 L110 68 Z" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="120" cy="80" r="10" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="62" cy="48" r="3" fill="currentColor" />
          <circle cx="178" cy="48" r="3" fill="currentColor" />
          <circle cx="66" cy="116" r="2.5" fill="currentColor" />
          <circle cx="174" cy="116" r="2.5" fill="currentColor" />
          <path d="M188 70 L192 80 L202 84 L192 88 L188 98 L184 88 L174 84 L184 80 Z" stroke="currentColor" strokeWidth="1.2" />
          <path d="M52 68 L55 76 L63 79 L55 82 L52 90 L49 82 L41 79 L49 76 Z" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      );
  }
};
