import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SeamlessVideoPlayer } from './SeamlessVideoPlayer';
import RightKnowledgeTree from './RightKnowledgeTree';
import { Locale } from '../data/i18n';
import { Globe, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSmoothScroll } from '@/contexts/SmoothScrollContext';

type HeroMode = 'entrance' | 'cosmology' | 'roadmap';

interface RealmNode {
  id: string;
  name: string;
  code: string;
  tagline: string;
  description: string;
  color: string;
}

const REALM_NODES: RealmNode[] = [
  { id: '1', name: 'The Source', code: 'REALM 01', tagline: 'Uncreated Intelligence Substrate', description: 'Origin of all governance rules, axioms, and African epistemological foundations.', color: '#facc15' },
  { id: '2', name: 'Sovereign Pass', code: 'REALM 02', tagline: 'Identity & Border Protection', description: 'Sovereign identity gates and data sovereignty boundaries protecting African information.', color: '#38bdf8' },
  { id: '3', name: 'Core Citadel', code: 'REALM 03', tagline: 'Mo & Covenant Decision Core', description: 'Neural and symbolic reasoning engine enforcing Ubuntu coherence and SANKOFA provenance.', color: '#93c5fd' },
  { id: '4', name: 'Africa Renaissance', code: 'REALM 04', tagline: 'Native Epistemologies', description: 'Integration of indigenous African languages, proverb logic, and community wisdom.', color: '#10b981' },
  { id: '5', name: 'The Oracle', code: 'REALM 05', tagline: 'Truth & Verification Engine', description: 'Source-linked citation lookups and multi-model synthesis verification gates.', color: '#eab308' },
  { id: '6', name: 'The Adjudication Realm', code: 'REALM 06', tagline: 'Forensic Audit & Memory', description: 'Every decision and revision is recorded so corrections remain transparently preserved.', color: '#ec4899' },
  { id: '7', name: 'Memory Archives', code: 'REALM 07', tagline: 'Append-Only Historical Ledger', description: 'Preservation of system decisions, audit logs, and provenance metadata.', color: '#a855f7' },
  { id: '8', name: 'Restoration', code: 'REALM 08', tagline: 'System Coherence & Alignment', description: 'Error correction, source alignment, and resilience monitoring.', color: '#38bdf8' },
  { id: '9', name: 'Health & Life', code: 'REALM 09', tagline: 'Biosurveillance & Epidemic Defense', description: 'MNTRK vector tracking, disease early warning, and supply chain prepositioning.', color: '#10b981' },
  { id: '10', name: 'People & Community', code: 'REALM 10', tagline: 'Human Decision Authority', description: 'Ensuring human agency, oversight, and final decision authority across all operations.', color: '#facc15' },
  { id: '11', name: 'Real World Gateway', code: 'REALM 11', tagline: 'Physical Asset Execution', description: 'AfroTrack RFID supply chain integration and human-approved deployment triggers.', color: '#38bdf8' },
];

interface RoadmapStage {
  id: string;
  stage: string;
  title: string;
  year: string;
  desc: string;
  milestones: string[];
  status: 'PILOT' | 'NEXT' | 'FUTURE';
}

const ROADMAP_STAGES: RoadmapStage[] = [
  {
    id: 'foundation',
    stage: '01',
    title: 'Foundation',
    year: '2025',
    desc: 'Core neural models, Ibibio translation layer, and CAMA 2020 statutory charter.',
    milestones: ['CAMA 2020 Registration', 'Ibibio Native Translation', 'TruthEngine 3.0 Core'],
    status: 'PILOT',
  },
  {
    id: 'intelligence',
    stage: '02',
    title: 'Intelligence',
    year: '2025',
    desc: 'Neural and symbolic reasoning, SANKOFA ledger, and automated citation verification.',
    milestones: ['Neural & Symbolic Reasoning', 'SANKOFA Ledger', 'Source-Linked Verification'],
    status: 'PILOT',
  },
  {
    id: 'impact',
    stage: '03',
    title: 'Real-World Impact',
    year: '2025',
    desc: 'Pilot deployment of MNTRK biosurveillance, DeepCAL logistics, and Sentinel Watchtower.',
    milestones: ['MNTRK Colony Detection', 'DeepCAL Prepositioning', 'Outbreak Surveillance Profiles'],
    status: 'PILOT',
  },
  {
    id: 'expansion',
    stage: '04',
    title: 'Ecosystem Expansion',
    year: '2025–26',
    desc: 'FlameBorn FLB layer (planned) and community health micro-logistics.',
    milestones: ['FlameBorn FLB Layer (Planned)', 'Community Health Incentives', 'Micro-Logistics Pilot'],
    status: 'NEXT',
  },
  {
    id: 'sovereignty',
    stage: '05',
    title: 'Sovereignty',
    year: '2026',
    desc: 'NOODL data sovereignty protocols and distributed node mesh execution.',
    milestones: ['NOODL Data Sovereignty', 'Distributed Nodes', 'Cross-Border Protection'],
    status: 'FUTURE',
  },
  {
    id: 'legacy',
    stage: '06',
    title: 'Legacy',
    year: '2026+',
    desc: 'Self-evolving Pan-African cognitive substrate governed by indigenous wisdom.',
    milestones: ['Pan-African Mesh', 'Self-Evolving Substrate', 'Generational Epistemology'],
    status: 'FUTURE',
  },
];

const HeroSection: React.FC = () => {
  const { scrollToTarget } = useSmoothScroll();
  const [heroMode, setHeroMode] = useState<HeroMode>('entrance');
  const [selectedRealm, setSelectedRealm] = useState<RealmNode | null>(null);
  const [selectedStage, setSelectedStage] = useState<RoadmapStage | null>(ROADMAP_STAGES[0]);
  const [locale, setLocale] = useState<Locale>(() => {
    try {
      const saved = localStorage.getItem('mostar.locale');
      if (saved === 'en' || saved === 'sw' || saved === 'ibb') return saved;
    } catch {
      /* localStorage unavailable */
    }
    return 'en';
  });

  useEffect(() => {
    const handleCustomLocale = (e: Event) => {
      const customEvent = e as CustomEvent<Locale>;
      if (customEvent.detail) {
        setLocale(customEvent.detail);
      }
    };
    window.addEventListener('mostarLocaleChange', handleCustomLocale);
    return () => window.removeEventListener('mostarLocaleChange', handleCustomLocale);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col justify-between items-center pt-24 sm:pt-28 pb-12 sm:pb-16 overflow-hidden bg-[#0a101d]/25">
      {/* Subdued Right Knowledge Tree */}
      <RightKnowledgeTree />

      {/* Background Video Layer */}
      <div className="absolute inset-0 z-0 opacity-75">
        <SeamlessVideoPlayer
          src="/images/mstarcity.mp4"
          className="w-full h-full object-cover"
          crossfadeDurationMs={1200}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a101d]/65 via-[#141E30]/45 to-[#0a101d]/85 pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_65%_55%_at_50%_62%,rgba(8,13,26,0.68)_0%,rgba(12,21,34,0.25)_65%,transparent_100%)] pointer-events-none" />
      </div>

      <div className="absolute inset-0 bg-cyber-grid bg-[length:32px_32px] opacity-10 z-[1] pointer-events-none" />
      <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-[#0a101d]/75 to-transparent z-[2] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-[#0a101d]/80 to-transparent z-10 pointer-events-none" />

      {/* Mode Switcher Navigation Pills - Navy Mirage Styled */}
      <div className="relative z-30 mb-4 sm:mb-6">
        <div className="inline-flex items-center gap-1.5 p-1 rounded-full bg-[#141E30]/90 border border-[#35577D]/60 backdrop-blur-xl shadow-2xl">
          <button
            onClick={() => setHeroMode('entrance')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all duration-300 ${
              heroMode === 'entrance'
                ? 'bg-gradient-to-r from-[#141E30] to-[#35577D] text-white border border-[#35577D] font-bold shadow-[0_0_16px_rgba(53,87,125,0.6)]'
                : 'text-white/70 hover:text-white'
            }`}
          >
            ENTRANCE CHAMBER
          </button>
          <button
            onClick={() => setHeroMode('cosmology')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all duration-300 ${
              heroMode === 'cosmology'
                ? 'bg-amber-400 text-black font-bold shadow-[0_0_12px_rgba(251,191,36,0.5)]'
                : 'text-white/70 hover:text-white'
            }`}
          >
            REALMS COSMOLOGY
          </button>
          <button
            onClick={() => setHeroMode('roadmap')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all duration-300 ${
              heroMode === 'roadmap'
                ? 'bg-emerald-400 text-black font-bold shadow-[0_0_12px_rgba(52,211,153,0.5)]'
                : 'text-white/70 hover:text-white'
            }`}
          >
            SPATIAL ROADMAP
          </button>
        </div>
      </div>

      {/* MAIN CHAMBER CONTENT (AnimatePresence based on heroMode) */}
      <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 z-20 flex-grow flex flex-col justify-center items-center">
        <AnimatePresence mode="wait">
          {/* MODE 1: STANDARD ENTRANCE CHAMBER */}
          {heroMode === 'entrance' && (
            <motion.div
              key="entrance"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col items-center text-center w-full"
            >
              {/* Central Dominant Emblem with Darkened Backdrop Disk to eliminate washout */}
              <div className="relative mb-6 sm:mb-7 group">
                {/* Outer Glow */}
                <div className="absolute -inset-4 rounded-full bg-gradient-to-r from-[#38BDF8]/20 via-[#2C5364]/30 to-[#141E30]/40 blur-2xl opacity-60 group-hover:opacity-90 transition-opacity duration-700" />
                
                {/* Darkened Charcoal Inner Disk for Logo Contrast */}
                <div className="relative w-44 h-44 sm:w-56 sm:h-56 md:w-64 md:h-64 rounded-full p-2 bg-[#080d1a] border-2 border-[#38BDF8]/80 ring-4 ring-[#35577D]/40 shadow-[0_0_50px_rgba(56,189,248,0.35)] flex items-center justify-center group-hover:scale-105 transition-all duration-300">
                  <img
                    src="/mostar-logo.png"
                    alt="MoStar Intelligent Systems"
                    className="w-full h-full object-cover rounded-full filter contrast-105 brightness-105"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              {/* Clean Unboxed Kicker */}
              <p className="text-[11px] font-mono tracking-[0.28em] text-[#CBD5E1]/85 uppercase mb-3 [text-shadow:0_2px_8px_rgba(0,0,0,0.9)]">
                MoStar Intelligent Systems · Nigeria
              </p>

              {/* Unboxed Editorial Statement Stack — small, balanced, and justified */}
              <div className="w-full max-w-xl mx-auto mb-8 px-2">
                {locale === 'ibb' && (
                  <p className="text-xs font-mono tracking-[0.18em] text-[#38BDF8] uppercase mb-2 [text-shadow:0_2px_8px_rgba(0,0,0,0.9)]">
                    Akwa Ufan, abadie?
                  </p>
                )}
                <h1 className="text-lg sm:text-xl md:text-2xl font-display font-medium text-amber-200 tracking-[0.015em] leading-snug text-balance [text-shadow:0_2px_14px_rgba(0,0,0,0.92)]">
                  {locale === 'sw'
                    ? 'Inajenga akili unde inayoongozwa na misingi ya maarifa ya Kiafrika.'
                    : 'Governed intelligence rooted in African knowledge.'}
                </h1>

                <div className="w-14 h-px bg-gradient-to-r from-transparent via-amber-300/45 to-transparent mx-auto my-3.5" />

                <div className="flex flex-col sm:flex-row items-center sm:justify-between gap-1.5 sm:gap-4 text-xs sm:text-[13px] text-slate-200/90 font-sans tracking-[0.02em] leading-relaxed [text-shadow:0_2px_10px_rgba(0,0,0,0.95)]">
                  <span className="whitespace-nowrap">Answers show their sources.</span>
                  <span className="hidden sm:inline text-amber-300/40 select-none" aria-hidden="true">·</span>
                  <span className="whitespace-nowrap">Corrections remain on record.</span>
                  <span className="hidden sm:inline text-amber-300/40 select-none" aria-hidden="true">·</span>
                  <span className="whitespace-nowrap font-medium text-[#38BDF8]">People decide.</span>
                </div>

                <p className="mt-4 text-xs sm:text-[13px] text-[#CBD5E1]/85 font-sans leading-relaxed [text-shadow:0_2px_10px_rgba(0,0,0,0.95)]">
                  MoStar Intelligent Systems Ltd is a Software and Artificial Intelligence company based in Nigeria, building sovereign African intelligence systems that integrate neural intelligence, symbolic reasoning, knowledge-graph memory, voice and human-governed execution, grounded in African knowledge systems and heritage.
                </p>
              </div>
            </motion.div>
          )}

          {/* MODE 2: REALMS COSMOLOGY */}
          {heroMode === 'cosmology' && (
            <motion.div
              key="cosmology"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="w-full flex flex-col items-center py-4"
            >
              <div className="text-center mb-6">
                <span className="px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-300 font-mono text-xs uppercase tracking-widest inline-block mb-2">
                  Realms & Cosmology Substrate
                </span>
                <h2 className="text-2xl sm:text-3xl font-display font-bold text-white">
                  Chamber of <span className="text-amber-300">Governed Realms</span>
                </h2>
                <p className="text-xs sm:text-sm text-white/70 max-w-xl mx-auto mt-1 font-sans">
                  Click any realm node inside the chamber to inspect its mandate, governance bounds, and pilot systems.
                </p>
              </div>

              {/* Constellation Grid of 11 Realm Nodes */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 w-full max-w-4xl max-h-[50vh] overflow-y-auto p-2">
                {REALM_NODES.map((realm) => (
                  <button
                    key={realm.id}
                    onClick={() => setSelectedRealm(realm)}
                    className="group p-3 rounded-xl bg-[#141E30]/90 border border-[#35577D]/50 hover:border-amber-400/80 transition-all duration-300 text-left flex flex-col justify-between hover:scale-105 shadow-lg backdrop-blur-md"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[9px] font-mono font-bold text-amber-300 px-1.5 py-0.5 rounded bg-amber-400/10 border border-amber-400/20">
                          {realm.code}
                        </span>
                        <Globe className="w-3.5 h-3.5 text-[#38BDF8] group-hover:text-amber-300 transition-colors" />
                      </div>
                      <h3 className="font-display text-xs font-bold text-white group-hover:text-amber-300 transition-colors">
                        {realm.name}
                      </h3>
                      <p className="text-[10px] text-white/60 font-sans line-clamp-2 mt-1">
                        {realm.tagline}
                      </p>
                    </div>
                  </button>
                ))}
              </div>

              {/* Selected Realm Detail Drawer */}
              <AnimatePresence>
                {selectedRealm && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="mt-4 p-4 rounded-2xl bg-[#0F2027]/95 border border-amber-400/60 max-w-2xl w-full text-left shadow-2xl backdrop-blur-xl relative"
                  >
                    <button
                      onClick={() => setSelectedRealm(null)}
                      className="absolute top-3 right-3 text-white/50 hover:text-white text-xs font-mono"
                    >
                      [CLOSE ✕]
                    </button>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-mono font-bold text-amber-400">
                        {selectedRealm.code}
                      </span>
                      <span className="text-xs font-mono text-white/50">•</span>
                      <span className="text-xs font-mono text-[#38BDF8]">
                        {selectedRealm.tagline}
                      </span>
                    </div>
                    <h3 className="text-lg font-display font-bold text-white mb-2">
                      {selectedRealm.name}
                    </h3>
                    <p className="text-xs text-white/80 leading-relaxed font-sans mb-3">
                      {selectedRealm.description}
                    </p>
                    <Link
                      to="/universe"
                      className="px-3 py-1.5 rounded-lg bg-amber-400 text-black font-bold text-xs hover:bg-amber-300 transition-colors inline-flex items-center gap-1.5"
                    >
                      Enter Full Universe Realm <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}

          {/* MODE 3: SPATIAL 3D ROADMAP */}
          {heroMode === 'roadmap' && (
            <motion.div
              key="roadmap"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="w-full flex flex-col items-center py-4"
            >
              <div className="text-center mb-6">
                <span className="px-3 py-1 rounded-full bg-emerald-400/10 border border-emerald-400/30 text-emerald-300 font-mono text-xs uppercase tracking-widest inline-block mb-2">
                  Spatial Evolution Roadmap
                </span>
                <h2 className="text-2xl sm:text-3xl font-display font-bold text-white">
                  MoStar <span className="text-emerald-400">Evolution Chamber</span>
                </h2>
                <p className="text-xs sm:text-sm text-white/70 max-w-xl mx-auto mt-1 font-sans">
                  Navigate through six sequential stages of cognitive awakening in spatial 3D format.
                </p>
              </div>

              {/* Spatial Horizontal Stages Navigator */}
              <div className="flex flex-wrap justify-center gap-2 mb-6 w-full max-w-4xl">
                {ROADMAP_STAGES.map((stg) => {
                  const isSel = selectedStage?.id === stg.id;
                  return (
                    <button
                      key={stg.id}
                      onClick={() => setSelectedStage(stg)}
                      className={`px-3 py-2 rounded-xl text-left border transition-all duration-300 ${
                        isSel
                          ? 'bg-emerald-400 text-black border-emerald-300 font-bold shadow-[0_0_15px_rgba(52,211,153,0.5)] scale-105'
                          : 'bg-[#141E30]/90 text-white border-[#35577D]/50 hover:border-emerald-400/60'
                      }`}
                    >
                      <div className="text-[9px] font-mono uppercase opacity-75">
                        STAGE {stg.stage} • {stg.year}
                      </div>
                      <div className="text-xs font-display font-bold leading-tight">
                        {stg.title}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Stage Detail Card */}
              {selectedStage && (
                <motion.div
                  key={selectedStage.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-5 rounded-2xl bg-[#0F2027]/95 border border-emerald-400/60 max-w-2xl w-full text-left shadow-2xl backdrop-blur-xl"
                >
                  <div className="flex items-center justify-between pb-2 mb-3 border-b border-[#35577D]/40">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-emerald-400/20 text-emerald-300 font-mono text-xs font-bold">
                        STAGE {selectedStage.stage}
                      </span>
                      <span className="text-sm font-display font-bold text-white">
                        {selectedStage.title}
                      </span>
                    </div>
                    <span className="text-xs font-mono text-emerald-400 font-bold">
                      {selectedStage.year}
                    </span>
                  </div>

                  <p className="text-xs text-white/90 leading-relaxed font-sans mb-4">
                    {selectedStage.desc}
                  </p>

                  <div className="space-y-1.5 mb-4">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-emerald-300 font-bold">
                      Key Milestones & Capabilities:
                    </div>
                    {selectedStage.milestones.map((m, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-white/80 font-mono">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span>{m}</span>
                      </div>
                    ))}
                  </div>

                  <Link
                    to="/roadmap"
                    className="px-3.5 py-1.5 rounded-lg bg-emerald-400 text-black font-bold text-xs hover:bg-emerald-300 transition-colors inline-flex items-center gap-1.5"
                  >
                    View Full Roadmap Document <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Pulsating Scroll Indicator at Bottom */}
      <div className="relative z-30 pt-2 shrink-0">
        <button
          type="button"
          onClick={() => scrollToTarget('what-we-do', -80)}
          aria-label="Scroll to explore"
          className="group flex flex-col items-center transition-colors cursor-pointer"
        >
          <span className="text-[10px] sm:text-[11px] font-mono font-bold tracking-[3px] mb-1.5 uppercase text-amber-300 group-hover:text-amber-200 transition-colors drop-shadow-md">
            Scroll to explore
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className="relative w-5 h-7 border-2 border-amber-400/70 bg-[#141E30]/90 rounded-full flex justify-center pt-1 shadow-[0_0_12px_rgba(250,204,21,0.35)] group-hover:border-amber-300 transition-colors"
          >
            <motion.div
              animate={{
                opacity: [0.6, 1, 0.6],
                scale: [0.9, 1.15, 0.9],
              }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              className="w-1.5 h-2 bg-amber-400 rounded-full shadow-[0_0_10px_#facc15]"
            />
          </motion.div>
        </button>
      </div>
    </section>
  );
};

export default HeroSection;
