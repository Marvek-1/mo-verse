import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BrainCircuit, Satellite, ShieldCheck, Database, Users,
  ArrowRight, Activity, Globe,
} from 'lucide-react';
import { AnimatedSection, StaggerContainer, StaggerItem } from './AnimatedSection';

export const GridArchitectureSection: React.FC = () => {
  const [activePillar, setActivePillar] = useState<number>(0);

  const pillars = [
    {
      id: 1,
      title: 'Reasoning Core',
      badge: 'Neural & Symbolic Reasoning',
      subtitle: 'Symbolic + neural reasoning engine',
      description: 'Combines neural and symbolic reasoning with knowledge-graph memory and source-linked rationale trees for explainable proposals.',
      icon: BrainCircuit,
      tags: ['Knowledge-Graph Memory', 'Symbolic Reasoning', 'Explainable Inference', 'Multi-Model Synthesis'],
      footerNote: 'Explainable proposals · Source-linked'
    },
    {
      id: 2,
      title: 'Geospatial Intelligence',
      badge: 'Multi-Source Signal Fusion',
      subtitle: 'Multi-source data streams',
      description: 'Environmental sensors and public health feeds designed for use across Africa with source attribution and human review.',
      icon: Satellite,
      tags: ['Signal Telemetry', 'Designed for Africa', 'Signal Intelligence', 'Ground-Truth Review'],
      footerNote: 'Source-attributed · Human review'
    },
    {
      id: 3,
      title: 'Truth Engine 3.0',
      badge: 'Governed Verification Logic',
      subtitle: 'Ethical enforcement & transparent adjudication',
      description: 'Verification layer that checks claims against written constitutional covenants. Every decision and revision is recorded with human sign-off.',
      icon: ShieldCheck,
      tags: ['Decision Recording', 'Ethical Adjudication', 'Transparent Verdicts', 'Revision History'],
      footerNote: 'Every decision recorded · Human sign-off'
    },
    {
      id: 4,
      title: 'Knowledge & Record Substrate',
      badge: 'Knowledge-Graph Memory + Relational Store',
      subtitle: 'Entity mapping & coherence architecture',
      description: 'Maps entity relationships, provenance links, and governance records across a sovereign graph and relational memory substrate.',
      icon: Database,
      tags: ['Knowledge-Graph Memory', 'Relational Records', 'Provenance Links', 'Human Sign-Off'],
      footerNote: 'Append-only record · Provenance mapped'
    },
    {
      id: 5,
      title: 'The MoStar Agents',
      badge: 'Cooperative Multi-Agent System',
      subtitle: 'Specialized functional roles working together',
      description: 'Mo, Code Conduit, Chronicles, FlameBorn Writer, Woo-Tak, Sentinel, Atlas-M, Sovereign Healer, Oracle, The Operator, and Nyame bound by the Ubuntu covenant.',
      icon: Users,
      tags: ['Canonical Agents', 'Ubuntu Protocol', 'Human Authority Gavel', 'Role Specialization'],
      footerNote: 'Sovereign Agents · Human authority'
    },
  ];

  return (
    <section id="grid-architecture" className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-[#0b1320]/40 border-b border-[#35577D]/30 scroll-mt-20">

      <div className="w-full max-w-7xl mx-auto relative z-10 flex flex-col justify-between flex-grow">
        
        {/* Section Header */}
        <AnimatedSection animation="fadeUp" className="text-center mb-10 shrink-0">
          {/* Triad Badges: Grand Luxury Pill Style */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-4">
            <span className="px-3.5 py-1 rounded-full bg-[#141E30]/90 border border-[#35577D]/45 text-[#E2E8F0] font-mono text-[11px] uppercase tracking-[2px] shadow-[0_2px_12px_rgba(15,32,39,0.6)]">
              African Rooted · Local Wisdom, Global Impact
            </span>
            <span className="px-3.5 py-1 rounded-full bg-[#141E30]/90 border border-[#35577D]/45 text-[#93C5FD] font-mono text-[11px] uppercase tracking-[2px] shadow-[0_2px_12px_rgba(15,32,39,0.6)]">
              Ethical By Design · Transparent & Trustworthy
            </span>
            <span className="px-3.5 py-1 rounded-full bg-[#141E30]/90 border border-[#35577D]/45 text-[#CBD5E1] font-mono text-[11px] uppercase tracking-[2px] shadow-[0_2px_12px_rgba(15,32,39,0.6)]">
              Built for Humanity · People, Planet, Possible
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mb-3 bg-gradient-to-r from-white via-[#CBD5E1] to-[#93C5FD] text-gradient tracking-tight">
            The MoStar Grid Architecture
          </h2>
          
          <p className="max-w-3xl mx-auto text-[#CBD5E1]/80 text-xs sm:text-sm md:text-base leading-relaxed font-light">
            At the intersection of African ancestral wisdom, advanced neural reasoning, and planetary telemetry —
            MoStar builds intelligence that validates, reasons, and restores without ethical compromise.
          </p>
        </AnimatedSection>

        {/* 5-Pillar Modular Grid */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 mb-8 w-full items-stretch" staggerDelay={0.06}>
          {pillars.map((pillar, index) => {
            const IconComp = pillar.icon;
            const isHovered = activePillar === index;

            return (
              <StaggerItem key={pillar.id} animation="slideUp" className="h-full flex">
                <div
                  onMouseEnter={() => setActivePillar(index)}
                  className={`w-full rounded-2xl p-5 transition-all duration-300 flex flex-col justify-between border group relative overflow-hidden ${
                    isHovered
                      ? 'border-[#35577D] shadow-[0_16px_45px_rgba(20,30,48,0.9),0_0_20px_rgba(53,87,125,0.3)] -translate-y-1'
                      : 'border-[#35577D]/30 hover:border-[#2C5364]/70 shadow-[0_10px_30px_rgba(15,32,39,0.7)]'
                  }`}
                  style={{
                    background: isHovered
                      ? 'linear-gradient(150deg, rgba(20, 30, 48, 0.95) 0%, rgba(32, 58, 67, 0.9) 50%, rgba(15, 32, 39, 0.98) 100%)'
                      : 'linear-gradient(150deg, rgba(20, 30, 48, 0.85) 0%, rgba(24, 38, 56, 0.8) 50%, rgba(15, 32, 39, 0.92) 100%)',
                    backdropFilter: 'blur(16px)',
                  }}
                >
                  {/* Subtle top indicator bar */}
                  <div
                    className="absolute top-0 left-0 right-0 h-1 transition-opacity duration-300 bg-gradient-to-r from-[#141E30] via-[#35577D] to-[#2C5364]"
                    style={{
                      opacity: isHovered ? 1 : 0.4,
                    }}
                  />

                  <div>
                    {/* Icon & Badge */}
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110 bg-gradient-to-br from-[#35577D]/30 to-[#2C5364]/25 border border-[#35577D]/45 text-[#93C5FD] shadow-[inset_0_1px_1px_rgba(255,255,255,0.15)]">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-mono text-[#94A3B8]/60 uppercase tracking-widest font-semibold">
                        0{pillar.id}
                      </span>
                    </div>

                    <h3 className="font-display text-lg font-bold text-white mb-1 group-hover:text-[#93C5FD] transition-colors">
                      {pillar.title}
                    </h3>
                    
                    <div className="text-[11px] font-mono mb-2 font-medium text-[#93C5FD]">
                      {pillar.badge}
                    </div>

                    <p className="text-[#CBD5E1]/75 text-xs leading-relaxed mb-4 font-light">
                      {pillar.description}
                    </p>
                  </div>

                  <div>
                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-3 pt-3 border-t border-[#35577D]/20">
                      {pillar.tags.map((t, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-[#141E30]/75 text-[#CBD5E1] border border-[#35577D]/30 shadow-sm"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Accountability Note */}
                    <div className="text-[10px] font-mono text-[#93C5FD] flex items-center gap-1.5">
                      <Activity className="w-3 h-3 text-[#35577D]" />
                      <span>{pillar.footerNote}</span>
                    </div>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        {/* Continental Anchor Banner (Stats row removed) */}
        <AnimatedSection animation="fadeUp" className="w-full">
          <div
            className="rounded-2xl border border-[#35577D]/35 p-5 sm:p-6 backdrop-blur-xl shadow-[0_16px_45px_rgba(15,32,39,0.85)] flex flex-col sm:flex-row items-center justify-between gap-4"
            style={{
              background: 'linear-gradient(135deg, rgba(20, 30, 48, 0.9) 0%, rgba(15, 32, 39, 0.95) 100%)'
            }}
          >
            <div>
              <div className="text-xs font-mono text-[#93C5FD] uppercase tracking-widest flex items-center gap-1.5 mb-1 font-semibold">
                <Globe className="w-3.5 h-3.5" /> Africa Connects
              </div>
              <div className="text-xs sm:text-sm text-[#CBD5E1]/80 font-sans italic">
                "Our roots give us depth. Our innovation gives us reach. Together, we build what lasts."
              </div>
            </div>

            <Link
              to="/universe"
              className="button-cyber px-5 py-2 rounded-full font-mono text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 shrink-0"
            >
              <span>Enter Universe</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};
