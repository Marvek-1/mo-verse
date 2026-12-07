import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, History } from 'lucide-react';
import { SYSTEM_UPDATES } from '@/data/updates';
import { AnimatedSection, StaggerContainer, StaggerItem } from '@/components/AnimatedSection';

const Updates: React.FC = () => {
  return (
    <div className="flex-1 flex flex-col w-full selection:bg-mostar-cyan/30 selection:text-mostar-cyan">
      {/* Hero */}
      <section className="relative pt-28 sm:pt-32 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8 z-10">
        <AnimatedSection animation="fadeUp" className="max-w-7xl mx-auto text-center">
          <span className="px-4 py-1.5 rounded-full bg-mostar-cyan/10 border border-mostar-cyan/30 text-mostar-cyan font-mono text-xs uppercase tracking-[2px] inline-block mb-4">
            Principle 02 Ledger
          </span>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6 tracking-tight">
            Updates & <span className="bg-blue-magenta-gradient text-gradient">Corrections</span>
          </h1>
          <p className="text-base sm:text-lg text-white/70 max-w-2xl mx-auto leading-relaxed font-light mb-6">
            Approved updates, newest first. A correction is a new entry beside the original, and the original stays. Nothing is erased.
          </p>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-white/70">
            <History className="w-4 h-4 text-mostar-cyan" />
            <span>Rule: Mistakes are corrected in the open.</span>
          </div>
        </AnimatedSection>
      </section>

      {/* Updates Stream */}
      <section className="relative z-10 py-8 pb-20 px-4 sm:px-6 lg:px-8 flex-1">
        <StaggerContainer className="max-w-3xl mx-auto space-y-6" staggerDelay={0.07}>
          {SYSTEM_UPDATES.map((update) => (
            <StaggerItem
              key={update.id}
              animation="fadeUp"
              className="p-6 sm:p-8 rounded-2xl glassmorphism border border-white/10 hover:border-mostar-cyan/30 transition-all relative"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-md bg-mostar-cyan/10 border border-mostar-cyan/30 text-[11px] font-mono text-mostar-cyan">
                    {update.kind}
                  </span>
                  <span className="text-xs font-mono text-white/50">
                    Component: <strong className="text-white/80">{update.component}</strong>
                  </span>
                </div>
                <time className="text-xs font-mono text-white/40">
                  {update.date}
                </time>
              </div>

              <p className="text-white/90 text-sm sm:text-base leading-relaxed mb-4">
                {update.summary}
              </p>

              {update.evidenceUrl && (
                <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                  <span className="text-[11px] font-mono text-white/40">
                    Pilot record
                  </span>
                  <Link
                    to={update.evidenceUrl}
                    className="text-xs font-mono text-mostar-cyan hover:underline inline-flex items-center gap-1"
                  >
                    How to check <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              )}
            </StaggerItem>
          ))}

          {/* Submission Notice */}
          <StaggerItem animation="fadeUp" className="p-6 rounded-2xl bg-[#0c1522]/85 border border-[#35577D]/40 text-center">
            <h3 className="font-display text-lg font-bold text-white mb-2">
              Found an Error in Our Records?
            </h3>
            <p className="text-white/60 text-xs sm:text-sm max-w-lg mx-auto leading-relaxed mb-4">
              We welcome corrections from researchers, readers, and communities. All verified errata are permanently appended to this register.
            </p>
            <a
              href="mailto:flamearc@mostarsystems.com?subject=Record%20Correction%20Submission"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-mono text-white transition-all border border-white/10"
            >
              Submit a Correction Notice <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </StaggerItem>
        </StaggerContainer>
      </section>
    </div>
  );
};

export default Updates;
