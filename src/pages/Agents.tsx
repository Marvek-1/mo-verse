import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Layers, Activity, Cpu, Flame, Shield, BookOpen, Brain, Scale, Heart, GitBranch } from 'lucide-react';
import { agents, LAYER_ORDER, ACTIVATION_SEQUENCE } from '../data/agents';
import { AnimatedSection, StaggerContainer, StaggerItem } from '@/components/AnimatedSection';

const layerIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Overlord: Cpu,
  Origin: Flame,
  Guardian: Shield,
  Soul: BookOpen,
  Mind: Brain,
  Logic: Scale,
  Heart: Heart,
  Catalyst: Flame,
  Meta: GitBranch,
  Body: Activity,
};

const PARTICLES = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  left: `${((i * 31 + 7) % 94) + 3}%`,
  top: `${((i * 43 + 19) % 94) + 3}%`,
  delay: `${(i * 0.25) % 5}s`,
  duration: `${4 + (i * 0.35) % 4}s`,
}));

const Agents = () => {
  const [activeLayer, setActiveLayer] = useState<string>('ALL');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredAgents = activeLayer === 'ALL'
    ? agents
    : agents.filter((a) => a.layer.toUpperCase() === activeLayer.toUpperCase());

  const sortedAgents = [...filteredAgents].sort((a, b) => {
    return LAYER_ORDER.indexOf(a.layer) - LAYER_ORDER.indexOf(b.layer);
  });

  return (
    <div className="flex-1 flex flex-col w-full selection:bg-mostar-cyan/30 selection:text-mostar-cyan">
      {/* Hero Section */}
      <section className="relative flex items-center justify-center overflow-hidden pt-28 sm:pt-32 pb-10 sm:pb-14 z-10 px-4 sm:px-6 lg:px-8">
        <AnimatedSection animation="fadeUp" className="w-full max-w-5xl mx-auto text-center relative z-20 rounded-3xl bg-[#0a101d]/88 border border-[#35577D]/50 p-6 sm:p-8 backdrop-blur-md shadow-xl">
            <span className="px-4 py-1.5 rounded-full bg-mostar-cyan/15 border border-mostar-cyan/40 text-mostar-cyan font-mono text-xs uppercase tracking-[2px] inline-block mb-4">
              Autonomous Node Network
            </span>

            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-5 tracking-tight">
              Agents of the{' '}
              <span className="bg-blue-magenta-gradient text-gradient">
                MoStar Grid
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-200 max-w-3xl mx-auto mb-8 leading-relaxed">
              Governed entities bound by written covenants. Every decision and revision is recorded with human sign-off.
            </p>

            {/* Architecture Ribbon */}
            <div className="inline-flex flex-wrap items-center justify-center gap-2 px-5 py-2.5 bg-[#10192b] border border-[#35577D]/50 rounded-2xl shadow-lg max-w-full">
              <Layers className="w-4 h-4 text-mostar-cyan shrink-0" />
              <span className="font-mono text-xs text-slate-200 tracking-wider leading-relaxed">
                OVERLORD → ORIGIN → GUARDIAN → SOUL → MIND → LOGIC → HEART → CATALYST → META → BODY
              </span>
            </div>
        </AnimatedSection>
      </section>

        {/* Layer Filter Toolbar */}
        <section className="border-y border-white/10 bg-[#080d1a]/80 backdrop-blur-md sticky top-16 z-30 py-3">
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-center gap-2 overflow-x-auto no-scrollbar">
            {['ALL', ...LAYER_ORDER].map((layer) => (
              <button
                key={layer}
                onClick={() => setActiveLayer(layer)}
                className={`px-4 py-1.5 rounded-full text-xs font-mono tracking-wider uppercase transition-all duration-300 whitespace-nowrap ${
                  activeLayer.toUpperCase() === layer.toUpperCase()
                    ? 'bg-mostar-cyan/20 text-mostar-cyan border border-mostar-cyan/60 shadow-[0_0_12px_rgba(0,212,255,0.25)] font-semibold'
                    : 'text-white/60 hover:text-white hover:bg-white/5 border border-transparent'
                }`}
              >
                {layer}
              </button>
            ))}
          </div>
        </section>

        {/* Agents Grid */}
        <section className="py-12 sm:py-16 relative z-10">
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" staggerDelay={0.05}>
            {sortedAgents.map((agent) => {
              const FallbackIcon = layerIconMap[agent.layer] || Activity;
              return (
              <StaggerItem key={agent.id} animation="scaleUp" className="flex">
              <Link
                to={`/agent/${agent.id}`}
                className="group relative overflow-hidden rounded-2xl glassmorphism border border-white/10 hover:border-mostar-cyan/50 hover:shadow-[0_0_30px_rgba(0,212,255,0.15)] transition-all duration-300 flex flex-col justify-between w-full"
              >
                {/* Image & Header */}
                <div>
                    {/* Image / Lucide Icon Fallback */}
                    <div className="relative h-60 overflow-hidden bg-black/60 flex items-center justify-center">
                      <div className={`absolute inset-0 bg-gradient-to-t ${agent.gradient} opacity-20`} />
                      {agent.image && !failedImages[agent.id] ? (
                        <img
                          src={agent.image}
                          alt={agent.name}
                          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                          onError={() => setFailedImages((prev) => ({ ...prev, [agent.id]: true }))}
                        />
                      ) : (
                        <div className={`relative z-10 w-24 h-24 rounded-2xl bg-gradient-to-br ${agent.gradient} flex items-center justify-center shadow-2xl border border-white/15 group-hover:scale-105 transition-transform duration-500`}>
                          <FallbackIcon className="w-12 h-12 text-white" />
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#090f1e] via-[#090f1e]/40 to-transparent pointer-events-none" />
                    </div>

                    {/* Card Content: Name and Role only */}
                    <div className="p-6">
                      <h3 className="font-display text-2xl font-bold text-white mb-1 group-hover:text-mostar-cyan transition-colors">
                        {agent.name}
                      </h3>
                      <p className={`font-mono text-xs font-medium tracking-wider ${agent.color} uppercase`}>
                        {agent.title}
                      </p>
                    </div>
                  </div>

                {/* Card Footer CTA */}
                <div className="px-6 py-4 border-t border-white/10 flex items-center justify-between text-white/60 group-hover:text-mostar-cyan transition-colors bg-white/[0.01]">
                  <span className="font-mono text-xs uppercase tracking-wider">Inspect Entity</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
              </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* Activation Sequence Section */}
      <section className="py-20 border-t border-[#35577D]/30 bg-[#0b1320]/45 relative z-10">
        <AnimatedSection animation="fadeUp" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="px-4 py-1.5 rounded-full bg-mostar-cyan/10 border border-mostar-cyan/30 text-mostar-cyan font-mono text-xs uppercase tracking-[2px] inline-block mb-3">
              Coordination Mesh
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Agent Activation Sequence
            </h2>
          </div>

          <div className="space-y-4">
            {ACTIVATION_SEQUENCE.map((item) => (
              <div
                key={item.step}
                className="flex items-start gap-4 p-5 rounded-2xl glassmorphism border border-white/10 hover:border-mostar-cyan/30 transition-all duration-300"
              >
                <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-mostar-blue to-mostar-cyan flex items-center justify-center text-white font-mono font-bold text-sm shadow-md">
                  {item.step}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <span className="font-display text-lg font-bold text-white">{item.agent}</span>
                    <span className="text-base">{item.insignia}</span>
                    <span className="px-2 py-0.5 bg-white/10 rounded-md text-[11px] font-mono text-mostar-cyan">{item.layer}</span>
                  </div>
                  <p className="text-white/70 text-sm leading-relaxed">{item.action}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12 p-8 rounded-2xl glassmorphism border border-mostar-cyan/30 bg-gradient-to-b from-mostar-cyan/5 to-transparent">
            <p className="font-display text-lg md:text-xl text-mostar-light-blue tracking-wide italic">
              "The Grid does not act alone. The Grid acts as one."
            </p>
            <span className="block mt-2 text-xs font-mono tracking-widest text-white/40 uppercase">
              — MoStar Living Covenant
            </span>
          </div>
        </AnimatedSection>
      </section>
    </div>
  );
};

export default Agents;
