import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, Edit3, Check, X, Sparkles, Compass } from 'lucide-react';

export interface PhaseItem {
  id: number;
  title: string;
  window: string;
  theme: string;
  items: string[];
  foot: string;
}

const DEFAULT_ROADMAP: PhaseItem[] = [
  {
    id: 1,
    title: 'Foundation',
    window: 'Q1–Q2 2025',
    theme: 'Solidify the Core',
    items: [
      'Finalize MoStar Core — SoulStack Prime',
      'Deploy MoScripts & Runtime Engine',
      'Establish secure infrastructure and production services',
      'Complete OpenAPI, internal APIs and core integrations',
      'Activate the Covenant validation chain',
    ],
    foot: 'Infrastructure • Security • Developer Tools • Covenant AI',
  },
  {
    id: 2,
    title: 'Intelligence',
    window: 'Q2–Q3 2025',
    theme: 'Amplify the Mind',
    items: [
      'Advance the MoStar reasoning and cognition layer',
      'Expand multimodal intelligence across text, vision and audio',
      'Integrate DeepCAL and evidence-grounded reasoning',
      'Launch production AI services and operator interfaces',
      'Strengthen memory, continuity and provenance',
    ],
    foot: 'Reasoning • Memory • Multimodal • Provenance',
  },
  {
    id: 3,
    title: 'Real-World Impact',
    window: 'Q3–Q4 2025',
    theme: 'Turn Intelligence into Impact',
    items: [
      'Deploy public-health and preparedness intelligence systems',
      'Activate field surveillance, logistics and hazard workflows',
      'Pilot sovereign country-facing data capabilities',
      'Integrate operational partners and live evidence sources',
      'Measure outcomes, reliability and real-world usefulness',
    ],
    foot: 'Preparedness • Health • Logistics • Field Operations',
  },
  {
    id: 4,
    title: 'Ecosystem Expansion',
    window: 'Q4 2025–Q1 2026',
    theme: 'Build Together',
    items: [
      'Scale MoStar Grid and shared intelligence fabric',
      'Expand domain systems, APIs and interoperable services',
      'Grow developer, research and institutional participation',
      'Strengthen sovereign data exchange and shared infrastructure',
      'Turn individual capabilities into a connected ecosystem',
    ],
    foot: 'Grid • APIs • Domain Systems • Community',
  },
  {
    id: 5,
    title: 'Sovereignty & Scale',
    window: 'Q1–Q2 2026',
    theme: 'People. Power. Sovereignty.',
    items: [
      'Deploy sovereign African infrastructure patterns',
      'Establish local governance, custody and audit controls',
      'Scale health, education and economic intelligence tools',
      'Expand country-owned operational capability',
      'Reduce dependency while increasing continental interoperability',
    ],
    foot: 'Sovereignty • Governance • Scale • Custody',
  },
  {
    id: 6,
    title: 'Legacy & Beyond',
    window: 'Q2 2026+',
    theme: 'A Brighter Tomorrow',
    items: [
      'Build enduring institutional and strategic alliances',
      'Create cross-sector innovation and research channels',
      'Develop the next generation of builders and operators',
      'Preserve knowledge through living memory systems',
      'Establish MoStar as durable African intelligence infrastructure',
    ],
    foot: 'Legacy • Knowledge • Institutions • Generations',
  },
];

export const RoadmapInteractive: React.FC = () => {
  const [roadmap, setRoadmap] = useState<PhaseItem[]>(() => {
    try {
      const saved = localStorage.getItem('mostarRoadmap');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length === 6) return parsed;
      }
    } catch {
      /* fallback */
    }
    return DEFAULT_ROADMAP;
  });

  const [paused, setPaused] = useState(false);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [jsonInput, setJsonInput] = useState('');
  const [editorError, setEditorError] = useState<string | null>(null);

  const handleOpenEditor = () => {
    setJsonInput(JSON.stringify(roadmap, null, 2));
    setEditorError(null);
    setIsEditorOpen(true);
  };

  const handleApplyEditor = () => {
    try {
      const next = JSON.parse(jsonInput);
      if (!Array.isArray(next) || next.length !== 6) {
        throw new Error('Roadmap must contain exactly 6 phases.');
      }
      setRoadmap(next);
      localStorage.setItem('mostarRoadmap', JSON.stringify(next));
      setIsEditorOpen(false);
      setEditorError(null);
    } catch (err: any) {
      setEditorError(err.message || 'Invalid JSON format.');
    }
  };

  const leftPhases = roadmap.filter((x) => [1, 3, 5].includes(x.id));
  const rightPhases = roadmap.filter((x) => [2, 4, 6].includes(x.id));

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10 text-[#f6f1e7]">
      {/* Top Bar Controls */}
      <div className="flex items-center justify-between gap-4 pb-6 mb-8 border-b border-[#35577D]/30 backdrop-blur-md sticky top-16 z-20 bg-[#141E30]/90 rounded-2xl px-4 py-3 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl border border-[#35577D]/60 bg-gradient-to-br from-[#141E30] to-[#35577D] grid place-items-center text-white font-bold text-lg shadow-[0_0_15px_rgba(53,87,125,0.3)]">
            M
          </div>
          <div>
            <h1 className="text-xs sm:text-sm font-mono font-bold tracking-[2px] text-white uppercase">
              MoStar Roadmap
            </h1>
            <span className="text-[10px] text-[#94A3B8] font-mono">
              Intelligence • Infrastructure • Impact
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setPaused(!paused)}
            className="px-3.5 py-1.5 rounded-full border border-[#35577D]/40 bg-[#141E30]/80 hover:border-[#35577D]/80 text-xs font-mono transition-colors flex items-center gap-1.5 cursor-pointer text-[#CBD5E1]"
          >
            {paused ? <Play className="w-3.5 h-3.5 text-amber-300" /> : <Pause className="w-3.5 h-3.5 text-amber-300" />}
            <span>{paused ? 'Resume Motion' : 'Pause Motion'}</span>
          </button>
        </div>
      </div>

      {/* Hero Header */}
      <section className="text-center py-8 sm:py-12 relative">
        <span className="text-[#f2d993] text-xs font-mono font-bold tracking-[3px] uppercase block mb-3">
          Mostar Intelligent Systems
        </span>
        <h2 className="text-4xl sm:text-6xl lg:text-8xl font-display font-bold tracking-tight mb-6 leading-none text-white">
          Build for a{' '}
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#f2d993] via-[#d7b56d] to-amber-200 drop-shadow-[0_0_30px_rgba(215,181,109,0.2)]">
            Higher Tomorrow
          </span>
        </h2>
        <p className="max-w-3xl mx-auto text-base sm:text-lg text-[#b6c0cb] font-light leading-relaxed">
          A living roadmap for one intelligent ecosystem — moving from core infrastructure, into intelligence, real-world deployment, sovereign scale, and enduring impact.
        </p>

        <div className="flex flex-wrap justify-center gap-2.5 mt-6">
          {['People', 'Intelligence', 'Sovereignty', 'Impact'].map((pill) => (
            <span
              key={pill}
              className="px-3.5 py-1 rounded-full border border-[#d7b56d]/30 bg-[#d7b56d]/10 text-xs font-mono text-[#cfd7df]"
            >
              {pill}
            </span>
          ))}
        </div>
      </section>

      {/* 3-Column Roadmap Layout (Left Column | Orbit Core | Right Column) */}
      <div className="mt-12 grid grid-cols-1 lg:grid-cols-[1fr_320px_1fr] gap-8 items-start relative">
        {/* LEFT COLUMN (Phases 1, 3, 5) */}
        <div className="flex flex-col gap-6">
          {leftPhases.map((phase) => (
            <article
              key={phase.id}
              className="relative p-6 rounded-[26px] bg-gradient-to-b from-[#141E30]/95 via-[#18283e]/90 to-[#141E30]/95 border border-[#35577D]/45 hover:border-[#35577D]/90 transition-all duration-300 shadow-2xl group"
            >
              {/* Connector line pointing right */}
              <div className="hidden lg:block absolute top-1/2 -right-14 w-14 h-px bg-gradient-to-r from-transparent via-[#35577D]/60 to-transparent">
                <span
                  className={`absolute top-[-3px] right-0 w-2 h-2 rounded-full bg-[#38bdf8] shadow-[0_0_12px_#38bdf8] ${
                    paused ? '' : 'animate-ping'
                  }`}
                />
              </div>

              <div className="flex items-start justify-between gap-4 mb-3">
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-widest text-[#94A3B8] mb-1">
                    Phase 0{phase.id}
                  </div>
                  <h3 className="text-xl font-display font-bold text-white group-hover:text-amber-300 transition-colors">
                    {phase.title}
                  </h3>
                  <div className="text-xs font-mono font-bold text-[#93C5FD] mt-1">
                    {phase.window}
                  </div>
                </div>
                <div className="w-11 h-11 rounded-xl border border-[#35577D]/50 bg-gradient-to-br from-[#141E30] to-[#35577D] grid place-items-center text-white font-bold text-base font-mono shadow-sm">
                  0{phase.id}
                </div>
              </div>

              <div className="text-xs font-mono font-bold uppercase tracking-wider text-amber-300 my-3">
                {phase.theme}
              </div>

              <ul className="space-y-2 my-4">
                {phase.items.map((item, idx) => (
                  <li key={idx} className="text-xs text-[#CBD5E1] leading-relaxed pl-4 relative">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8] absolute left-0 top-1.5 shadow-[0_0_8px_rgba(56,189,248,0.6)]" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="pt-3 border-t border-[#35577D]/30 flex items-center justify-between text-[10px] font-mono text-[#94A3B8] uppercase tracking-wider">
                <span>{phase.foot}</span>
                <span className="text-[#38BDF8] font-bold">→</span>
              </div>
            </article>
          ))}
        </div>

        {/* CENTER ORBIT CORE */}
        <div className="sticky top-32 justify-self-center my-8 lg:my-0">
          <div className="w-64 h-64 rounded-[38px] relative flex flex-col items-center justify-center text-center bg-gradient-to-br from-[#141E30]/98 via-[#1c2e47]/95 to-[#0f1a29]/98 border border-[#35577D]/60 shadow-[0_20px_70px_rgba(12,21,34,0.85)]">
            {/* Outer Orbit Rings */}
            <div
              className={`absolute -inset-9 rounded-full border border-dashed border-[#35577D]/45 ${
                paused ? '' : 'animate-spin'
              }`}
              style={{ animationDuration: '28s' }}
            >
              <i className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#38BDF8] shadow-[0_0_16px_#38BDF8]" />
            </div>

            <div className="text-3xl text-amber-300 mb-2 font-display">✦</div>
            <strong className="text-xl font-display font-bold text-white tracking-widest">
              MOSTAR
            </strong>
            <span className="text-[10px] font-mono text-[#94A3B8] tracking-widest uppercase mt-2 leading-relaxed">
              ECOSYSTEM
              <br />
              One Intelligent System
            </span>
          </div>
        </div>

        {/* RIGHT COLUMN (Phases 2, 4, 6) */}
        <div className="flex flex-col gap-6">
          {rightPhases.map((phase) => (
            <article
              key={phase.id}
              className="relative p-6 rounded-[26px] bg-gradient-to-b from-[#141E30]/95 via-[#18283e]/90 to-[#141E30]/95 border border-[#35577D]/45 hover:border-[#35577D]/90 transition-all duration-300 shadow-2xl group"
            >
              {/* Connector line pointing left */}
              <div className="hidden lg:block absolute top-1/2 -left-14 w-14 h-px bg-gradient-to-r from-transparent via-[#35577D]/60 to-transparent">
                <span
                  className={`absolute top-[-3px] left-0 w-2 h-2 rounded-full bg-[#38bdf8] shadow-[0_0_12px_#38bdf8] ${
                    paused ? '' : 'animate-ping'
                  }`}
                />
              </div>

              <div className="flex items-start justify-between gap-4 mb-3">
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-widest text-[#94A3B8] mb-1">
                    Phase 0{phase.id}
                  </div>
                  <h3 className="text-xl font-display font-bold text-white group-hover:text-amber-300 transition-colors">
                    {phase.title}
                  </h3>
                  <div className="text-xs font-mono font-bold text-[#93C5FD] mt-1">
                    {phase.window}
                  </div>
                </div>
                <div className="w-11 h-11 rounded-xl border border-[#35577D]/50 bg-gradient-to-br from-[#141E30] to-[#35577D] grid place-items-center text-white font-bold text-base font-mono shadow-sm">
                  0{phase.id}
                </div>
              </div>

              <div className="text-xs font-mono font-bold uppercase tracking-wider text-amber-300 my-3">
                {phase.theme}
              </div>

              <ul className="space-y-2 my-4">
                {phase.items.map((item, idx) => (
                  <li key={idx} className="text-xs text-[#CBD5E1] leading-relaxed pl-4 relative">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8] absolute left-0 top-1.5 shadow-[0_0_8px_rgba(56,189,248,0.6)]" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="pt-3 border-t border-[#35577D]/30 flex items-center justify-between text-[10px] font-mono text-[#94A3B8] uppercase tracking-wider">
                <span>{phase.foot}</span>
                <span className="text-[#38BDF8] font-bold">→</span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Footer Vision Banner */}
      <section className="mt-16 p-8 rounded-[28px] text-center border border-[#d7b56d]/30 bg-[#d7b56d]/5 shadow-2xl backdrop-blur-md">
        <b className="block text-[#f2d993] tracking-[3px] uppercase text-xs font-mono mb-2">
          North Star
        </b>
        <span className="text-2xl sm:text-4xl font-display font-bold text-white tracking-tight">
          A more just, healthy, sovereign and empowered world.
        </span>
      </section>

      {/* Modal JSON Editor */}
      {isEditorOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-2xl bg-[#080c12] border border-[#d7b56d]/40 rounded-3xl p-6 shadow-2xl text-white">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/10">
              <h4 className="text-lg font-display font-bold text-[#f2d993]">
                Edit Roadmap Data (JSON)
              </h4>
              <button
                onClick={() => setIsEditorOpen(false)}
                className="text-white/50 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {editorError && (
              <div className="mb-3 p-2.5 rounded-xl bg-red-500/20 border border-red-500/40 text-red-300 text-xs font-mono">
                {editorError}
              </div>
            )}

            <textarea
              value={jsonInput}
              onChange={(e) => setJsonInput(e.target.value)}
              className="w-full h-80 bg-[#05080d] border border-white/10 rounded-2xl p-4 text-xs font-mono text-emerald-300 focus:outline-none focus:border-[#d7b56d]/60 resize-y"
            />

            <div className="flex items-center justify-end gap-3 mt-4">
              <button
                onClick={() => setIsEditorOpen(false)}
                className="px-4 py-2 rounded-xl border border-white/10 text-xs font-mono hover:bg-white/5 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleApplyEditor}
                className="px-5 py-2 rounded-xl bg-gradient-to-b from-[#e8cf90] to-[#b58c45] text-[#17120a] font-bold text-xs font-mono hover:brightness-110 transition-all cursor-pointer"
              >
                Apply Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RoadmapInteractive;
