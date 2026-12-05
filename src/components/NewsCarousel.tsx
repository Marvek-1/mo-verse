import React from 'react';
import { AnimatedSection, StaggerContainer, StaggerItem } from './AnimatedSection';
import BackgroundField from './BackgroundField';

const updates = [
  { date: 'Mar 2026', badge: 'PROTOCOL', badgeColor: 'bg-mostar-cyan/15 text-mostar-cyan', text: 'Governed AI protocol v3.2 deployed — immutable audit logs and source attribution gates' },
  { date: 'Mar 2026', badge: 'LOGISTICS', badgeColor: 'bg-mostar-green/15 text-mostar-green', text: 'QR code shipment verification protocol deployed for transparent supply chain tracking' },
  { date: 'Feb 2026', badge: 'ENGINE', badgeColor: 'bg-mostar-purple/15 text-mostar-purple', text: 'TruthEngine LIVE — multi-model validation gates and consensus verification operational' },
  { date: 'Feb 2026', badge: 'COVENANT', badgeColor: 'bg-mostar-green/15 text-mostar-green', text: 'NOODL license integrated. Akwa Ibom Pilot Covenant hardened for community consent.' },
  { date: 'Jan 2026', badge: 'GRAPH', badgeColor: 'bg-mostar-cyan/15 text-mostar-cyan', text: 'Knowledge store schema mapped with deterministic provenance and negative lookup proofs' },
  { date: 'Dec 2025', badge: 'PIPELINE', badgeColor: 'bg-mostar-light-blue/15 text-mostar-light-blue', text: 'Four-stage logistics pipeline finalized: Dashboard → LPI → DeepCAL → AfroTrack' },
  { date: 'Sep 2025', badge: 'RAD-X', badgeColor: 'bg-mostar-magenta/15 text-mostar-magenta', text: 'RAD-X-FLB architecture integrated — 38 endpoints with SANKOFA audit protocol' },
];

export const NewsCarousel = () => {
  return (
    <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-[#141E30]/95 border-b border-[#35577D]/30">
      {/* Animated Nodes Background Field */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <BackgroundField
          opacity={0.12}
          fadeMask={false}
          color="#38bdf8"
          nodes={24}
          className="h-full w-full"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#141E30]/60 via-[#1e3352]/15 to-[#141E30]/80" />
        <div className="absolute inset-0 bg-cyber-grid bg-[length:24px_24px] opacity-10" />
      </div>

      <div className="w-full max-w-7xl mx-auto relative z-10">
        <AnimatedSection animation="fadeUp" className="text-center mb-14">
          <span className="inline-block px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#141E30] to-[#35577D] border border-[#35577D]/60 text-[#CBD5E1] font-mono text-xs tracking-[3px] uppercase mb-4 shadow-sm">
            Timeline
          </span>
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-5 text-gradient">
            Latest Breakthroughs
          </h2>
        </AnimatedSection>

        <StaggerContainer className="flex flex-col gap-3 max-w-4xl mx-auto" staggerDelay={0.08}>
          {updates.map((item, index) => (
            <StaggerItem key={index} animation="fadeLeft">
              <div className="flex items-center gap-4 glassmorphism rounded-xl border border-white/6 px-6 py-4 hover:border-white/15 transition-all duration-500 hover:translate-x-2 group">
                <span className="font-mono text-[11px] text-white/30 whitespace-nowrap min-w-[72px]">{item.date}</span>
                <span className={`text-[9px] font-mono font-bold tracking-wider px-2.5 py-1 rounded-full whitespace-nowrap ${item.badgeColor} border border-current/20`}>
                  {item.badge}
                </span>
                <span className="text-[13px] text-white/55 group-hover:text-white/80 transition-colors flex-1">{item.text}</span>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
};
