import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Layers, Activity } from 'lucide-react';
import { agents, LAYER_ORDER, ACTIVATION_SEQUENCE } from '../data/agents';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ChatBot from '@/components/ChatBot';
import BackgroundField from '@/components/BackgroundField';

const PARTICLES = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  left: `${((i * 31 + 7) % 94) + 3}%`,
  top: `${((i * 47 + 19) % 94) + 3}%`,
  delay: `${(i * 0.25) % 5}s`,
  duration: `${4 + (i * 0.35) % 4}s`,
}));

const Agents = () => {
  const [activeLayer, setActiveLayer] = useState<string>('ALL');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filteredAgents = activeLayer === 'ALL'
    ? agents
    : agents.filter((a) => a.layer.toUpperCase() === activeLayer.toUpperCase());

  const sortedAgents = [...filteredAgents].sort((a, b) => {
    return LAYER_ORDER.indexOf(a.layer) - LAYER_ORDER.indexOf(b.layer);
  });

  return (
    <div className="min-h-screen bg-[#141E30] bg-navy-mirage-canvas text-white overflow-x-hidden selection:bg-mostar-cyan/30 selection:text-mostar-cyan flex flex-col">
      <Navbar />

      {/* Cyber Grid & Animated Nodes Background */}
      <BackgroundField opacity={0.12} fadeMask={false} color="#38bdf8" className="h-full w-full pointer-events-none fixed inset-0 z-0" />
      <div className="fixed inset-0 bg-cyber-grid bg-[length:32px_32px] opacity-10 pointer-events-none z-0" />
      <div className="fixed -top-40 -left-40 w-96 h-96 bg-[#35577D]/20 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="fixed -bottom-40 -right-40 w-96 h-96 bg-[#141E30]/40 rounded-full blur-[120px] pointer-events-none z-0" />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative flex items-center justify-center overflow-hidden pt-28 sm:pt-32 pb-12 sm:pb-16 z-10">
          {/* Animated Particles */}
          <div className="absolute inset-0 z-10 overflow-hidden pointer-events-none">
            {PARTICLES.map((p) => (
              <div
                key={p.id}
                className="absolute w-1 h-1 bg-mostar-cyan/30 rounded-full animate-float blur-[0.5px]"
                style={{
                  left: p.left,
                  top: p.top,
                  animationDelay: p.delay,
                  animationDuration: p.duration,
                }}
              />
            ))}
          </div>

          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-20">
            <span className="px-4 py-1.5 rounded-full bg-mostar-cyan/10 border border-mostar-cyan/30 text-mostar-cyan font-mono text-xs uppercase tracking-[2px] inline-block mb-4">
              Autonomous Node Network
            </span>

            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-5 tracking-tight">
              Agents of the{' '}
              <span className="bg-blue-magenta-gradient text-gradient">
                MoStar Grid
              </span>
            </h1>

            <p className="text-base sm:text-lg text-white/70 max-w-3xl mx-auto mb-8 leading-relaxed font-light">
              Sovereign digital entities bound by transparent operational covenants. Each node enforces ethical boundaries, cryptographic verification, and human-in-the-loop governance.
            </p>

            {/* Architecture Ribbon */}
            <div className="inline-flex flex-wrap items-center justify-center gap-2 px-6 py-2.5 glassmorphism border border-white/10 rounded-full shadow-lg">
              <Layers className="w-4 h-4 text-mostar-cyan" />
              <span className="font-mono text-xs text-white/80 tracking-wider">
                OVERLORD → ORIGIN → GUARDIAN → SOUL → MIND → LOGIC → HEART → CATALYST → META → BODY
              </span>
            </div>
          </div>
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
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedAgents.map((agent) => (
              <Link
                key={agent.id}
                to={`/agent/${agent.id}`}
                className="group relative overflow-hidden rounded-2xl glassmorphism border border-white/10 hover:border-mostar-cyan/50 hover:shadow-[0_0_30px_rgba(0,212,255,0.15)] transition-all duration-300 flex flex-col justify-between"
              >
                {/* Image & Header */}
                <div>
                  <div className="relative h-60 overflow-hidden bg-black/60">
                    <div className={`absolute inset-0 bg-gradient-to-t ${agent.gradient} opacity-20`} />
                    <img
                      src={agent.image}
                      alt={agent.name}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#090f1e] via-[#090f1e]/40 to-transparent" />

                    {/* Layer & Insignia Badges */}

                    <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5">
                      <span className="px-2.5 py-1 text-[11px] font-mono font-semibold tracking-wider text-mostar-cyan bg-black/70 rounded-full border border-mostar-cyan/30">
                        {agent.layer}
                      </span>
                      {agent.insignia && (
                        <span className="text-sm px-2 py-0.5 bg-black/70 rounded-full border border-white/10">
                          {agent.insignia}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-6">
                    <h3 className="font-display text-2xl font-bold text-white mb-1 group-hover:text-mostar-cyan transition-colors">
                      {agent.name}
                    </h3>
                    <p className={`font-mono text-xs font-medium tracking-wider ${agent.color} mb-3 uppercase`}>
                      {agent.title}
                    </p>
                    <p className="text-white/60 text-sm line-clamp-2 mb-4 leading-relaxed font-light">
                      {agent.essence}
                    </p>

                    {/* Soulprint Traits */}
                    {agent.soulprint && agent.soulprint.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {agent.soulprint.slice(0, 3).map((trait, i) => (
                          <span
                            key={i}
                            className="px-2.5 py-1 bg-white/5 border border-white/10 rounded-md text-[11px] text-white/70 font-mono"
                          >
                            {trait}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Bonded Entity */}
                    {agent.bondedTo && (
                      <div className="text-xs text-white/40 font-mono">
                        BONDED: <span className="text-white/70">{agent.bondedTo}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Card Footer CTA */}
                <div className="px-6 py-4 border-t border-white/10 flex items-center justify-between text-white/60 group-hover:text-mostar-cyan transition-colors bg-white/[0.01]">
                  <span className="font-mono text-xs uppercase tracking-wider">Inspect Entity</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Activation Sequence Section */}
      <section className="py-20 border-t border-white/10 bg-[#060910] relative z-10">
        <div className="container mx-auto max-w-5xl px-4">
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
        </div>
      </section>
      </main>

      <Footer />
      <ChatBot />
    </div>
  );
};

export default Agents;
