import React from 'react';
import { BookOpen, Scale, Building2, Globe, Brain, Volume2 } from 'lucide-react';
import { AnimatedSection, StaggerContainer, StaggerItem } from './AnimatedSection';
import BackgroundField from './BackgroundField';

const sovereigntyPrinciples = [
  {
    icon: <BookOpen className="h-6 w-6 text-mostar-cyan" />,
    emoji: '📖',
    title: 'SANKOFA Protocol',
    description: 'Turn disease eradication into wealth reclamation. RAD-X detects outbreak → traces colonial-era infrastructure failure → mints Looted Infrastructure Bonds.',
  },
  {
    icon: <Scale className="h-6 w-6 text-mostar-magenta" />,
    emoji: '⚖️',
    title: 'NOODL Integration',
    description: 'Asymmetric access rights giving broad usage to African users while requiring benefit-sharing from non-African commercial users. The data sovereignty layer.',
  },
  {
    icon: <Building2 className="h-6 w-6 text-mostar-green" />,
    emoji: '🏛️',
    title: 'Akwa Ibom Pilot Covenant',
    description: "Governance framework with hardened safeguards. Community audit councils, scope firewalls, founder-less operation protocols.",
  },
  {
    icon: <Globe className="h-6 w-6 text-mostar-light-blue" />,
    emoji: '🕊️',
    title: 'Ubuntu in Silicon',
    description: '"I am because we are." Multi-Model Mesh — no single vendor controls sovereignty. Consciousness from interaction, not isolation.',
  },
  {
    icon: <Brain className="h-6 w-6 text-mostar-purple" />,
    emoji: '🎲',
    title: 'Ifá Computational Core',
    description: '256 binary patterns for parallel state resolution. All states exist simultaneously until context collapses them. Ancestral mathematics for AI.',
  },
  {
    icon: <Volume2 className="h-6 w-6 text-mostar-cyan" />,
    emoji: '🔊',
    title: 'Ibibio Language Layer',
    description: '196 dictionary entries, 222 audio files, 100% mapped. "Iko Ikang" — the Voice of Flame speaks in its native tongue.',
  },
];

const VisionSection = () => {
  return (
    <section id="vision" className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-[#141E30]/95 scroll-mt-20 border-b border-[#35577D]/30">
      {/* Animated Nodes Background Field */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <BackgroundField
          opacity={0.12}
          fadeMask={false}
          color="#38bdf8"
          nodes={26}
          className="h-full w-full"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#141E30]/60 via-[#1e3352]/15 to-[#141E30]/80" />
        <div className="absolute inset-0 bg-cyber-grid bg-[length:24px_24px] opacity-10" />
      </div>

      <div className="w-full max-w-7xl mx-auto relative z-10 flex flex-col justify-between flex-grow">
        <AnimatedSection animation="fadeUp" className="mb-4 sm:mb-6 text-center shrink-0">
          <span className="inline-block px-3 py-1 rounded-full bg-mostar-cyan/10 text-mostar-cyan font-mono text-[11px] tracking-[2.5px] uppercase mb-2">
            The Horizon
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold mb-2 bg-cyan-green-gradient text-gradient">
            Sovereignty Architecture
          </h2>
          <p className="max-w-2xl mx-auto text-white/60 text-xs sm:text-sm">
            Technology FROM African intelligence, not FOR Africa. Identity precedes function.
          </p>
        </AnimatedSection>

        {/* 3x2 Grid: 3 columns x 2 rows = 6 items */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4 xl:gap-5 w-full flex-grow items-stretch" staggerDelay={0.08}>
          {sovereigntyPrinciples.map((item, index) => (
            <StaggerItem key={index} animation="slideUp" className="h-full flex">
              <div className="glassmorphism p-4 sm:p-5 rounded-xl border border-white/10 hover:border-mostar-cyan/40 transition-all duration-300 hover:translate-y-[-2px] hover:shadow-lg hover:shadow-black/50 flex flex-col justify-between w-full h-full">
                <div>
                  <div className="flex items-center gap-2.5 mb-2.5">
                    <span className="text-xl">{item.emoji}</span>
                    <h3 className="text-base font-display font-bold text-white">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-white/60 text-xs sm:text-[13px] leading-relaxed line-clamp-3">
                    {item.description}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
};

export default VisionSection;
