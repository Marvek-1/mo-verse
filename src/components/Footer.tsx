import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0e1726]/85 backdrop-blur-md border-t border-[#35577D]/30 text-[#94A3B8] relative z-10 py-6 sm:py-7 text-xs font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-between gap-5">
        {/* Top Row: Brand Statement (Left) vs System Navigation (Right) */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Left Block */}
          <div className="max-w-xl">
            <div className="font-display font-bold text-sm tracking-wide text-white mb-1">
              MoStar Intelligent Systems Ltd (RC 9753604)
            </div>
            <p className="text-xs text-[#CBD5E1]/75 font-light leading-relaxed">
              MoStar Intelligent Systems Ltd is a Software and Artificial Intelligence company based in Nigeria, building sovereign African intelligence systems that integrate neural intelligence, symbolic reasoning, knowledge-graph memory, voice and human-governed execution, grounded in African knowledge systems and heritage.
            </p>
          </div>

          {/* Right Block */}
          <div className="text-left md:text-right shrink-0">
            <div className="text-xs text-[#CBD5E1]/70 font-light mb-1">
              flamearc@mostarsystems.com
            </div>
            <nav className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-mono text-[#CBD5E1]/80">
              <Link to="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <span className="text-[#35577D]">•</span>
              <Link to="/#what-we-do" className="hover:text-white transition-colors">
                What We Do
              </Link>
              <span className="text-[#35577D]">•</span>
              <Link to="/technologies" className="hover:text-white transition-colors">
                Technologies
              </Link>
              <span className="text-[#35577D]">•</span>
              <Link to="/moscripts" className="hover:text-white transition-colors">
                MoScripts
              </Link>
              <span className="text-[#35577D]">•</span>
              <Link to="/next" className="hover:text-white transition-colors">
                Roadmap
              </Link>
              <span className="text-[#35577D]">•</span>
              <Link to="/about" className="hover:text-white transition-colors">
                About
              </Link>
              <span className="text-[#35577D]">•</span>
              <Link to="/join" className="hover:text-white transition-colors">
                Contact
              </Link>
            </nav>
          </div>
        </div>

        {/* Bottom Row: Copyright (Left) vs Regional & Legal Links (Right) */}
        <div className="pt-3 border-t border-[#35577D]/20 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] font-mono text-[#94A3B8]/70">
          <div>
            © {currentYear} MoStar Intelligent Systems Ltd. All rights reserved.
          </div>

          <div className="flex items-center gap-3">
            <span className="text-[#CBD5E1]/80">Nigeria</span>
            <span className="text-[#35577D]">·</span>
            <Link to="/about" className="hover:text-white transition-colors">
              Privacy
            </Link>
            <span className="text-[#35577D]">·</span>
            <Link to="/about" className="hover:text-white transition-colors">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
