import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Ban } from 'lucide-react';
import { AnimatedSection } from '@/components/AnimatedSection';
import { RoadmapInteractive } from '@/components/RoadmapInteractive';
import { ROADMAP_ITEMS } from '@/data/roadmap';

const HORIZONS: Array<'Next' | 'Then' | 'Later'> = ['Next', 'Then', 'Later'];

const RoadmapNext: React.FC = () => {
  const wontBuild = ROADMAP_ITEMS.filter((r) => r.horizon === 'Not planned');

  return (
    <div className="flex-1 flex flex-col w-full pt-28 sm:pt-32">
      {/* Main Interactive Roadmap Component */}
      <div className="flex-1">
        <RoadmapInteractive />

        {/* Horizons & Non-Goals Section */}
        <section className="relative z-10 py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[#35577D]/30 mt-12">
          <div className="text-center mb-10">
            <span className="px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#141E30] to-[#35577D] border border-[#35577D]/60 text-[#CBD5E1] font-mono text-xs uppercase tracking-[2px] inline-block mb-3 shadow-sm">
              Sequential Horizons & Non-Goals
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Detailed Horizon Intentions
            </h3>
            <p className="text-xs sm:text-sm text-white/60 max-w-xl mx-auto mt-1 font-sans">
              These are intentions, not promises of dates. When something ships, it moves to the Universe.
            </p>
          </div>

          <div className="space-y-12">
            {HORIZONS.map((horizon, idx) => {
              const items = ROADMAP_ITEMS.filter((r) => r.horizon === horizon);
              if (items.length === 0) return null;

              return (
                <AnimatedSection
                  key={horizon}
                  animation="fadeUp"
                  delay={idx * 0.08}
                  className="relative"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <span className="px-3 py-1 rounded-full bg-gradient-to-r from-[#141E30] to-[#35577D] border border-[#35577D]/60 font-mono text-xs font-bold text-[#CBD5E1] uppercase tracking-wider">
                      Horizon: {horizon}
                    </span>
                    <div className="h-px flex-1 bg-[#35577D]/30" />
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    {items.map((item) => (
                      <div
                        key={item.id}
                        className="rounded-2xl bg-gradient-to-b from-[#141E30]/95 via-[#18283e]/90 to-[#141E30]/95 border border-[#35577D]/45 hover:border-[#35577D]/90 transition-all p-6 flex flex-col justify-between shadow-xl backdrop-blur-md"
                      >
                        <div>
                          <h4 className="font-display text-lg font-bold text-white mb-2">
                            {item.title}
                          </h4>
                          {item.enables && (
                            <p className="text-white/80 text-xs mb-4 leading-relaxed font-sans">
                              <span className="text-[10px] font-mono text-[#f2d993] block mb-1 uppercase tracking-wider">
                                What it enables:
                              </span>
                              {item.enables}
                            </p>
                          )}
                        </div>

                        {item.dependsOn && (
                          <div className="pt-3 border-t border-white/10 text-[11px] font-mono text-white/50">
                            <span className="text-white/30">Depends on:</span> {item.dependsOn}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </AnimatedSection>
              );
            })}

            {/* What We Will NOT Build */}
            {wontBuild.length > 0 && (
              <AnimatedSection
                animation="fadeUp"
                className="p-8 rounded-3xl bg-red-950/25 border border-red-500/30 relative overflow-hidden"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400">
                    <Ban className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-display text-xl font-bold text-white">
                      What We Will Not Build
                    </h4>
                    <p className="text-red-300/70 text-xs font-mono">
                      Boundary pledges & Non-negotiable architectural limits
                    </p>
                  </div>
                </div>

                <p className="text-white/70 text-xs mb-6 leading-relaxed font-sans">
                  Clear bounds protect people from algorithm arrogance. These are architectural promises we hold permanently:
                </p>

                <div className="grid sm:grid-cols-3 gap-4">
                  {wontBuild.map((item) => (
                    <div
                      key={item.id}
                      className="p-4 rounded-xl bg-black/40 border border-red-500/20 flex items-start gap-3"
                    >
                      <div className="w-2 h-2 rounded-full bg-red-500 mt-2 shrink-0" />
                      <div>
                        <h5 className="text-xs font-semibold text-white mb-1">
                          {item.title}
                        </h5>
                        <p className="text-[10px] font-mono text-white/40">
                          Pledged non-goal
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </AnimatedSection>
            )}
          </div>
        </section>
      </div>

      {/* Footer Navigation */}
      <section className="py-12 border-t border-[#35577D]/30 bg-[#0b1320]/45 relative z-10 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-mono text-white/50 mb-4">
            Ready to contribute to the horizons?
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/join"
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#e8cf90] to-[#b58c45] text-black font-bold text-xs font-mono tracking-wider hover:brightness-110 transition-all inline-flex items-center gap-2"
            >
              Join the Circle <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              to="/updates"
              className="px-6 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white/80 hover:text-white text-xs font-mono tracking-wider transition-all"
            >
              See Updates & Corrections
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default RoadmapNext;
