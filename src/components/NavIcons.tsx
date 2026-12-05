import React from 'react';

// Common styling props for nav icons
export interface NavIconProps {
  className?: string;
  size?: number;
}

// 1. Ms1Hexagon (ms1.png): White rounded 3D Hexagon with inner bars
export const Ms1Hexagon: React.FC<NavIconProps> = ({ className = '', size = 32 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`shrink-0 transition-transform duration-200 hover:scale-110 drop-shadow-[0_2px_8px_rgba(255,255,255,0.2)] ${className}`}
  >
    <defs>
      <linearGradient id="ms1Grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="50%" stopColor="#E2E8F0" />
        <stop offset="100%" stopColor="#94A3B8" />
      </linearGradient>
    </defs>
    {/* Outer Hexagon */}
    <path
      d="M50 12 L82 30.5 V69.5 L50 88 L18 69.5 V30.5 Z"
      stroke="url(#ms1Grad)"
      strokeWidth="7"
      strokeLinejoin="round"
      strokeLinecap="round"
      fill="none"
    />
    {/* Inner Bar Top-Right */}
    <line
      x1="52"
      y1="28"
      x2="70"
      y2="38.5"
      stroke="url(#ms1Grad)"
      strokeWidth="6"
      strokeLinecap="round"
    />
    {/* Inner Bar Left */}
    <line
      x1="32"
      y1="38.5"
      x2="32"
      y2="61.5"
      stroke="url(#ms1Grad)"
      strokeWidth="6"
      strokeLinecap="round"
    />
    {/* Inner Bar Bottom-Right */}
    <line
      x1="52"
      y1="72"
      x2="70"
      y2="61.5"
      stroke="url(#ms1Grad)"
      strokeWidth="6"
      strokeLinecap="round"
    />
  </svg>
);

// 2. Ms2TriangleUp (ms2.png): Gold 3D Triangle Up with Crossbar
export const Ms2TriangleUp: React.FC<NavIconProps> = ({ className = '', size = 32 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`shrink-0 transition-transform duration-200 hover:scale-110 drop-shadow-[0_2px_10px_rgba(234,179,8,0.35)] ${className}`}
  >
    <defs>
      <linearGradient id="goldGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FEF08A" />
        <stop offset="40%" stopColor="#EAB308" />
        <stop offset="100%" stopColor="#CA8A04" />
      </linearGradient>
    </defs>
    {/* Outer Triangle */}
    <path
      d="M50 15 L82 78 H18 Z"
      stroke="url(#goldGrad2)"
      strokeWidth="8"
      strokeLinejoin="round"
      strokeLinecap="round"
      fill="none"
    />
    {/* Horizontal Bar */}
    <line
      x1="12"
      y1="54"
      x2="88"
      y2="54"
      stroke="url(#goldGrad2)"
      strokeWidth="8"
      strokeLinecap="round"
    />
  </svg>
);

// 3. Ms3TriangleDown (ms3.png): Gold 3D Inverted Triangle Down with Crossbar
export const Ms3TriangleDown: React.FC<NavIconProps> = ({ className = '', size = 32 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`shrink-0 transition-transform duration-200 hover:scale-110 drop-shadow-[0_2px_10px_rgba(234,179,8,0.35)] ${className}`}
  >
    <defs>
      <linearGradient id="goldGrad3" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FEF08A" />
        <stop offset="40%" stopColor="#EAB308" />
        <stop offset="100%" stopColor="#CA8A04" />
      </linearGradient>
    </defs>
    {/* Inverted Triangle */}
    <path
      d="M18 22 L82 22 L50 85 Z"
      stroke="url(#goldGrad3)"
      strokeWidth="8"
      strokeLinejoin="round"
      strokeLinecap="round"
      fill="none"
    />
    {/* Horizontal Bar */}
    <line
      x1="12"
      y1="46"
      x2="88"
      y2="46"
      stroke="url(#goldGrad3)"
      strokeWidth="8"
      strokeLinecap="round"
    />
  </svg>
);

// 4. G12MonadGold (g12-kZjOLTZR.png): Gold Celestial Monad Symbol with Horn & Center Dot
export const G12MonadGold: React.FC<NavIconProps> = ({ className = '', size = 32 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`shrink-0 transition-transform duration-200 hover:scale-110 drop-shadow-[0_2px_10px_rgba(234,179,8,0.4)] ${className}`}
  >
    <defs>
      <linearGradient id="goldGradG12" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FEF08A" />
        <stop offset="50%" stopColor="#EAB308" />
        <stop offset="100%" stopColor="#A16207" />
      </linearGradient>
    </defs>
    {/* Main Ring */}
    <circle
      cx="42"
      cy="52"
      r="24"
      stroke="url(#goldGradG12)"
      strokeWidth="7"
      fill="none"
    />
    {/* Center Sphere Dot */}
    <circle cx="42" cy="52" r="5" fill="url(#goldGradG12)" />

    {/* Top-Right Spire / Horn Extension with Swirls */}
    <path
      d="M58 36 C64 28 72 20 84 14 C76 22 72 30 68 36"
      stroke="url(#goldGradG12)"
      strokeWidth="6"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
    {/* Decorative Scroll Curves */}
    <path
      d="M56 26 C53 20 58 16 62 20 C64 22 62 26 58 28"
      stroke="url(#goldGradG12)"
      strokeWidth="4"
      strokeLinecap="round"
      fill="none"
    />
    <path
      d="M68 38 C72 34 76 38 74 42 C72 44 68 42 66 38"
      stroke="url(#goldGradG12)"
      strokeWidth="4"
      strokeLinecap="round"
      fill="none"
    />
  </svg>
);

// 5. G14TriangleBlack (g14-BZXKWF7Y.png): Dark Glossy Obsidian Triangle
export const G14TriangleBlack: React.FC<NavIconProps> = ({ className = '', size = 32 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`shrink-0 transition-transform duration-200 hover:scale-110 drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)] ${className}`}
  >
    <defs>
      <linearGradient id="blackObsidian" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#475569" />
        <stop offset="30%" stopColor="#1E293B" />
        <stop offset="100%" stopColor="#020617" />
      </linearGradient>
    </defs>
    <path
      d="M50 16 L82 78 H18 Z"
      stroke="url(#blackObsidian)"
      strokeWidth="9"
      strokeLinejoin="round"
      strokeLinecap="round"
      fill="none"
    />
  </svg>
);

// 6. Ms5LinkedSquares (ms5.png): Gold Interlocking Square Rings
export const Ms5LinkedSquares: React.FC<NavIconProps> = ({ className = '', size = 32 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`shrink-0 transition-transform duration-200 hover:scale-110 drop-shadow-[0_2px_10px_rgba(234,179,8,0.35)] ${className}`}
  >
    <defs>
      <linearGradient id="goldSquare" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FEF08A" />
        <stop offset="50%" stopColor="#EAB308" />
        <stop offset="100%" stopColor="#A16207" />
      </linearGradient>
    </defs>
    {/* Top-Left Square */}
    <rect
      x="22"
      y="18"
      width="44"
      height="44"
      rx="8"
      stroke="url(#goldSquare)"
      strokeWidth="7"
      fill="none"
    />
    {/* Bottom-Right Square Interlocked */}
    <rect
      x="36"
      y="38"
      width="44"
      height="44"
      rx="8"
      stroke="url(#goldSquare)"
      strokeWidth="7"
      fill="none"
    />
  </svg>
);

// 7. Ms6MonadWhite (ms6.png): White Celestial Monad Symbol with Horn & Center Dot
export const Ms6MonadWhite: React.FC<NavIconProps> = ({ className = '', size = 32 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`shrink-0 transition-transform duration-200 hover:scale-110 drop-shadow-[0_2px_10px_rgba(255,255,255,0.3)] ${className}`}
  >
    <defs>
      <linearGradient id="whiteGradMs6" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="60%" stopColor="#F1F5F9" />
        <stop offset="100%" stopColor="#CBD5E1" />
      </linearGradient>
    </defs>
    {/* Main Ring */}
    <circle
      cx="42"
      cy="52"
      r="24"
      stroke="url(#whiteGradMs6)"
      strokeWidth="7"
      fill="none"
    />
    {/* Center Sphere Dot */}
    <circle cx="42" cy="52" r="5" fill="url(#whiteGradMs6)" />

    {/* Top-Right Spire / Horn Extension with Swirls */}
    <path
      d="M58 36 C64 28 72 20 84 14 C76 22 72 30 68 36"
      stroke="url(#whiteGradMs6)"
      strokeWidth="6"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
    {/* Decorative Scroll Curves */}
    <path
      d="M56 26 C53 20 58 16 62 20 C64 22 62 26 58 28"
      stroke="url(#whiteGradMs6)"
      strokeWidth="4"
      strokeLinecap="round"
      fill="none"
    />
    <path
      d="M68 38 C72 34 76 38 74 42 C72 44 68 42 66 38"
      stroke="url(#whiteGradMs6)"
      strokeWidth="4"
      strokeLinecap="round"
      fill="none"
    />
  </svg>
);

// 8. Ms7CosmicStar (ms7.png): Electric Blue 4-Point Cosmic Star
export const Ms7CosmicStar: React.FC<NavIconProps> = ({ className = '', size = 32 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`shrink-0 transition-transform duration-200 hover:scale-110 drop-shadow-[0_2px_12px_rgba(56,189,248,0.6)] ${className}`}
  >
    <defs>
      <linearGradient id="blueStar" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#38BDF8" />
        <stop offset="50%" stopColor="#2563EB" />
        <stop offset="100%" stopColor="#1D4ED8" />
      </linearGradient>
    </defs>
    <path
      d="M50 8 Q50 50 8 50 Q50 50 50 92 Q50 50 92 50 Q50 50 50 8 Z"
      stroke="url(#blueStar)"
      strokeWidth="8"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  </svg>
);
