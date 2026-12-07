// src/components/AgentsSection.tsx
//
// The Guardians of the MoStar Grid.
// Roster dynamically loaded from the canonical registry.
// Each card is a single accessible link with clear roles, capabilities, and limits.

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Scale, Cpu, Search, GitBranch, BookOpen, Activity, Globe, Heart, Shield, HeartPulse, ShieldAlert, ArrowRight, Sparkles } from 'lucide-react';
import { GUARDIANS_REGISTRY, GuardianEntity } from '../data/guardiansRegistry';
import { AnimatedSection, StaggerContainer, StaggerItem } from './AnimatedSection';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Scale,
  Cpu,
  Search,
  GitBranch,
  BookOpen,
  Activity,
  Globe,
  Heart,
  Shield,
  HeartPulse,
  ShieldAlert,
};

const AgentsSection: React.FC = () => {
  const [filterMode, setFilterMode] = useState<'all' | 'reasoning' | 'governance' | 'restoration'>('all');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredGuardians = GUARDIANS_REGISTRY.filter((g) => {
    if (filterMode === 'reasoning') return ['mo', 'code-conduit', 'atlas-m', 'oracle'].includes(g.slug);
    if (filterMode === 'governance') return ['woo-tak', 'mo', 'sentinel', 'nyame'].includes(g.slug);
    if (filterMode === 'restoration') return ['chronicles', 'flameborn-writer', 'sovereign-healer', 'operator'].includes(g.slug);
    return true;
  });

  return (
    <section id="guardians" className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-[#0b1320]/40 scroll-mt-20 border-b border-[#35577D]/30">

      <div className="w-full max-w-7xl mx-auto relative z-10 flex flex-col justify-between flex-grow">
        <AnimatedSection animation="fadeUp" className="mb-6 sm:mb-8 text-center shrink-0">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#141E30] to-[#35577D] border border-[#35577D]/60 text-[#CBD5E1] font-mono text-[11px] uppercase tracking-wider mb-2 shadow-sm">
            <span>Canonical Guardians Registry</span>
            <span className="text-white/30">·</span>
            <span className="text-yellow-400">Sovereign AI Guardians</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold text-white mb-2 tracking-tight">
            The Guardians of the MoStar Grid
          </h2>

          <p className="max-w-2xl mx-auto text-yellow-100/75 text-xs sm:text-sm leading-relaxed font-sans mb-5">
            Specialized entities bound by covenant: models propose, people decide.
          </p>

          {/* Quick Category Filters */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {[
              { id: 'all', label: 'All Agents' },
              { id: 'governance', label: 'Covenant & Governance' },
              { id: 'reasoning', label: 'Cognition & Reasoning' },
              { id: 'restoration', label: 'Restoration & Health' },
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => setFilterMode(f.id as 'all' | 'reasoning' | 'governance' | 'restoration')}
                className={`px-3 py-1 rounded-lg text-xs font-mono transition-all ${
                  filterMode === f.id
                    ? 'bg-yellow-400 text-black font-bold shadow-[0_0_15px_rgba(250,204,21,0.4)]'
                    : 'bg-white/5 text-white/60 hover:text-white hover:bg-white/10'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </AnimatedSection>

        {/* Agent Grid: 3 columns (Names and Roles only) */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 xl:gap-5 w-full flex-grow items-stretch mb-6" staggerDelay={0.06}>
          {filteredGuardians.map((guardian: GuardianEntity) => {
            const IconComponent = iconMap[guardian.iconName] || Activity;

            return (
              <StaggerItem key={guardian.slug} animation="scaleUp" className="h-full flex">
                <Link
                  to={`/agent/${guardian.slug}`}
                  data-cursor="agent"
                  data-cursor-label={`GUARDIAN // ${guardian.name}`}
                  className="group flex items-center justify-between gap-3 w-full h-full bg-gradient-to-b from-[#141E30]/95 via-[#18283e]/90 to-[#141E30]/95 border border-[#35577D]/45 rounded-2xl p-4 sm:p-5 transition-all duration-300 hover:border-[#35577D]/90 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#141E30]/80 focus:outline-none focus:ring-2 focus:ring-[#35577D]"
                >
                  {/* Avatar, Name & Role only */}
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <div className="w-12 h-12 rounded-xl overflow-hidden bg-black/60 border border-white/10 flex-shrink-0 flex items-center justify-center group-hover:border-yellow-400/60 transition-colors">
                      {guardian.image && !failedImages[guardian.slug] ? (
                        <img
                          src={guardian.image}
                          alt=""
                          aria-hidden="true"
                          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                          onError={() => {
                            setFailedImages((prev) => ({ ...prev, [guardian.slug]: true }));
                          }}
                        />
                      ) : (
                        <IconComponent className="w-5 h-5 text-yellow-400 group-hover:text-yellow-300" />
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3 className="font-display font-bold text-base sm:text-lg text-white group-hover:text-yellow-300 transition-colors leading-snug break-words">
                        {guardian.name}
                      </h3>
                      <p className="text-xs text-amber-300 font-mono font-medium mt-0.5 leading-snug break-words">
                        {guardian.role}
                      </p>
                    </div>
                  </div>

                  <ArrowRight className="w-4 h-4 text-white/40 group-hover:text-yellow-400 group-hover:translate-x-0.5 transition-all shrink-0" />
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        {/* Section Footer Banner */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-xl bg-black/40 border border-white/10 backdrop-blur-md">
          <div className="flex items-center gap-2 text-xs font-mono text-white/70 text-center sm:text-left">
            <Sparkles className="w-4 h-4 text-yellow-400 shrink-0" />
            <span>Autonomous cooperative intelligence governed under the MoStar Constitution (RC 9753604).</span>
          </div>
          <Link
            to="/guardians"
            className="px-4 py-2 rounded-lg bg-yellow-400/10 hover:bg-yellow-400/20 border border-yellow-400/30 text-yellow-300 hover:text-yellow-200 text-xs font-mono tracking-wider transition-all inline-flex items-center gap-2 shrink-0"
          >
            <span>Open Full Roster</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default AgentsSection;
