import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Shield, Heart, BookOpen, Scale, Flame, ChevronRight, Cpu, CheckCircle2, Eye, ShieldAlert, HeartPulse } from 'lucide-react';
import { guardians } from '../data/guardians';
import { baseModels } from '../data/baseModels';
import { AnimatedSection, StaggerContainer, StaggerItem } from '@/components/AnimatedSection';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  'woo-tak': Scale,
  mo: Cpu,
  tsatse: Cpu,
  'code-conduit': Shield,
  writer: BookOpen,
  'flameborn-writer': BookOpen,
  'rad-x': Heart,
  sentinel: Shield,
  oracle: Eye,
  overlord: ShieldAlert,
  healer: HeartPulse,
  archivist: BookOpen,
  balancer: Scale,
  flameborn: Flame
};

const Guardians = () => {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <div className="flex-1 flex flex-col w-full selection:bg-mostar-cyan/30 selection:text-mostar-cyan">
      {/* Hero Section */}
      <section className="relative flex items-center justify-center overflow-hidden pt-28 sm:pt-32 pb-10 sm:pb-12 z-10 px-4 sm:px-6 lg:px-8">
        <AnimatedSection animation="fadeUp" className="w-full max-w-4xl mx-auto text-center relative z-20">
          <div className="bg-[#0a101d]/88 border border-[#35577D]/50 rounded-3xl p-6 sm:p-10 backdrop-blur-md shadow-2xl">
            <span className="px-4 py-1.5 rounded-full bg-mostar-cyan/15 border border-mostar-cyan/40 text-mostar-cyan font-mono text-xs uppercase tracking-[2px] inline-block mb-4">
              System Guardians
            </span>

            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-5 tracking-tight">
              The{' '}
              <span className="bg-blue-magenta-gradient text-gradient">
                Guardians
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-200 max-w-2xl mx-auto mb-5 leading-relaxed">
              Each guardian embodies a transparent principle and an operational bound across MoStar healthcare and logistics systems.
            </p>

            <p className="font-mono text-xs text-mostar-light-blue tracking-wider uppercase">
              "Models propose. People decide. Guardians bound."
            </p>
          </div>
        </AnimatedSection>
      </section>

      {/* Guardians Grid: Portrait, Name, Role, and One-Line Role Description */}
      <section className="py-10 sm:py-12 relative z-10">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" staggerDelay={0.05}>
            {guardians.map((guardian) => {
              const GuardianIcon = iconMap[guardian.id] || Shield;
              return (
                <StaggerItem key={guardian.id} animation="scaleUp" className="flex">
                  <Link
                    to={`/guardian/${guardian.id}`}
                    className="group relative overflow-hidden rounded-2xl bg-[#0d1526] border border-[#35577D]/50 hover:border-mostar-cyan/60 hover:shadow-[0_0_30px_rgba(0,212,255,0.18)] transition-all duration-300 flex flex-col justify-between w-full shadow-xl"
                  >
                    <div>
                      {/* Portrait or Icon Fallback */}
                      <div className="relative h-72 overflow-hidden bg-[#060a14] flex items-center justify-center">
                        <div className={`absolute inset-0 bg-gradient-to-t ${guardian.gradient} opacity-20`} />
                        {guardian.image && !failedImages[guardian.id] ? (
                          <img
                            src={guardian.image}
                            alt={guardian.name}
                            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                            onError={() => setFailedImages((prev) => ({ ...prev, [guardian.id]: true }))}
                          />
                        ) : (
                          <div className="relative z-10 flex flex-col items-center justify-center p-6">
                            <div className={`w-24 h-24 rounded-2xl bg-gradient-to-br ${guardian.gradient} flex items-center justify-center shadow-2xl border border-white/15 group-hover:scale-105 transition-transform duration-500`}>
                              <GuardianIcon className="w-12 h-12 text-white" />
                            </div>
                          </div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0d1526] via-[#0d1526]/35 to-transparent pointer-events-none" />
                      </div>

                      {/* Content: Name, Role, and One-Line Role Description */}
                      <div className="p-6">
                        <h3 className="font-display text-2xl font-bold text-white mb-1 group-hover:text-mostar-cyan transition-colors">
                          {guardian.name}
                        </h3>
                        <p className={`font-mono text-xs font-semibold ${guardian.color} uppercase tracking-wider mb-3`}>
                          {guardian.role || guardian.title}
                        </p>
                        {guardian.description && (
                          <p className="text-sm text-slate-200 leading-relaxed">
                            {guardian.description}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Card Footer */}
                    <div className="px-6 py-4 border-t border-white/10 flex items-center justify-between text-slate-300 group-hover:text-mostar-cyan transition-colors bg-[#090f1d]">
                      <span className="font-mono text-xs uppercase tracking-wider">View Guardian</span>
                      <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerContainer>

          {/* Base Models Band */}
          <section className="mt-20 pt-12 border-t border-white/15" aria-labelledby="base-models-h">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 bg-[#0d1526] border border-[#35577D]/45 rounded-2xl p-6 shadow-xl">
              <div>
                <span className="px-3 py-1 rounded-full bg-mostar-blue/25 border border-mostar-blue/45 text-mostar-cyan font-mono text-xs uppercase tracking-widest inline-block mb-2">
                  Underlying Intelligence
                </span>
                <h2 id="base-models-h" className="font-display text-3xl font-bold text-white tracking-tight">
                  Base Models Band
                </h2>
                <p className="text-slate-200 text-base max-w-2xl mt-2 leading-relaxed">
                  Guardians run on base models that can be swapped. The model is replaceable. The Grid is the mind.
                </p>
              </div>
              <div className="mt-4 md:mt-0 text-xs font-mono text-slate-300">
                Modular capability substrates · Models propose, people decide
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {baseModels.map((m) => (
                <div
                  key={m.id}
                  className="rounded-2xl bg-[#0d1526] p-6 border border-[#35577D]/45 hover:border-mostar-cyan/45 transition-all flex flex-col justify-between shadow-xl"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="px-2.5 py-0.5 rounded-full bg-white/5 border border-white/15 text-[11px] font-mono text-mostar-cyan">
                        {m.internalCode || 'CAPABILITY'}
                      </span>
                      <span className="flex items-center gap-1 text-[11px] font-mono text-amber-300">
                        <CheckCircle2 className="w-3 h-3" /> {m.verifiedOn || 'PILOT'}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-white mb-1">
                      {m.name}
                    </h3>
                    <p className="text-xs font-mono text-slate-300 mb-3">{m.maker}</p>
                    <p className="text-sm text-slate-200 mb-4 leading-relaxed">
                      {m.usedFor}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono">
                    <div className="text-slate-300">
                      Governance: <span className="text-slate-100 ml-1">{m.license}</span>
                    </div>
                    {m.guardianName && (
                      <span className="text-mostar-light-blue">
                        → {m.guardianName}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <p className="text-slate-300 text-xs font-mono mt-6 text-center">
              Capabilities are modular and human-governed. Models propose. People decide. Guardians bound.
            </p>
          </section>
        </div>
      </section>

      {/* Artifacts Philosophy */}
      <section className="py-16 border-t border-[#35577D]/40 bg-[#0a101d]/90 relative z-10">
        <AnimatedSection animation="fadeUp" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="px-4 py-1.5 rounded-full bg-mostar-cyan/15 border border-mostar-cyan/40 text-mostar-cyan font-mono text-xs uppercase tracking-[2px] inline-block mb-3">
            Core Philosophy
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-6">
            Artifacts, Not Features
          </h2>
          <p className="text-base sm:text-lg text-slate-200 leading-relaxed mb-6">
            MoStar does not ship arbitrary features; it ships <strong className="text-white">operational artifacts</strong>.
            Each artifact embodies a principle and a promise: "This system exists to guard human safety, transparent supply, and patient dignity."
          </p>
          <p className="text-slate-300 text-sm font-mono">
            Every clinical decision-maker must know exactly which Guardian bounds the model's outputs.
          </p>
        </AnimatedSection>
      </section>
    </div>
  );
};

export default Guardians;
