import React, { useEffect, useState, useRef, useCallback } from 'react';

type CursorMode = 'default' | 'pointer' | 'agent' | 'guardian' | 'explore' | 'text';

interface CursorState {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  mode: CursorMode;
  label: string;
  isDown: boolean;
  isVisible: boolean;
  clickRipples: Array<{ id: number; x: number; y: number }>;
}

export const CustomCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(true);
  const [cursorState, setCursorState] = useState<CursorMode>('default');
  const [cursorLabel, setCursorLabel] = useState<string>('');
  const [isClicking, setIsClicking] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [ripples, setRipples] = useState<Array<{ id: number; x: number; y: number }>>([]);

  // Direct DOM references for 120fps requestAnimationFrame lerp
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const posRef = useRef({
    currentX: -100,
    currentY: -100,
    targetX: -100,
    targetY: -100,
  });

  const rafId = useRef<number | null>(null);

  // Verify fine pointer support (desktop mice/trackpads only, not touch devices)
  useEffect(() => {
    const mediaQuery = window.matchMedia('(pointer: fine)');
    const handleMediaChange = (e: MediaQueryListEvent | MediaQueryList) => {
      setEnabled(e.matches);
    };

    handleMediaChange(mediaQuery);
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleMediaChange);
      return () => mediaQuery.removeEventListener('change', handleMediaChange);
    }
  }, []);

  // Update body class for hiding default cursor when custom cursor is active
  useEffect(() => {
    if (enabled && isVisible) {
      document.body.classList.add('custom-cursor-active');
    } else {
      document.body.classList.remove('custom-cursor-active');
    }

    return () => {
      document.body.classList.remove('custom-cursor-active');
    };
  }, [enabled, isVisible]);

  // Smooth trailing reticle loop
  useEffect(() => {
    if (!enabled) return;

    const lerpFactor = 0.2; // Silky smooth response

    const animate = () => {
      const pos = posRef.current;
      pos.currentX += (pos.targetX - pos.currentX) * lerpFactor;
      pos.currentY += (pos.targetY - pos.currentY) * lerpFactor;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${pos.currentX}px, ${pos.currentY}px, 0) translate(-50%, -50%)`;
      }

      if (dotRef.current) {
        // Dot tracks immediately without lag for razor-sharp precision
        dotRef.current.style.transform = `translate3d(${pos.targetX}px, ${pos.targetY}px, 0) translate(-50%, -50%)`;
      }

      rafId.current = requestAnimationFrame(animate);
    };

    rafId.current = requestAnimationFrame(animate);

    return () => {
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, [enabled]);

  // Handle pointer interactions and target element analysis
  const handleMouseMove = useCallback((e: MouseEvent) => {
    posRef.current.targetX = e.clientX;
    posRef.current.targetY = e.clientY;
    setIsVisible(true);

    const target = e.target as HTMLElement | null;
    if (!target) return;

    // Detect agent / guardian elements
    const agentEl = target.closest(
      '[data-cursor="agent"], [data-agent], a[href*="/agent"], .agent-card, [data-agent-card]'
    ) as HTMLElement | null;

    const guardianEl = target.closest(
      '[data-cursor="guardian"], a[href*="/guardian"], .guardian-card'
    ) as HTMLElement | null;

    const exploreEl = target.closest(
      '[data-cursor="explore"], canvas, .mapboxgl-canvas, [data-explore]'
    ) as HTMLElement | null;

    const textEl = target.closest(
      'input[type="text"], input[type="email"], input[type="password"], textarea, [contenteditable="true"]'
    ) as HTMLElement | null;

    const pointerEl = target.closest(
      'button, a, [role="button"], [data-cursor="pointer"], .button-cyber, input[type="submit"], input[type="checkbox"], input[type="radio"], select, .nav-link'
    ) as HTMLElement | null;

    if (agentEl) {
      setCursorState('agent');
      const customLabel =
        agentEl.getAttribute('data-cursor-label') ||
        agentEl.querySelector('h3, h4, .font-display')?.textContent?.trim() ||
        'INSPECT ENTITY';
      setCursorLabel(customLabel.slice(0, 18));
    } else if (guardianEl) {
      setCursorState('guardian');
      const customLabel =
        guardianEl.getAttribute('data-cursor-label') ||
        guardianEl.querySelector('h3, h4, .font-cinzel')?.textContent?.trim() ||
        'COVENANT';
      setCursorLabel(customLabel.slice(0, 18));
    } else if (exploreEl) {
      setCursorState('explore');
      setCursorLabel('ORBIT // ZOOM');
    } else if (textEl) {
      setCursorState('text');
      setCursorLabel('');
    } else if (pointerEl) {
      setCursorState('pointer');
      const customLabel = pointerEl.getAttribute('data-cursor-label') || '';
      setCursorLabel(customLabel);
    } else {
      setCursorState('default');
      setCursorLabel('');
    }
  }, []);

  const handleMouseDown = useCallback((e: MouseEvent) => {
    setIsClicking(true);
    const newRipple = {
      id: Date.now() + Math.random(),
      x: e.clientX,
      y: e.clientY,
    };
    setRipples((prev) => [...prev.slice(-3), newRipple]);

    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
    }, 600);
  }, []);

  const handleMouseUp = useCallback(() => {
    setIsClicking(false);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setIsVisible(false);
  }, []);

  const handleMouseEnter = useCallback(() => {
    setIsVisible(true);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [enabled, handleMouseMove, handleMouseDown, handleMouseUp, handleMouseLeave, handleMouseEnter]);

  if (!enabled || !isVisible) return null;

  // Sizing and visual morphing configurations based on hover state
  const isAgent = cursorState === 'agent';
  const isGuardian = cursorState === 'guardian';
  const isPointer = cursorState === 'pointer';
  const isText = cursorState === 'text';
  const isExplore = cursorState === 'explore';

  // Ring dimension calculations
  let ringSize = 28; // default ring size
  if (isPointer) ringSize = 48;
  if (isAgent) ringSize = 64;
  if (isGuardian) ringSize = 64;
  if (isExplore) ringSize = 56;
  if (isText) ringSize = 32;

  const accentColor = isGuardian
    ? '#ffb800' // MoStar Gold/Yellow for Guardians
    : isAgent
    ? '#00ffff' // Cyan for Sentinels/Agents
    : '#00d4ff'; // MoStar Electric Cyan for standard interactions

  return (
    <div className="fixed inset-0 pointer-events-none z-[999999] overflow-hidden select-none">
      {/* 1. Precise Instant Pinpoint Dot (0ms lag) */}
      <div
        ref={dotRef}
        className="absolute top-0 left-0 w-2 h-2 rounded-full transition-transform duration-75 ease-out"
        style={{
          boxShadow: `0 0 10px ${accentColor}, 0 0 20px ${accentColor}`,
          backgroundColor: isGuardian ? '#ffea79' : '#ffffff',
          opacity: isText ? 0 : 1,
        }}
      />

      {/* 2. Trailing Digital Reticle / HUD Target */}
      <div
        ref={ringRef}
        className="absolute top-0 left-0 flex items-center justify-center transition-[width,height,opacity] duration-300 ease-out"
        style={{
          width: `${ringSize}px`,
          height: `${ringSize}px`,
        }}
      >
        {/* Dynamic Shockwave and Reticle Frame */}
        <div
          className={`relative w-full h-full flex items-center justify-center transition-all duration-200 ${
            isClicking ? 'scale-75' : 'scale-100'
          }`}
        >
          {/* Default / Pointer Circular Reticle */}
          {!isText && (
            <div
              className={`absolute inset-0 rounded-full border transition-all duration-300 ${
                isPointer
                  ? 'border-mostar-cyan bg-mostar-cyan/10 shadow-[0_0_18px_rgba(0,212,255,0.4)] scale-100'
                  : isAgent
                  ? 'border-mostar-cyan/80 bg-mostar-cyan/10 shadow-[0_0_25px_rgba(0,212,255,0.5)]'
                  : isGuardian
                  ? 'border-yellow-400/80 bg-yellow-400/10 shadow-[0_0_25px_rgba(255,184,0,0.5)]'
                  : isExplore
                  ? 'border-mostar-cyan/60 border-dashed animate-spin-slow'
                  : 'border-white/30 bg-white/5'
              }`}
            />
          )}

          {/* Text Editing High-Tech Vertical Scanner Beam */}
          {isText && (
            <div className="h-6 w-[2px] bg-mostar-cyan shadow-[0_0_10px_#00ffff] animate-pulse rounded-full" />
          )}

          {/* Sci-Fi Target HUD Corner Brackets for Agents & Guardians */}
          {(isAgent || isGuardian || isPointer) && (
            <>
              {/* Top-Left Bracket */}
              <div
                className="absolute -top-1.5 -left-1.5 w-3 h-3 border-t-2 border-l-2 transition-colors duration-200"
                style={{ borderColor: accentColor }}
              />
              {/* Top-Right Bracket */}
              <div
                className="absolute -top-1.5 -right-1.5 w-3 h-3 border-t-2 border-r-2 transition-colors duration-200"
                style={{ borderColor: accentColor }}
              />
              {/* Bottom-Left Bracket */}
              <div
                className="absolute -bottom-1.5 -left-1.5 w-3 h-3 border-b-2 border-l-2 transition-colors duration-200"
                style={{ borderColor: accentColor }}
              />
              {/* Bottom-Right Bracket */}
              <div
                className="absolute -bottom-1.5 -right-1.5 w-3 h-3 border-b-2 border-r-2 transition-colors duration-200"
                style={{ borderColor: accentColor }}
              />
            </>
          )}

          {/* Rotating Orbital Ticks for Agent Mode */}
          {isAgent && (
            <div className="absolute inset-[-4px] rounded-full border border-dashed border-mostar-cyan/40 animate-[spin_8s_linear_infinite]" />
          )}

          {/* Orbiting Diamond Nodes for Guardian Mode */}
          {isGuardian && (
            <div className="absolute inset-[-4px] rounded-full border border-dotted border-yellow-400/50 animate-[spin_12s_linear_infinite]" />
          )}

          {/* Crosshair micro-ticks in default mode */}
          {!isPointer && !isAgent && !isGuardian && !isText && !isExplore && (
            <>
              <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-[1px] h-1.5 bg-white/40" />
              <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-[1px] h-1.5 bg-white/40" />
              <div className="absolute -left-1 top-1/2 -translate-y-1/2 h-[1px] w-1.5 bg-white/40" />
              <div className="absolute -right-1 top-1/2 -translate-y-1/2 h-[1px] w-1.5 bg-white/40" />
            </>
          )}
        </div>

        {/* 3. Floating HUD Cyber Tag / Badge for Agents, Guardians & Actions */}
        {cursorLabel && (
          <div
            className="absolute left-1/2 top-[calc(100%+8px)] -translate-x-1/2 px-2 py-0.5 rounded border whitespace-nowrap backdrop-blur-md transition-all duration-200 animate-in fade-in zoom-in-95"
            style={{
              backgroundColor: isGuardian ? 'rgba(25, 20, 5, 0.85)' : 'rgba(5, 15, 25, 0.85)',
              borderColor: accentColor,
              boxShadow: `0 0 12px ${accentColor}40`,
            }}
          >
            <div className="flex items-center gap-1.5">
              <span
                className="h-1.5 w-1.5 rounded-full animate-ping"
                style={{ backgroundColor: accentColor }}
              />
              <span
                className="font-mono text-[9px] font-bold tracking-wider uppercase"
                style={{ color: accentColor }}
              >
                {cursorLabel}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* 4. Click Shockwave Wavefronts */}
      {ripples.map((ripple) => (
        <div
          key={ripple.id}
          className="absolute rounded-full pointer-events-none animate-ping"
          style={{
            left: `${ripple.x}px`,
            top: `${ripple.y}px`,
            width: '32px',
            height: '32px',
            transform: 'translate(-50%, -50%)',
            border: `2px solid ${accentColor}`,
            boxShadow: `0 0 20px ${accentColor}`,
            opacity: 0.8,
            animationDuration: '600ms',
            animationTimingFunction: 'cubic-bezier(0, 0, 0.2, 1)',
          }}
        />
      ))}
    </div>
  );
};

export default CustomCursor;
