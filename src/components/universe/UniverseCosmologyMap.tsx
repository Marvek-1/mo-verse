import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sun, ShieldCheck, BrainCircuit, Sparkles, Eye, Scale, BookOpenCheck,
  HeartPulse, Users, Hammer, Globe, ArrowRight, X, ExternalLink, Activity, Info
} from 'lucide-react';
import { UNIVERSE_REALMS, getUniverseSystemLabel } from '@/data/universe';
import { Link } from 'react-router-dom';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Sun,
  ShieldCheck,
  BrainCircuit,
  Sparkles,
  Eye,
  Scale,
  BookOpenCheck,
  HeartPulse,
  Users,
  Hammer,
  Globe,
};

export const UniverseCosmologyMap: React.FC = () => {
  const [activeRealmId, setActiveRealmId] = useState<string>('the-core');
  const [selectedPathway, setSelectedPathway] = useState<string | null>(null);

  const activeRealm = UNIVERSE_REALMS.find((r) => r.id === activeRealmId) || UNIVERSE_REALMS[2];

  return (
    <div className="w-full flex flex-col items-center">
      {/* Cosmology Top Banner */}
      <div className="w-full max-w-6xl mb-6 flex flex-col md:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-black/60 border border-yellow-400/30 backdrop-blur-xl shadow-[0_0_40px_rgba(250,204,21,0.15)]">
        <div className="flex items-center gap-3 text-center md:text-left">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-yellow-500/20 to-amber-400/30 border border-yellow-400/60 flex items-center justify-center text-yellow-300 shadow-[0_0_15px_rgba(250,204,21,0.4)] shrink-0">
            <Sun className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="text-xs font-mono tracking-[3px] uppercase text-yellow-400">
              Cosmological Architecture Map
            </div>
            <div className="text-sm sm:text-base font-display font-bold text-white tracking-wide">
              "A Living Intelligence in Service of a More Just World"
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          <span className="px-3 py-1 rounded-full text-[11px] font-mono bg-amber-400/10 border border-amber-400/30 text-amber-300">
            Many Realms · One Purpose
          </span>
          <span className="px-3 py-1 rounded-full text-[11px] font-mono bg-cyan-400/10 border border-cyan-400/30 text-cyan-300">
            Humanity Flourishes
          </span>
        </div>
      </div>

      {/* Main Interactive Map & Inspector Layout */}
      <div className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Constellation & Map Stage (7 cols) */}
        <div className="lg:col-span-8 rounded-3xl bg-[#070b14]/90 border border-yellow-400/25 p-4 sm:p-6 backdrop-blur-xl relative overflow-hidden shadow-2xl min-h-[520px] flex flex-col justify-between">
          {/* Ambient background glows */}
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-yellow-400/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-10 left-10 w-72 h-72 bg-cyan-400/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute top-10 right-10 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

          {/* Map Header Controls */}
          <div className="flex items-center justify-between z-10 mb-2">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest">
                Pilot Constellation Grid
              </span>
            </div>
            <span className="text-[11px] font-mono text-white/40">
              Click any Realm node to inspect governance bounds
            </span>
          </div>

          {/* SVG Map Canvas */}
          <div className="relative w-full h-[520px] sm:h-[580px] my-auto">
            {/* SVG Connecting Pathways */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
              <defs>
                <linearGradient id="gold-glow" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.2" />
                </linearGradient>
                <linearGradient id="cyan-glow" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#0284c7" stopOpacity="0.2" />
                </linearGradient>
                <linearGradient id="purple-glow" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#c084fc" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#7e22ce" stopOpacity="0.2" />
                </linearGradient>
              </defs>

              {/* Connecting vectors from The Source to The Core */}
              <line x1="50%" y1="10%" x2="50%" y2="38%" stroke="#fbbf24" strokeWidth="2" strokeDasharray="4 4" className="animate-pulse" opacity="0.6" />
              
              {/* Sovereign Pass vectors */}
              <line x1="50%" y1="96%" x2="26%" y2="32%" stroke="#22d3ee" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.5" />
              <line x1="26%" y1="32%" x2="50%" y2="38%" stroke="#22d3ee" strokeWidth="2" opacity="0.7" />

              {/* Core radiating to outer realms */}
              <line x1="50%" y1="38%" x2="18%" y2="62%" stroke="#34d399" strokeWidth="1.5" opacity="0.6" />
              <line x1="50%" y1="38%" x2="38%" y2="64%" stroke="#818cf8" strokeWidth="1.5" opacity="0.6" />
              <line x1="50%" y1="38%" x2="62%" y2="64%" stroke="#a855f7" strokeWidth="1.5" opacity="0.6" />
              <line x1="50%" y1="38%" x2="82%" y2="62%" stroke="#60a5fa" strokeWidth="1.5" opacity="0.6" />

              {/* Intermediate horizontal lattice */}
              <line x1="18%" y1="62%" x2="38%" y2="64%" stroke="#ffffff" strokeWidth="1" strokeDasharray="2 4" opacity="0.2" />
              <line x1="38%" y1="64%" x2="62%" y2="64%" stroke="#ffffff" strokeWidth="1" strokeDasharray="2 4" opacity="0.2" />
              <line x1="62%" y1="64%" x2="82%" y2="62%" stroke="#ffffff" strokeWidth="1" strokeDasharray="2 4" opacity="0.2" />

              {/* Downward manifestation to Real World */}
              <line x1="28%" y1="84%" x2="50%" y2="96%" stroke="#fb7185" strokeWidth="1.5" opacity="0.5" />
              <line x1="50%" y1="86%" x2="50%" y2="96%" stroke="#2dd4bf" strokeWidth="2" opacity="0.7" />
              <line x1="72%" y1="84%" x2="50%" y2="96%" stroke="#fb923c" strokeWidth="1.5" opacity="0.5" />
            </svg>

            {/* Interactive Realm Nodes */}
            {UNIVERSE_REALMS.map((realm) => {
              const IconComp = iconMap[realm.iconName] || Globe;
              const isSelected = realm.id === activeRealmId;

              // Node sizes based on category prominence
              const isCore = realm.id === 'the-core';
              const isSource = realm.id === 'the-source';
              const isRealWorld = realm.id === 'real-world';

              return (
                <div
                  key={realm.id}
                  onClick={() => setActiveRealmId(realm.id)}
                  style={{
                    left: `${realm.position.x}%`,
                    top: `${realm.position.y}%`,
                    transform: 'translate(-50%, -50%)',
                  }}
                  className={`absolute z-20 cursor-pointer flex flex-col items-center group transition-all duration-300`}
                >
                  {/* Outer pulse aura */}
                  <div
                    className={`rounded-full transition-all duration-300 ${
                      isSelected
                        ? 'ring-4 ring-yellow-400 scale-110 shadow-[0_0_35px_rgba(250,204,21,0.8)]'
                        : 'group-hover:scale-105 shadow-md'
                    } ${
                      isCore
                        ? 'w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-yellow-400 via-amber-500 to-yellow-600 text-black'
                        : isSource
                        ? 'w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-amber-300 to-yellow-500 text-black'
                        : isRealWorld
                        ? 'w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-emerald-500 to-teal-700 text-white'
                        : 'w-11 h-11 sm:w-13 sm:h-13 bg-black/80 border-2 text-white'
                    } flex items-center justify-center`}
                    style={{
                      borderColor: !isCore && !isSource && !isRealWorld ? realm.accentHex : undefined,
                    }}
                  >
                    <IconComp
                      className={`${
                        isCore ? 'w-8 h-8 sm:w-10 sm:h-10' : 'w-5 h-5 sm:w-6 sm:h-6'
                      } ${isSelected ? 'animate-bounce' : ''}`}
                    />
                  </div>

                  {/* Label badge */}
                  <div
                    className={`mt-1.5 px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-mono whitespace-nowrap transition-all duration-300 ${
                      isSelected
                        ? 'bg-yellow-400 text-black font-bold shadow-md'
                        : 'bg-black/80 text-white/80 border border-white/10 group-hover:border-yellow-400/50 group-hover:text-yellow-200'
                    }`}
                  >
                    {realm.name}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Pathway Highlights Strip */}
          <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 z-10 text-[11px] font-mono text-white/50">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1 text-yellow-300">
                <span className="w-2 h-2 rounded-full bg-yellow-400" /> Truth Flows
              </span>
              <span className="flex items-center gap-1 text-cyan-300">
                <span className="w-2 h-2 rounded-full bg-cyan-400" /> Ingestion Pathways
              </span>
              <span className="flex items-center gap-1 text-emerald-300">
                <span className="w-2 h-2 rounded-full bg-emerald-400" /> Peoples Rise
              </span>
            </div>
            <span className="text-white/40 italic">
              "Revision, Not Deletion"
            </span>
          </div>
        </div>

        {/* Realm Deep-Dive Inspector (5 cols) */}
        <div className="lg:col-span-4 rounded-3xl bg-[#070b14]/95 border border-yellow-400/30 p-6 backdrop-blur-xl shadow-2xl flex flex-col justify-between">
          <div>
            {/* Category tag */}
            <div className="flex items-center justify-between gap-2 mb-4">
              <span
                className="px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider font-semibold border"
                style={{
                  backgroundColor: `${activeRealm.accentHex}15`,
                  borderColor: `${activeRealm.accentHex}50`,
                  color: activeRealm.accentHex,
                }}
              >
                {activeRealm.category}
              </span>
              <span className="text-xs font-mono text-white/40">
                Realm ID: #{activeRealm.id}
              </span>
            </div>

            {/* Realm Title */}
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-white mb-1">
              {activeRealm.name}
            </h3>
            <div className="text-xs font-mono text-yellow-300/90 mb-4 tracking-wide">
              {activeRealm.subtitle}
            </div>

            {/* Philosophical Axiom Pill */}
            <div className="p-3.5 rounded-2xl bg-yellow-400/10 border border-yellow-400/30 mb-5">
              <div className="text-[10px] font-mono uppercase tracking-widest text-yellow-400 font-bold mb-1 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> Philosophical Axiom
              </div>
              <p className="text-xs sm:text-sm font-sans italic text-yellow-100/95 leading-relaxed">
                "{activeRealm.philosophicalAxiom}"
              </p>
            </div>

            {/* Overview Description */}
            <div className="mb-5">
              <div className="text-[11px] font-mono text-white/40 uppercase tracking-wider mb-1.5">
                Cosmic Purpose & Role
              </div>
              <p className="text-sm text-white/80 leading-relaxed font-sans">
                {activeRealm.description}
              </p>
            </div>

            {/* Technical Substrate */}
            <div className="mb-5 p-3 rounded-xl bg-white/5 border border-white/10">
              <div className="text-[11px] font-mono text-cyan-300 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5" /> Technical Implementation
              </div>
              <p className="text-xs text-white/70 font-mono leading-relaxed">
                {activeRealm.technicalFunction}
              </p>
            </div>

            {/* Connected MoStar Agents */}
            <div className="mb-4">
              <div className="text-[11px] font-mono text-white/40 uppercase tracking-wider mb-2">
                Guarding Agents
              </div>
              <div className="flex flex-wrap gap-1.5">
                {activeRealm.connectedAgents.map((agent, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-1 rounded-lg bg-yellow-400/10 border border-yellow-400/30 text-yellow-300 text-xs font-mono"
                  >
                    {agent}
                  </span>
                ))}
              </div>
            </div>

            {/* Associated Systems */}
            <div>
              <div className="text-[11px] font-mono text-slate-300 uppercase tracking-wider mb-2">
                Connected Systems & Substrates
              </div>
              <div className="flex flex-wrap gap-1.5">
                {activeRealm.associatedSystems.map((sysId) => (
                  <span
                    key={sysId}
                    className="px-2.5 py-1 rounded-lg bg-[#0d1626] border border-white/15 text-slate-200 text-xs font-mono"
                  >
                    {getUniverseSystemLabel(sysId)}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Call to action */}
          <div className="mt-8 pt-5 border-t border-white/10 flex items-center justify-between">
            <Link
              to="/docs/principles/answer-from-what-we-hold"
              className="text-xs font-mono text-yellow-400 hover:text-yellow-300 hover:underline inline-flex items-center gap-1.5"
            >
              Read Governance Papers <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              to="/guardians"
              className="text-xs font-mono text-cyan-400 hover:text-cyan-300 hover:underline inline-flex items-center gap-1.5"
            >
              Meet Guardians <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
