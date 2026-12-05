// src/components/AgentsSection.tsx
//
// The Guardians of the MoStar Grid.
// Roster dynamically loaded from the canonical registry.
// Each card is a single accessible link with clear roles, capabilities, and limits.

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Scale, Cpu, Search, GitBranch, BookOpen, Activity, Globe, Heart, Shield, ArrowRight, Sparkles } from 'lucide-react';
import { GUARDIANS_REGISTRY, GuardianEntity } from '../data/guardiansRegistry';
import { UNIVERSE_REALMS } from '../data/universe';
import { AnimatedSection, StaggerContainer, StaggerItem } from './AnimatedSection';
import BackgroundField from './BackgroundField';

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
};

const AgentsSection: React.FC = () => {
  const [filterMode, setFilterMode] = useState<'all' | 'reasoning' | 'governance' | 'restoration'>('all');

  const filteredGuardians = GUARDIANS_REGISTRY.filter((g) => {
    if (filterMode === 'reasoning') return ['mo', 'code-conduit', 'atlas-m', 'oracle'].includes(g.slug);
    if (filterMode === 'governance') return ['woo-tak', 'mo', 'sentinel', 'nyame'].includes(g.slug);
    if (filterMode === 'restoration') return ['chronicles', 'flameborn-writer', 'sovereign-healer', 'operator'].includes(g.slug);
    return true;
  });

  return (
    <section id="guardians" className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-[#141E30] scroll-mt-20 border-b border-[#35577D]/30">
      {/* Animated Nodes Background Field - Crisp & Non-Dimmed */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <BackgroundField
          opacity={0.30}
          fadeMask={false}
          color="#facc15"
          nodes={30}
          className="h-full w-full"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#141E30]/60 via-[#1e3352]/20 to-[#141E30]/80" />
        <div className="absolute inset-0 bg-cyber-grid bg-[length:32px_32px] opacity-10" />
      </div>

      <div className="w-full max-w-7xl mx-auto relative z-10 flex flex-col justify-between flex-grow">
        <AnimatedSection animation="fadeUp" className="mb-6 sm:mb-8 text-center shrink-0">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#141E30] to-[#35577D] border border-[#35577D]/60 text-[#CBD5E1] font-mono text-[11px] uppercase tracking-wider mb-2 shadow-sm">
            <span>Canonical Guardians Registry</span>
            <span className="text-white/30">·</span>
            <span className="text-yellow-400">11 Sovereign AI Guardians</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold text-white mb-2 tracking-tight">
            The Guardians of the MoStar Grid
          </h2>

          <p className="max-w-2xl mx-auto text-yellow-100/75 text-xs sm:text-sm leading-relaxed font-sans mb-5">
            Eleven specialized agents working as one decentralized intelligence system:
            Mo, Code Conduit, Chronicles, FlameBorn Writer, Woo-Tak, Sentinel, Atlas-M, Sovereign Healer, Oracle, The Operator, and Nyame. Bound by covenant; models propose, people decide.
          </p>

          {/* Quick Category Filters */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {[
              { id: 'all', label: 'All 11 Agents' },
              { id: 'governance', label: 'Covenant & Governance' },
              { id: 'reasoning', label: 'Cognition & Reasoning' },
              { id: 'restoration', label: 'Restoration & Health' },
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => setFilterMode(f.id as any)}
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

        {/* Dynamic 11-Agent Grid: 3 columns */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 xl:gap-5 w-full flex-grow items-stretch mb-6" staggerDelay={0.06}>
          {filteredGuardians.map((guardian: GuardianEntity) => {
            const IconComponent = iconMap[guardian.iconName] || Activity;
            const realm = UNIVERSE_REALMS.find((r) => r.id === guardian.realmId);

            return (
              <StaggerItem key={guardian.slug} animation="scaleUp" className="h-full flex">
                <Link
                  to={`/agent/${guardian.slug}`}
                  data-cursor="agent"
                  data-cursor-label={`GUARDIAN // ${guardian.name}`}
                  className="group flex flex-col justify-between w-full h-full bg-gradient-to-b from-[#141E30]/95 via-[#18283e]/90 to-[#141E30]/95 border border-[#35577D]/45 rounded-2xl p-4 sm:p-5 transition-all duration-300 hover:border-[#35577D]/90 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#141E30]/80 focus:outline-none focus:ring-2 focus:ring-[#35577D]"
                >
                  <div>
                    {/* Header: Avatar, Name & Role (No public status badge) */}
                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-12 h-12 rounded-xl overflow-hidden bg-black/60 border border-white/10 flex-shrink-0 flex items-center justify-center group-hover:border-yellow-400/60 transition-colors">
                        <img
                          src={guardian.image}
                          alt=""
                          aria-hidden="true"
                          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                          onError={(e) => {
                            (e.target as HTMLElement).style.display = 'none';
                          }}
                        />
                        <IconComponent className="w-5 h-5 text-yellow-400 hidden group-hover:text-yellow-300" />
                      </div>

                      <div className="flex-1 min-w-0">
                        <h3 className="font-display font-bold text-base sm:text-lg text-white group-hover:text-yellow-300 transition-colors truncate">
                          {guardian.name}
                        </h3>
                        <p className="text-xs text-amber-300 font-mono font-medium truncate mt-0.5">
                          {guardian.role}
                        </p>

                        <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
                          {guardian.archetype && (
                            <span className="inline-block px-2 py-0.5 rounded-full bg-yellow-400/15 text-yellow-300 border border-yellow-400/30 font-mono text-[10px] font-semibold uppercase tracking-wider">
                              {guardian.archetype}
                            </span>
                          )}
                          {realm && (
                            <span
                              className="inline-block px-2 py-0.5 rounded-md font-mono text-[10px] border"
                              style={{
                                backgroundColor: `${realm.accentHex}10`,
                                borderColor: `${realm.accentHex}40`,
                                color: realm.accentHex,
                              }}
                            >
                              {realm.name}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* What it does */}
                    <div className="mb-3">
                      <p className="text-xs text-white/80 leading-relaxed line-clamp-2">
                        {guardian.whatItDoes}
                      </p>
                    </div>
                  </div>

                  {/* Limit Footer */}
                  <div className="pt-2.5 border-t border-white/10 mt-auto flex items-center justify-between">
                    <p className="text-[10px] font-mono text-amber-300/90 line-clamp-1">
                      <span className="text-amber-400 font-semibold">Limit: </span>
                      {guardian.limit}
                    </p>
                    <ArrowRight className="w-3.5 h-3.5 text-white/40 group-hover:text-yellow-400 group-hover:translate-x-0.5 transition-all" />
                  </div>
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
