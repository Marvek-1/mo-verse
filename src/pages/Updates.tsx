import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, History } from 'lucide-react';
import { SYSTEM_UPDATES } from '@/data/updates';
import { AnimatedSection, StaggerContainer, StaggerItem } from '@/components/AnimatedSection';

const Updates: React.FC = () => {
  return (
    <div className="flex-1 flex flex-col w-full selection:bg-mostar-cyan/30 selection:text-mostar-cyan">
      {/* Hero */}
      <section className="relative pt-28 sm:pt-32 pb-10 sm:pb-12 px-4 sm:px-6 lg:px-8 z-10">
        <AnimatedSection animation="fadeUp" className="max-w-4xl mx-auto text-center rounded-3xl bg-[#0a101d]/88 border border-[#35577D]/50 p-6 sm:p-8 backdrop-blur-md shadow-xl">
          <span className="px-4 py-1.5 rounded-full bg-mostar-cyan/15 border border-mostar-cyan/40 text-mostar-cyan font-mono text-xs uppercase tracking-[2px] inline-block mb-4">
            Principle 02 Ledger
          </span>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 tracking-tight">
            Updates & <span className="bg-blue-magenta-gradient text-gradient">Corrections</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-200 max-w-2xl mx-auto leading-relaxed mb-6">
            Approved updates, newest first. A correction is a new entry beside the original, and the original stays. Nothing is erased.
          </p>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#10192b] border border-[#35577D]/50 text-xs font-mono text-slate-200">
            <History className="w-4 h-4 text-mostar-cyan shrink-0" />
            <span>Rule: Mistakes are corrected in the open.</span>
          </div>
        </AnimatedSection>
      </section>

      {/* Updates Stream */}
      <section className="relative z-10 py-6 pb-20 px-4 sm:px-6 lg:px-8 flex-1">
        <StaggerContainer className="max-w-3xl mx-auto space-y-6" staggerDelay={0.07}>
          {SYSTEM_UPDATES.map((update) => (
            <StaggerItem
              key={update.id}
              animation="fadeUp"
              className="p-6 sm:p-8 rounded-2xl bg-[#0d1526]/95 border border-[#35577D]/50 hover:border-mostar-cyan/40 transition-all relative shadow-xl"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-md bg-mostar-cyan/15 border border-mostar-cyan/40 text-[11px] font-mono text-mostar-cyan">
                    {update.kind}
                  </span>
                  <span className="text-xs font-mono text-slate-300">
                    Component: <strong className="text-white">{update.component}</strong>
                  </span>
                </div>
                <time className="text-xs font-mono text-slate-300">
                  {update.date}
                </time>
              </div>

              <p className="text-slate-100 text-sm sm:text-base leading-relaxed mb-4">
                {update.summary}
              </p>

              {update.evidenceUrl && (
                <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                  <span className="text-[11px] font-mono text-slate-300">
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
