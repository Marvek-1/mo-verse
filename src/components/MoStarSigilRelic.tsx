import React from 'react';

interface SigilProps {
  type: 'engineering' | 'consultancy' | 'ip' | 'compliance' | 'realm' | 'system';
  className?: string;
  size?: number;
}

export const MoStarSigilRelic: React.FC<SigilProps> = ({ type, className = '', size = 120 }) => {
  return (
    <div
      className={`relative flex items-center justify-center rounded-2xl bg-gradient-to-b from-[#141e30]/90 to-[#080d1a]/95 border border-[#35577D]/60 shadow-[0_10px_30px_rgba(0,0,0,0.8)] overflow-hidden group/sigil ${className}`}
      style={{ width: size, height: size }}
    >
      {/* Subtle Inner Ambient Glow */}
      <div className="absolute inset-0 bg-radial-gradient from-[#38bdf8]/10 via-transparent to-transparent opacity-50 group-hover/sigil:opacity-80 transition-opacity" />

      {/* Glass/Metallic Bezel */}
      <div className="absolute inset-1 rounded-xl border border-white/10 bg-[#0a101d]/60 backdrop-blur-md" />

      {/* Custom Geometric 3D Metallic/Glass Sigil SVGs */}
      <div className="relative z-10 flex items-center justify-center p-3">
        {type === 'engineering' && (
          /* Neural Forge Sigil (AI Engineering) */
          <svg width={size * 0.65} height={size * 0.65} viewBox="0 0 100 100" fill="none">
            <defs>
              <linearGradient id="goldGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f2d993" />
                <stop offset="50%" stopColor="#d7b56d" />
                <stop offset="100%" stopColor="#b58c45" />
              </linearGradient>
              <linearGradient id="cyanGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="100%" stopColor="#1e3a8a" />
              </linearGradient>
            </defs>
            {/* Outer Hexagon Frame */}
            <polygon points="50,5 90,27 90,73 50,95 10,73 10,27" stroke="url(#goldGrad1)" strokeWidth="3" fill="none" />
            {/* Inner Circuit Core */}
            <polygon points="50,18 80,35 80,65 50,82 20,65 20,35" stroke="url(#cyanGrad1)" strokeWidth="2" fill="rgba(56, 189, 248, 0.08)" />
            {/* Concentric Node Rings */}
            <circle cx="50" cy="50" r="16" stroke="url(#goldGrad1)" strokeWidth="2.5" fill="none" />
            <circle cx="50" cy="50" r="6" fill="#f2d993" />
            {/* Cardinal Circuit Paths */}
            <line x1="50" y1="5" x2="50" y2="18" stroke="#38bdf8" strokeWidth="2" />
            <line x1="50" y1="82" x2="50" y2="95" stroke="#38bdf8" strokeWidth="2" />
            <line x1="10" y1="27" x2="20" y2="35" stroke="#38bdf8" strokeWidth="2" />
            <line x1="80" y1="65" x2="90" y2="73" stroke="#38bdf8" strokeWidth="2" />
          </svg>
        )}

        {type === 'consultancy' && (
          /* Archway Grid Sigil (Consultancy & Systems Architecture) */
          <svg width={size * 0.65} height={size * 0.65} viewBox="0 0 100 100" fill="none">
            <defs>
              <linearGradient id="goldGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f2d993" />
                <stop offset="100%" stopColor="#b58c45" />
              </linearGradient>
              <linearGradient id="cyanGrad2" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="100%" stopColor="#35577D" />
              </linearGradient>
            </defs>
            {/* Arch Pillars */}
            <path d="M20,90 V35 A30,30 0 0,1 80,35 V90" stroke="url(#goldGrad2)" strokeWidth="3.5" fill="none" />
            <path d="M32,90 V40 A18,18 0 0,1 68,40 V90" stroke="url(#cyanGrad2)" strokeWidth="2" fill="rgba(53, 87, 125, 0.15)" />
            {/* Intersecting Lattice Grid */}
            <line x1="20" y1="50" x2="80" y2="50" stroke="#f2d993" strokeWidth="1.5" strokeDasharray="3,3" />
            <line x1="20" y1="70" x2="80" y2="70" stroke="#f2d993" strokeWidth="1.5" strokeDasharray="3,3" />
            {/* Apex Keystone Monad */}
            <polygon points="50,8 58,22 42,22" fill="#f2d993" stroke="url(#goldGrad2)" strokeWidth="1" />
            <circle cx="50" cy="40" r="5" fill="#38bdf8" />
          </svg>
        )}

        {type === 'ip' && (
          /* FlameBorn Core Sigil (IP Commercialization) */
          <svg width={size * 0.65} height={size * 0.65} viewBox="0 0 100 100" fill="none">
            <defs>
              <linearGradient id="amberGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#facc15" />
                <stop offset="50%" stopColor="#f59e0b" />
                <stop offset="100%" stopColor="#d97706" />
              </linearGradient>
            </defs>
            {/* Diamond Crystal Matrix */}
            <polygon points="50,8 88,50 50,92 12,50" stroke="url(#amberGrad1)" strokeWidth="3" fill="rgba(245, 158, 11, 0.08)" />
            <polygon points="50,22 74,50 50,78 26,50" stroke="#f2d993" strokeWidth="2" fill="none" />
            {/* Flame Facet Lines */}
            <line x1="50" y1="8" x2="50" y2="92" stroke="url(#amberGrad1)" strokeWidth="1.5" />
            <line x1="12" y1="50" x2="88" y2="50" stroke="url(#amberGrad1)" strokeWidth="1.5" />
            <circle cx="50" cy="50" r="8" fill="#facc15" />
          </svg>
        )}

        {type === 'compliance' && (
          /* Governance Shield Sigil (Statutory Compliance) */
          <svg width={size * 0.65} height={size * 0.65} viewBox="0 0 100 100" fill="none">
            <defs>
              <linearGradient id="emeraldGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#34d399" />
                <stop offset="100%" stopColor="#059669" />
              </linearGradient>
              <linearGradient id="goldGrad3" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f2d993" />
                <stop offset="100%" stopColor="#b58c45" />
              </linearGradient>
            </defs>
            {/* Octagonal Covenant Shield */}
            <polygon points="30,8 70,8 92,30 92,70 70,92 30,92 8,70 8,30" stroke="url(#goldGrad3)" strokeWidth="3" fill="rgba(52, 211, 153, 0.08)" />
            {/* Checkmark Compliance Monad */}
            <path d="M28,52 L42,66 L72,34" stroke="url(#emeraldGrad1)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            {/* Border Corner Accents */}
            <circle cx="30" cy="8" r="3" fill="#f2d993" />
            <circle cx="70" cy="8" r="3" fill="#f2d993" />
            <circle cx="92" cy="30" r="3" fill="#f2d993" />
            <circle cx="92" cy="70" r="3" fill="#f2d993" />
          </svg>
        )}

        {(type === 'realm' || type === 'system') && (
          /* Generic Realm / System Monad */
          <svg width={size * 0.65} height={size * 0.65} viewBox="0 0 100 100" fill="none">
            <circle cx="50" cy="50" r="40" stroke="#f2d993" strokeWidth="2.5" fill="none" strokeDasharray="6,4" />
            <circle cx="50" cy="50" r="28" stroke="#38bdf8" strokeWidth="2" fill="rgba(56, 189, 248, 0.1)" />
            <polygon points="50,30 65,60 35,60" fill="#f2d993" />
          </svg>
        )}
      </div>

      {/* Corner Metallic Pins */}
      <span className="absolute top-1.5 left-1.5 w-1.5 h-1.5 rounded-full bg-[#f2d993]/80" />
      <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-[#f2d993]/80" />
      <span className="absolute bottom-1.5 left-1.5 w-1.5 h-1.5 rounded-full bg-[#f2d993]/80" />
      <span className="absolute bottom-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-[#f2d993]/80" />
    </div>
  );
};

export default MoStarSigilRelic;
