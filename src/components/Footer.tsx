import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { THE_GRID_REDIRECT_URL, PUBLIC_CONTACT_EMAIL } from '@/config/navigation';
import SplitFlapText from '@/components/ui/SplitFlapText';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#070b14]/95 backdrop-blur-xl border-t border-[#F5C518]/20 text-slate-300 relative z-10 pt-14 pb-10 text-xs font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-between gap-10">
        {/* Chapter 6 Finale: Enter the Grid Flip-Board CTA */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/10">
          <div className="space-y-3">
            <span className="text-[11px] font-mono uppercase tracking-[0.24em] text-[#F5C518] block">
              Chapter 06 · Sovereign Access
            </span>
            <h2 className="m-0">
              <SplitFlapText
                text="ENTER THE GRID"
                fontSize={30}
                padTo={14}
                tileRadius={6}
                tileColor="#0f172a"
                textColor="#F5C518"
                flipDuration={0.07}
                flipsPerChar={3}
                loop={false}
                flipOnEnter
              />
            </h2>
          </div>

          <a
            href={THE_GRID_REDIRECT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-[#F5C518] hover:bg-white text-[#070b14] font-mono text-xs font-bold uppercase tracking-wider shadow-[0_0_24px_rgba(245,197,24,0.32)] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <span>Enter the Grid</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* Brand Statement (Left) vs Public Navigation (Right) */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <div className="font-display font-bold text-sm tracking-wide text-white mb-1.5">
              MoStar Intelligent Systems Ltd (RC 9753604)
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              MoStar Intelligent Systems Ltd is a Software and Artificial Intelligence company based in Nigeria, building sovereign African intelligence systems that integrate neural intelligence, symbolic reasoning, knowledge-graph memory, voice and human-governed execution, grounded in African knowledge systems and heritage.
            </p>
          </div>

          <div className="text-left md:text-right shrink-0">
            <a
              href={`mailto:${PUBLIC_CONTACT_EMAIL}`}
              className="text-xs text-[#F5C518] hover:text-white font-mono inline-block mb-2.5 transition-colors"
            >
              {PUBLIC_CONTACT_EMAIL}
            </a>
            <nav className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-mono text-[#F5C518]" aria-label="Footer Navigation">
              <Link to="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <span className="text-white/25" aria-hidden="true">/</span>
              <Link to="/#mission" className="hover:text-white transition-colors">
                About
              </Link>
              <span className="text-white/25" aria-hidden="true">/</span>
              <Link to="/docs/principles" className="hover:text-white transition-colors">
                Principle Papers
              </Link>
              <span className="text-white/25" aria-hidden="true">/</span>
              <a href={`mailto:${PUBLIC_CONTACT_EMAIL}`} className="hover:text-white transition-colors">
                Contact
              </a>
              <span className="text-white/25" aria-hidden="true">/</span>
              <a
                href={THE_GRID_REDIRECT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors font-semibold"
              >
                Enter the Grid
              </a>
            </nav>
          </div>
        </div>

        {/* Bottom Row: Copyright (Left) vs Jurisdiction */}
        <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] font-mono text-slate-400">
          <div>
            © {currentYear} MoStar Intelligent Systems Ltd. All rights reserved.
          </div>

          <div className="flex items-center gap-3">
            <span className="text-slate-200">Nigeria</span>
            <span className="text-white/25" aria-hidden="true">·</span>
            <Link to="/docs/principles" className="text-[#F5C518] hover:text-white transition-colors">
              Governance Papers
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
