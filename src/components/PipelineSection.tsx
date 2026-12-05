// src/components/PipelineSection.tsx
//
// Core architecture — The decision loop
// Four stages, with a person at the centre.
// The dashboard is an interface band, not a pipeline stage.
// Includes human-in-the-loop review return arrow (4 -> 2) and reduced-motion safety.

import React from 'react';
import { Link } from 'react-router-dom';
import { Radio, Sliders, UserCheck, ScanLine, ArrowRight, RotateCcw, Monitor, ShieldAlert } from 'lucide-react';
import { AnimatedSection } from './AnimatedSection';
import BackgroundField from './BackgroundField';

interface StageData {
  id: string;
  stepNumber: string;
  name: string;
  system: string;
  whatItDoes: string;
  whatItDoesntDo: string;
  status: 'Confirm' | 'Planned';
  icon: React.ComponentType<{ className?: string }>;
  paperUrl: string;
  hasPersonMarker?: boolean;
  notes?: string;
}

const stages: StageData[] = [
  {
    id: 'stage-1',
    stepNumber: '1',
    name: 'Sense',
    system: 'signals in',
    whatItDoes: 'Collects signals from public data sources and records each with its source and time.',
    whatItDoesntDo: "Doesn't judge them.",
    status: 'Confirm',
    icon: Radio,
    paperUrl: '/docs/principles/answer-from-what-we-hold',
  },
  {
    id: 'stage-2',
    stepNumber: '2',
    name: 'Assess and plan',
    system: 'DeepCAL',
    whatItDoes: 'Scores candidate options with multi-criteria methods (N-AHP, N-TOPSIS, Grey Theory) and shows the uncertainty.',
    whatItDoesntDo: "Doesn't decide.",
    status: 'Confirm',
    icon: Sliders,
    paperUrl: '/technologies',
  },
  {
    id: 'stage-3',
    stepNumber: '3',
    name: 'Decide and act',
    system: 'people',
    whatItDoes: 'A named person approves, changes or rejects each proposal. Operators carry it out.',
    whatItDoesntDo: "The system doesn't act on its own.",
    status: 'Confirm',
    hasPersonMarker: true,
    icon: UserCheck,
    paperUrl: '/docs/principles/keep-people-in-charge',
  },
  {
    id: 'stage-4',
    stepNumber: '4',
    name: 'Observe and compare',
    system: 'AfroTrack',
    whatItDoes: "Tracks shipments by RFID and QR code, so what happened is on record. That's compared with what was proposed, on measures chosen in advance.",
    whatItDoesntDo: "Doesn't measure health outcomes.",
    status: 'Confirm',
    icon: ScanLine,
    paperUrl: '/docs/principles/keep-the-record-straight',
    notes: 'Measures defined in paper before comparisons are published.',
  },
];

const PipelineSection: React.FC = () => {
  return (
    <section id="decision-loop" className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-[#141E30]/95 scroll-mt-20 border-b border-[#35577D]/30">
      {/* Animated Nodes Background Field - Crisp & Non-Dimmed */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <BackgroundField
          opacity={0.30}
          fadeMask={false}
          color="#38bdf8"
          nodes={30}
          className="h-full w-full"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#141E30]/60 via-[#1e3352]/25 to-[#141E30]/80" />
        <div className="absolute inset-0 bg-cyber-grid bg-[length:32px_32px] opacity-10" />
      </div>

      <div className="w-full max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <AnimatedSection animation="fadeUp" className="text-center mb-16 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#141E30] to-[#35577D] border border-[#35577D]/60 text-[#CBD5E1] font-mono text-xs uppercase tracking-wider mb-4 shadow-sm">
            <span>Core Architecture</span>
            <span className="text-white/30">·</span>
            <span>The Decision Loop</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white mb-5 tracking-tight">
            Core architecture — The decision loop
          </h2>

          <p className="text-white/80 text-base sm:text-lg leading-relaxed font-sans max-w-3xl mx-auto text-left sm:text-center">
            Four stages, with a person at the centre. Signals come in. The system assesses them and proposes options, with scores, uncertainty and sources shown. A person decides, and people carry it out. What happened is recorded and compared with what was proposed. Any change to how the system scores is a reviewed update: the new version is added and the old one stays on the record.
          </p>
        </AnimatedSection>

        {/* Diagram Area */}
        <div className="relative mb-12">
          {/* Top Review Loop Return Indicator (Stages 4 -> 2) */}
          <div className="hidden lg:block relative mb-4">
            <div className="mx-auto w-[68%] mr-[5%] flex items-center justify-between border-t-2 border-dashed border-amber-400/40 pt-2 px-4">
              <div className="flex items-center gap-2 text-amber-300 font-mono text-xs">
                <RotateCcw className="w-4 h-4 text-amber-400" />
                <span className="font-semibold uppercase tracking-wider">Review Loop:</span>
                <span>Differences reviewed by a person. An approved change becomes a new version.</span>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-400/10 border border-amber-400/30 text-amber-300">
                reviewed update (Planned)
              </span>
            </div>
          </div>

          {/* Four Stages Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 relative">
            {stages.map((stage, idx) => {
              const IconComp = stage.icon;
              const delayClasses = [
                'animation-delay-100 delay-100',
                'animation-delay-200 delay-200',
                'animation-delay-300 delay-300',
                'animation-delay-400 delay-400',
              ][idx] || 'animation-delay-100 delay-100';

              return (
                <div key={stage.id} className={`relative flex flex-col animate-fade-up ${delayClasses} animate-in fade-in slide-in-from-bottom-4 duration-600 fill-mode-both`}>
                  {/* Card link pointing to its full paper */}
                  <Link
                    to={stage.paperUrl}
                    className={`group flex flex-col h-full bg-[#0e1320] border rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/50 focus:outline-none focus:ring-2 focus:ring-mostar-cyan/60 ${
                      stage.hasPersonMarker
                        ? 'border-mostar-cyan/40 shadow-[0_0_24px_rgba(0,240,255,0.08)]'
                        : 'border-white/10 hover:border-mostar-cyan/30'
                    }`}
                  >
                    {/* Header Row: Stage Number & Status Badge */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2.5">
                        <div className={`w-9 h-9 rounded-lg flex items-center justify-center border ${
                          stage.hasPersonMarker
                            ? 'bg-mostar-cyan/15 border-mostar-cyan/30 text-mostar-cyan'
                            : 'bg-white/5 border-white/10 text-white/80'
                        }`}>
                          <IconComp className="w-5 h-5" />
                        </div>
                        <div>
                          <span className="text-xs font-mono font-bold text-white/50 block">STAGE {stage.stepNumber}</span>
                          <span className="text-xs font-mono text-mostar-cyan/90 font-medium">({stage.system})</span>
                        </div>
                      </div>

                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 border border-white/10 text-white/60">
                        {stage.status}
                      </span>
                    </div>

                    {/* Person Marker Banner for Stage 3 */}
                    {stage.hasPersonMarker && (
                      <div className="mb-3 px-3 py-1.5 rounded-lg bg-mostar-cyan/10 border border-mostar-cyan/30 flex items-center gap-2 text-mostar-cyan font-mono text-xs font-semibold">
                        <span className="w-2 h-2 rounded-full bg-mostar-cyan animate-pulse" />
                        <span>Person at the centre</span>
                      </div>
                    )}

                    {/* Stage Title */}
                    <h3 className="font-display font-bold text-lg text-white group-hover:text-mostar-cyan transition-colors mb-3">
                      {stage.stepNumber}. {stage.name}
                    </h3>

                    {/* What it does */}
                    <div className="mb-4 flex-1">
                      <p className="text-[11px] font-mono text-white/40 uppercase tracking-wider mb-1">
                        What it does
                      </p>
                      <p className="text-sm text-white/80 leading-relaxed font-sans">
                        {stage.whatItDoes}
                      </p>
                    </div>

                    {/* What it doesn't do */}
                    <div className="pt-3 border-t border-white/10 mb-3">
                      <p className="text-[11px] font-mono text-rose-400/80 uppercase tracking-wider mb-1">
                        What it doesn't do
                      </p>
                      <p className="text-xs text-white/70 leading-relaxed font-sans">
                        {stage.whatItDoesntDo}
                      </p>
                    </div>

                    {/* Note if present */}
                    {stage.notes && (
                      <p className="text-[11px] font-mono text-white/40 italic mt-1">
                        {stage.notes}
                      </p>
                    )}

                    {/* Bottom paper link callout */}
                    <div className="mt-auto pt-3 flex items-center justify-between text-xs font-mono text-mostar-cyan/70 group-hover:text-mostar-cyan">
                      <span>Full principle paper</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </div>
                  </Link>

                  {/* Flow Arrow (Desktop horizontal connection) */}
                  {idx < stages.length - 1 && (
                    <div className="hidden lg:flex absolute -right-3.5 top-1/3 z-20 -translate-y-1/2 w-7 h-7 rounded-full bg-[#0e1320] border border-white/20 items-center justify-center text-white/60">
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Dashboard Band Beneath Stages 1 to 3 */}
          <div className="mt-5 grid grid-cols-1 lg:grid-cols-4 gap-5">
            <div className="lg:col-span-3 bg-[#0a0e17] border border-mostar-cyan/20 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-mostar-cyan/10 border border-mostar-cyan/30 flex items-center justify-center text-mostar-cyan flex-shrink-0">
                  <Monitor className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-mono font-semibold text-mostar-cyan uppercase tracking-wider">
                    The Interface Band (Stages 1–3)
                  </h4>
                  <p className="text-xs text-white/70 font-sans">
                    "The dashboard is the screen where people see signals, proposals and comparisons. It's the interface, not a stage."
                  </p>
                </div>
              </div>
              <span className="text-[10px] font-mono px-2.5 py-1 rounded bg-white/5 border border-white/10 text-white/50 whitespace-nowrap self-start sm:self-auto">
                Human Interface Surface
              </span>
            </div>

            {/* Mobile/Tablet review loop summary note */}
            <div className="lg:hidden bg-[#0a0e17] border border-amber-400/20 rounded-xl p-4 flex items-start gap-3">
              <RotateCcw className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-mono font-semibold text-amber-300 uppercase tracking-wider mb-1">
                  Review Loop (Stage 4 → 2)
                </h4>
                <p className="text-xs text-white/70">
                  Differences are reviewed by a person. An approved change becomes a new version. Nothing changes automatically.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Verification & Clarification Callout */}
        <AnimatedSection animation="fadeUp" delay={0.2} className="max-w-4xl mx-auto">
          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10 text-xs text-white/60 font-sans leading-relaxed flex items-start gap-3">
            <ShieldAlert className="w-4 h-4 text-white/40 flex-shrink-0 mt-0.5" />
            <p>
              <strong className="text-white/80 font-mono font-normal">Governance Notice: </strong>
              Each stage's operational measures and evidentiary limits are formally defined in their respective principle papers prior to publishing comparisons. DeepCAL and AfroTrack operate under explicit human decision bounds; models propose, human authorities decide, and operators carry out all physical actions.
            </p>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default PipelineSection;
