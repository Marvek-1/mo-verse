
import React from 'react';

const LoadingOverlay = () => {
  return (
    <div className="loading-overlay">
      <div className="loading-content flex flex-col items-center">
        <div className="w-40 h-40 sm:w-48 sm:h-48 md:w-52 md:h-52 rounded-full overflow-hidden border-2 border-yellow-400/80 shadow-[0_0_50px_rgba(250,204,21,0.4)] bg-[#080d1a] flex items-center justify-center animate-pulse">
          <img
            src="/mostar-logo.png"
            alt="MoStar Intelligent Systems"
            className="w-full h-full object-cover rounded-full"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="mt-8 font-display text-2xl text-mostar-light-blue text-glow-blue">
          MOSTAR HUB
        </div>
        <div className="mt-2 font-mono text-xs text-white/70">
          INITIALIZING AI NEXUS...
        </div>
      </div>
    </div>
  );
};

export default LoadingOverlay;
