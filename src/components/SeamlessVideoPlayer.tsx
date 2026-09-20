import React, { useRef, useEffect, useState, useCallback } from 'react';

interface SeamlessVideoPlayerProps {
  src: string;
  className?: string;
  crossfadeDurationMs?: number;
}

export const SeamlessVideoPlayer: React.FC<SeamlessVideoPlayerProps> = ({
  src,
  className = 'w-full h-full object-cover',
  crossfadeDurationMs = 1200,
}) => {
  const video1Ref = useRef<HTMLVideoElement>(null);
  const video2Ref = useRef<HTMLVideoElement>(null);
  const [activeVideo, setActiveVideo] = useState<1 | 2>(1);
  const [isReady, setIsReady] = useState(false);
  const isTransitioningRef = useRef(false);

  // Initialize and play primary video
  useEffect(() => {
    const v1 = video1Ref.current;
    const v2 = video2Ref.current;
    if (!v1) return;

    v1.muted = true;
    if (v2) v2.muted = true;

    const startPlayback = async () => {
      try {
        await v1.play();
        setIsReady(true);
      } catch (err) {
        console.warn('Video auto-playback blocked or interrupted:', err);
      }
    };

    startPlayback();
  }, [src]);

  const handleTimeUpdate = useCallback(
    (currentVideoNum: 1 | 2) => {
      const current = currentVideoNum === 1 ? video1Ref.current : video2Ref.current;
      const next = currentVideoNum === 1 ? video2Ref.current : video1Ref.current;

      if (!current || !next || !current.duration || isNaN(current.duration)) return;

      const triggerLeadTime = crossfadeDurationMs / 1000 + 0.2; // trigger crossfade just before end
      const timeLeft = current.duration - current.currentTime;

      if (timeLeft <= triggerLeadTime && !isTransitioningRef.current) {
        isTransitioningRef.current = true;

        // Prepare and play the other video from beginning
        next.currentTime = 0;
        next
          .play()
          .then(() => {
            // Swap active video to trigger CSS crossfade
            setActiveVideo(currentVideoNum === 1 ? 2 : 1);

            // Reset transition guard after the crossfade completes
            setTimeout(() => {
              isTransitioningRef.current = false;
            }, crossfadeDurationMs + 200);
          })
          .catch((err) => {
            console.warn('Seamless transition play failed:', err);
            isTransitioningRef.current = false;
          });
      }
    },
    [crossfadeDurationMs]
  );

  // Backup loop handler if timeupdate didn't catch it
  const handleEnded = useCallback((currentVideoNum: 1 | 2) => {
    const next = currentVideoNum === 1 ? video2Ref.current : video1Ref.current;
    if (next) {
      next.currentTime = 0;
      next.play().catch(() => {});
      setActiveVideo(currentVideoNum === 1 ? 2 : 1);
    }
    isTransitioningRef.current = false;
  }, []);

  return (
    <div className="relative w-full h-full overflow-hidden">
      {/* Primary Video Buffer */}
      <video
        ref={video1Ref}
        src={src}
        muted
        playsInline
        preload="auto"
        onTimeUpdate={() => handleTimeUpdate(1)}
        onEnded={() => handleEnded(1)}
        className={`absolute inset-0 ${className} transition-opacity duration-[1200ms] ease-in-out will-change-[opacity] ${
          activeVideo === 1 ? 'opacity-100 z-[2]' : 'opacity-0 z-[1]'
        }`}
      />

      {/* Secondary Video Buffer for Seamless Crossfade */}
      <video
        ref={video2Ref}
        src={src}
        muted
        playsInline
        preload="auto"
        onTimeUpdate={() => handleTimeUpdate(2)}
        onEnded={() => handleEnded(2)}
        className={`absolute inset-0 ${className} transition-opacity duration-[1200ms] ease-in-out will-change-[opacity] ${
          activeVideo === 2 ? 'opacity-100 z-[2]' : 'opacity-0 z-[1]'
        }`}
      />

      {/* Subtle ambient scanline and tint overlay for cinematic depth */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-mostar-dark/80 via-transparent to-mostar-dark/70 z-[3]" />
    </div>
  );
};

export default SeamlessVideoPlayer;
