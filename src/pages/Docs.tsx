import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Shield, 
  Globe, 
  Users, 
  Cpu, 
  Scale, 
  Database, 
  ArrowRight, 
  Play, 
  ExternalLink, 
  CheckCircle2, 
  Sparkles, 
  Layers, 
  Compass, 
  X,
  FileText,
  Activity,
  Terminal,
  BookOpen
} from 'lucide-react';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ChatBot from '@/components/ChatBot';
import BackgroundField from '@/components/BackgroundField';
import { PrinciplePaperCard } from '@/components/docs/PrinciplePaperCard';
import { PRINCIPLES } from '@/data/principles';

// Image assets generated for the layout
import heroGuardianImg from '@/assets/images/mostar_hero_guardian_1789932026506.jpg';
import reasoningBrainImg from '@/assets/images/mostar_reasoning_brain_1789932038608.jpg';
import geospatialSatImg from '@/assets/images/mostar_geospatial_sat_1789932052173.jpg';
import truthScalesImg from '@/assets/images/mostar_truth_scales_1789932063696.jpg';
import neondbServersImg from '@/assets/images/mostar_neondb_servers_1789932077743.jpg';
import missionSavannahImg from '@/assets/images/mostar_mission_savannah_1789932089269.jpg';
import multiAgentGridImg from '@/assets/images/celestial_african_world_1789917495681.jpg';

import { THE_GRID_REDIRECT_URL } from '@/config/navigation';

interface IntelligenceLayer {
  id: string;
  title: string;
  image: string;
  bullets: string[];
  docLink: string;
  code: string;
  summary: string;
  status: string;
}

const INTELLIGENCE_LAYERS: IntelligenceLayer[] = [
  {
    id: 'reasoning-core',
    title: 'Reasoning Core',
    code: 'LYR-01',
    status: 'Operational',
    image: reasoningBrainImg,
    bullets: [
      'DCX1 (Qwen) & DCX2 (Mistral)',
      'Neo4j Graph Cognition',
      'Explainable Inference Trees',
      'Autonomous Reasoning Mesh'
    ],
    docLink: '/guardians',
    summary: 'Multi-model inference engine backed by dual base models and immutable graph cognition. Generates verifiable logical chains before actions execute.'
  },
  {
    id: 'geospatial-intelligence',
    title: 'Geospatial Intelligence',
    code: 'LYR-02',
    status: 'Operational',
    image: geospatialSatImg,
    bullets: [
      'Satellite + Sensor Fusion',
      'Real-Time Space Weather',
      '47 African Nations Monitored',
      'Continuous Ground Truth Sync'
    ],
    docLink: '/technologies',
    summary: 'Continuous space-weather, ecological sensor telemetry, and orbital satellite tracking bound to African sovereign geographic and environmental models.'
  },
  {
    id: 'truth-engine',
    title: 'Truth Engine 3.0',
    code: 'LYR-03',
    status: 'Verifying',
    image: truthScalesImg,
    bullets: [
      'Ethical Adjudication Gate',
      'Cryptographic ZK Proofs',
      'Revision, Not Deletion',
      'Forensic Audit Trails'
    ],
    docLink: '/docs/principles/answer-from-what-we-hold',
    summary: 'Principle 01 and 02 enforcement module. Every factual statement links to a stored record; absence is explicitly asserted rather than halluncinated.'
  },
  {
    id: 'neondb-visualization',
    title: 'NeonDB & Knowledge Substrate',
    code: 'LYR-04',
    status: 'Operational',
    image: neondbServersImg,
    bullets: [
      'Supabase-Neo4j Bridge',
      '98.9% Coherence Telemetry',
      'Emotional Resonance Sync',
      'Live Doctrine Propagation'
    ],
    docLink: '/universe',
    summary: 'High-throughput persistent state repository tracking real-time coherence telemetry, system balance, and human-in-the-loop consensus.'
  },
  {
    id: 'multi-agent-grid',
    title: 'The 9 MoStar Agents',
    code: 'LYR-05',
    status: 'Autonomous',
    image: multiAgentGridImg,
    bullets: [
      'Ubuntu Multi-Agent Mesh',
      '9 Sovereign Functional Roles',
      'Constitutional Safe Bounds',
      'Decentralized Peer Consensus'
    ],
    docLink: '/guardians',
    summary: 'Decentralized multi-agent cooperative operating under the Ubuntu covenant ("Models propose. People decide. Guardians bound."). Ensures verifiable human authorization for all consequential acts.'
  }
];

const GLOBAL_PARTNERS = [
  { name: 'African Union', label: 'African Union' },
  { name: 'NASA', label: 'NASA' },
  { name: 'ESA', label: 'ESA' },
  { name: 'Copernicus', label: 'Copernicus' },
  { name: 'OpenAI', label: 'OpenAI' },
  { name: 'Microsoft', label: 'Microsoft' },
  { name: 'ORACLE', label: 'ORACLE' },
  { name: 'SENTINEL', label: 'SENTINEL' },
];

export const Docs: React.FC = () => {
  const [selectedLayer, setSelectedLayer] = useState<IntelligenceLayer | null>(null);
  const [showVisionModal, setShowVisionModal] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'layers' | 'principles' | 'sandbox'>('layers');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#141E30] bg-navy-mirage-canvas text-white flex flex-col font-sans selection:bg-amber-500/30 selection:text-amber-300">
      <Navbar />

      {/* Cyber Grid & Ambient Background */}
      <BackgroundField opacity={0.10} fadeMask={false} color="#38bdf8" className="h-full w-full pointer-events-none fixed inset-0 z-0" />
      <div className="fixed inset-0 bg-cyber-grid bg-[length:32px_32px] opacity-10 pointer-events-none z-0" />

      <main className="flex-grow relative z-10 pt-24 sm:pt-28">
        {/* 1. HERO SECTION: Intelligence Without Borders */}
        <section className="relative overflow-hidden pt-6 pb-16 lg:py-16 px-4 sm:px-6 lg:px-8">
          <div className="absolute top-1/4 left-10 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute top-10 right-10 w-[32rem] h-[32rem] bg-orange-600/10 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 items-center">
            {/* Left Column: Heading, Narrative & CTAs */}
            <div className="lg:col-span-6 z-10 space-y-6">
              <div className="inline-block">
                <span className="text-[11px] sm:text-xs font-mono font-semibold uppercase tracking-[0.25em] text-amber-400 block mb-2">
                  AFRICA ROOTED · GLOBALLY IMPACTFUL
                </span>
                <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-amber-300 to-amber-500 leading-[1.12]">
                  Intelligence <br />
                  <span className="italic font-normal font-serif text-amber-200">Without</span> Borders
                </h1>
              </div>

              <p className="text-white/80 text-base sm:text-lg leading-relaxed max-w-xl font-light">
                The MoStar Intelligent System — a sovereign, transparent, and self-evolving network of AIs, built on truth, designed for people, and engineered for a better tomorrow.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href={THE_GRID_REDIRECT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 hover:from-amber-300 hover:to-amber-500 text-black font-semibold text-sm tracking-wide shadow-[0_0_20px_rgba(245,158,11,0.4)] transition-all inline-flex items-center gap-2 group"
                >
                  <span>Enter the Grid</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </a>

                <button
                  onClick={() => setShowVisionModal(true)}
                  className="px-6 py-3.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-amber-500/40 text-amber-300 hover:text-white font-medium text-sm tracking-wide transition-all inline-flex items-center gap-2.5 backdrop-blur-sm"
                >
                  <div className="w-5 h-5 rounded-full border border-amber-400 flex items-center justify-center text-amber-400">
                    <Play className="w-2.5 h-2.5 fill-current ml-0.5" />
                  </div>
                  <span>Explore Our Vision</span>
                </button>
              </div>
            </div>

            {/* Right Column: Portrait Guardian Artwork with Sacred Creed Overlay */}
            <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
              <div className="relative w-full max-w-lg lg:max-w-xl rounded-3xl overflow-hidden border border-amber-500/30 shadow-[0_0_50px_rgba(245,158,11,0.15)] group">
                <img
                  src={heroGuardianImg}
                  alt="MoStar Guardian - Africa Rooted Sovereign Intelligence"
                  referrerPolicy="no-referrer"
                  className="w-full h-[460px] sm:h-[520px] object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />

                {/* Gradient Vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#070b14] via-transparent to-black/40 pointer-events-none" />

                {/* Top-Right Sacred Creed Overlay */}
                <div className="absolute top-6 right-6 text-right font-serif pointer-events-none select-none">
                  <p className="text-xs sm:text-sm font-semibold tracking-[0.25em] text-amber-300/90 leading-relaxed uppercase">
                    OUR PEOPLE <br />
                    OUR PLANET <br />
                    OUR INTELLIGENCE <br />
                    <span className="text-amber-100 font-sans text-[10px] tracking-[0.3em]">A BRIGHTER TOMORROW</span>
                  </p>
                </div>

                {/* Bottom Badge Tag */}
                <div className="absolute bottom-4 left-4 right-4 p-3 rounded-2xl bg-black/70 backdrop-blur-md border border-amber-500/20 flex items-center justify-between text-xs font-mono">
                  <span className="text-amber-400 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    Sovereign Mesh Active
                  </span>
                  <span className="text-white/60">Afro-Futurist Cognitive Architecture</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. FOUR CORE PILLARS (Circular Gold Glyphs) */}
        <section className="relative z-10 py-8 px-4 sm:px-6 lg:px-8 border-y border-amber-500/15 bg-black/30 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Pillar 1: OUR PEOPLE */}
            <div className="flex items-center gap-4 p-3 rounded-2xl hover:bg-white/[0.02] transition-colors">
              <div className="w-14 h-14 rounded-full border border-amber-500/50 bg-amber-500/10 flex items-center justify-center text-amber-400 shrink-0 shadow-[0_0_15px_rgba(245,158,11,0.25)]">
                <svg viewBox="0 0 24 24" className="w-7 h-7 stroke-current" fill="none" strokeWidth="1.75">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.93 4.93l2.12 2.12M16.95 16.95l2.12 2.12M4.93 19.07l2.12-2.12M16.95 7.05l2.12-2.12" />
                </svg>
              </div>
              <div>
                <h4 className="text-xs font-mono uppercase tracking-widest text-amber-300 font-bold">
                  OUR PEOPLE
                </h4>
                <p className="text-white/70 text-xs mt-0.5 leading-snug">
                  Inclusive growth through sovereign intelligence
                </p>
              </div>
            </div>

            {/* Pillar 2: OUR PLANET */}
            <div className="flex items-center gap-4 p-3 rounded-2xl hover:bg-white/[0.02] transition-colors">
              <div className="w-14 h-14 rounded-full border border-amber-500/50 bg-amber-500/10 flex items-center justify-center text-amber-400 shrink-0 shadow-[0_0_15px_rgba(245,158,11,0.25)]">
                <svg viewBox="0 0 24 24" className="w-7 h-7 stroke-current" fill="none" strokeWidth="1.75">
                  <circle cx="12" cy="12" r="9" />
                  <ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(-30 12 12)" />
                </svg>
              </div>
              <div>
                <h4 className="text-xs font-mono uppercase tracking-widest text-amber-300 font-bold">
                  OUR PLANET
                </h4>
                <p className="text-white/70 text-xs mt-0.5 leading-snug">
                  A healthier, safer, and more resilient world
                </p>
              </div>
            </div>

            {/* Pillar 3: OUR CULTURE */}
            <div className="flex items-center gap-4 p-3 rounded-2xl hover:bg-white/[0.02] transition-colors">
              <div className="w-14 h-14 rounded-full border border-amber-500/50 bg-amber-500/10 flex items-center justify-center text-amber-400 shrink-0 shadow-[0_0_15px_rgba(245,158,11,0.25)]">
                <svg viewBox="0 0 24 24" className="w-7 h-7 stroke-current" fill="none" strokeWidth="1.75">
                  <path d="M12 2C6.5 2 2 6.5 2 12c0 5 4 9 9 9 1 0 1-1 1-2 0-.5 0-1-.5-1.5C9.5 16 9 14.5 9 13c0-3 2.5-5 5.5-5H18c2 0 4 2 4 4 0 5.5-4.5 10-10 10" />
                  <circle cx="8" cy="8" r="1.5" fill="currentColor" />
                  <circle cx="15" cy="6" r="1.5" fill="currentColor" />
                </svg>
              </div>
              <div>
                <h4 className="text-xs font-mono uppercase tracking-widest text-amber-300 font-bold">
                  OUR CULTURE
                </h4>
                <p className="text-white/70 text-xs mt-0.5 leading-snug">
                  Knowledge, heritage, and ancestral identity preserved
                </p>
              </div>
            </div>

            {/* Pillar 4: OUR FUTURE */}
            <div className="flex items-center gap-4 p-3 rounded-2xl hover:bg-white/[0.02] transition-colors">
              <div className="w-14 h-14 rounded-full border border-amber-500/50 bg-amber-500/10 flex items-center justify-center text-amber-400 shrink-0 shadow-[0_0_15px_rgba(245,158,11,0.25)]">
                <svg viewBox="0 0 24 24" className="w-7 h-7 stroke-current" fill="none" strokeWidth="1.75">
                  <path d="M18.178 8c5.096 0 5.096 8 0 8-2.67 0-4.555-2.474-6.178-5.333C10.377 7.807 8.491 5.333 5.822 5.333c-5.096 0-5.096 8 0 8 2.67 0 4.555-2.474 6.178-5.333C13.623 5.14 15.509 2.667 18.178 2.667" />
                </svg>
              </div>
              <div>
                <h4 className="text-xs font-mono uppercase tracking-widest text-amber-300 font-bold">
                  OUR FUTURE
                </h4>
                <p className="text-white/70 text-xs mt-0.5 leading-snug">
                  Technology governed strictly with human purpose
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. INTERACTIVE DOCUMENTATION HUB SELECTOR */}
        <section className="py-12 px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-7xl mx-auto">
            {/* Tab Navigation Switcher */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10 pb-4 border-b border-amber-500/15">
              <div>
                <span className="text-[11px] font-mono text-amber-400 tracking-[0.2em] uppercase block mb-1">
                  Documentation Hub
                </span>
                <h2 className="text-2xl sm:text-3xl font-display font-bold tracking-tight text-white">
                  MoStar Architecture & Principles
                </h2>
              </div>

              {/* View Switcher Pills */}
              <div className="flex items-center p-1 rounded-2xl bg-black/60 border border-white/10 text-xs font-mono">
                <button
                  onClick={() => setActiveTab('layers')}
                  className={`px-4 py-2 rounded-xl transition-all flex items-center gap-1.5 ${
                    activeTab === 'layers'
                      ? 'bg-amber-500 text-black font-semibold shadow-md'
                      : 'text-white/70 hover:text-white'
                  }`}
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>5-Pillar Blueprint</span>
                </button>
                <button
                  onClick={() => setActiveTab('principles')}
                  className={`px-4 py-2 rounded-xl transition-all flex items-center gap-1.5 ${
                    activeTab === 'principles'
                      ? 'bg-amber-500 text-black font-semibold shadow-md'
                      : 'text-white/70 hover:text-white'
                  }`}
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Principle Papers</span>
                </button>
              </div>
            </div>

            {/* TAB 1: 5-PILLAR BLUEPRINT LAYERS */}
            {activeTab === 'layers' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between text-xs font-mono text-white/50 mb-2">
                  <span>Showing 5 Core Intelligence Layers of the MoStar Grid</span>
                  <Link to="/universe" className="text-amber-400 hover:text-amber-300 flex items-center gap-1">
                    <span>View Constellation</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
                  {INTELLIGENCE_LAYERS.map((layer) => (
                    <div
                      key={layer.id}
                      className="rounded-2xl bg-[#0b101d] border border-amber-500/20 hover:border-amber-400/50 transition-all duration-300 overflow-hidden flex flex-col justify-between group shadow-[0_4px_20px_rgba(0,0,0,0.5)]"
                    >
                      <div>
                        {/* Card Image Header */}
                        <div className="relative h-44 w-full overflow-hidden bg-black/50">
                          <img
                            src={layer.image}
                            alt={layer.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#0b101d] via-transparent to-transparent pointer-events-none" />
                          <span className="absolute top-3 left-3 px-2 py-0.5 rounded bg-black/70 backdrop-blur-md border border-amber-500/30 text-[10px] font-mono text-amber-300">
                            {layer.code}
                          </span>
                          <span className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-[10px] font-mono text-emerald-400 flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                            {layer.status}
                          </span>
                        </div>

                        {/* Card Content */}
                        <div className="p-5">
                          <h3 className="font-display text-lg font-bold text-white group-hover:text-amber-300 transition-colors mb-3">
                            {layer.title}
                          </h3>

                          {/* Bullets with glowing circle icon */}
                          <ul className="space-y-2 text-xs text-white/75 font-sans">
                            {layer.bullets.map((bullet, idx) => (
                              <li key={idx} className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full border border-amber-400 bg-amber-400/20 mt-1 shrink-0" />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Footer Explore Link */}
                      <div className="p-5 pt-0">
                        <div className="pt-3 border-t border-white/5 flex items-center justify-between">
                          <button
                            onClick={() => setSelectedLayer(layer)}
                            className="text-xs font-mono text-amber-400 hover:text-amber-300 inline-flex items-center gap-1 group/btn"
                          >
                            <span>Explore Specs</span>
                            <ArrowRight className="w-3 h-3 group-hover/btn:translate-x-1 transition-transform" />
                          </button>
                          <Link
                            to={layer.docLink}
                            className="text-[11px] font-mono text-white/40 hover:text-white transition-colors"
                          >
                            Details ↗
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 2: CANONICAL PRINCIPLE PAPERS */}
            {activeTab === 'principles' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs font-mono text-white/50 mb-2 gap-2">
                  <span>The Four Published Canonical Governance Principle Papers</span>
                  <span className="text-amber-400/80">MoStar Intelligent Systems Ltd (RC 9753604)</span>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {PRINCIPLES.map((paper, idx) => (
                    <PrinciplePaperCard
                      key={paper.id}
                      paper={paper}
                      number={idx + 1}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* 4. TELEMETRY PROOF METRICS BAND (5-stat bar) */}
        <section className="py-8 px-4 sm:px-6 lg:px-8 border-y border-amber-500/15 bg-black/40 relative z-10">
          <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-5 gap-6 text-center">
            {/* Metric 1 */}
            <div className="flex flex-col items-center justify-center p-2">
              <div className="flex items-center gap-2 mb-1">
                <Cpu className="w-5 h-5 text-amber-400" />
                <span className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  24,797+
                </span>
              </div>
              <span className="text-xs font-mono text-white/60 uppercase tracking-wider">
                Active AI Nodes
              </span>
            </div>

            {/* Metric 2 */}
            <div className="flex flex-col items-center justify-center p-2">
              <div className="flex items-center gap-2 mb-1">
                <Shield className="w-5 h-5 text-amber-400" />
                <span className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  98.9%
                </span>
              </div>
              <span className="text-xs font-mono text-white/60 uppercase tracking-wider">
                Grid Coherence
              </span>
            </div>

            {/* Metric 3 */}
            <div className="flex flex-col items-center justify-center p-2">
              <div className="flex items-center gap-2 mb-1">
                <Globe className="w-5 h-5 text-amber-400" />
                <span className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  47
                </span>
              </div>
              <span className="text-xs font-mono text-white/60 uppercase tracking-wider">
                African Nations Monitored
              </span>
            </div>

            {/* Metric 4 */}
            <div className="flex flex-col items-center justify-center p-2">
              <div className="flex items-center gap-2 mb-1">
                <Users className="w-5 h-5 text-amber-400" />
                <span className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  9
                </span>
              </div>
              <span className="text-xs font-mono text-white/60 uppercase tracking-wider">
                Sovereign Guardians
              </span>
            </div>

            {/* Metric 5 */}
            <div className="col-span-2 md:col-span-1 flex flex-col items-center justify-center p-2">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-6 h-6 rounded-full border border-amber-400 flex items-center justify-center text-amber-400">
                  <span className="text-sm font-serif">100%</span>
                </div>
                <span className="font-display text-sm sm:text-base font-bold text-amber-300 uppercase tracking-wide">
                  Bound
                </span>
              </div>
              <span className="text-xs font-mono text-white/60 uppercase tracking-wider">
                Human Gate Bound
              </span>
            </div>
          </div>
        </section>

        {/* 5. THE MISSION BANNER (African Savannah Sunset) */}
        <section className="relative overflow-hidden py-16 px-4 sm:px-6 lg:px-8 z-10">
          <div className="max-w-7xl mx-auto rounded-3xl overflow-hidden relative border border-amber-500/25 shadow-2xl">
            <img
              src={missionSavannahImg}
              alt="African Savannah Sunset"
              referrerPolicy="no-referrer"
              className="w-full h-[400px] sm:h-[420px] object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-black/85" />

            {/* Content inside Banner */}
            <div className="absolute inset-0 p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-8 z-10">
              {/* Left Quote */}
              <div className="max-w-md space-y-3">
                <blockquote className="font-serif italic text-lg sm:text-xl text-amber-100/95 leading-relaxed">
                  “Our roots give us depth. Our innovation gives us reach. Together, we build what lasts.”
                </blockquote>
                <p className="text-xs font-mono uppercase tracking-widest text-amber-400 font-bold">
                  — The MoStar Axiom
                </p>
              </div>

              {/* Right Mission Card */}
              <div className="max-w-lg space-y-4 bg-black/60 backdrop-blur-md p-6 sm:p-8 rounded-2xl border border-amber-500/30">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-amber-400 block mb-1">
                    THE MISSION
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white leading-tight">
                    A Resilient Africa. <br />
                    A Smarter World.
                  </h3>
                </div>
                <p className="text-white/80 text-xs sm:text-sm leading-relaxed font-light">
                  MoStar exists to ensure that intelligence elevates humanity — rooted in sovereign values, guided by verifiable truth, and bound to human decisions.
                </p>
                <Link
                  to="/join"
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 hover:from-amber-300 hover:to-amber-500 text-black font-semibold text-xs font-mono uppercase tracking-wider shadow-[0_0_15px_rgba(245,158,11,0.4)] transition-all inline-flex items-center gap-2 group"
                >
                  <span>Join the Movement</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 6. TRUSTED GLOBAL PARTNERS BAND */}
        <section className="py-10 px-4 sm:px-6 lg:px-8 border-t border-amber-500/15 bg-[#050810] relative z-10">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-amber-400 font-semibold">
                TRUSTED GLOBAL PARTNERS
              </span>
              <span className="text-xs font-mono text-white/40">
                Cooperative consensus across institutional, scientific, and sovereign entities.
              </span>
            </div>

            <div className="grid grid-cols-4 md:grid-cols-8 gap-4 items-center">
              {GLOBAL_PARTNERS.map((partner) => (
                <div
                  key={partner.name}
                  className="h-12 rounded-xl bg-white/[0.03] border border-white/10 hover:border-amber-500/40 transition-all flex items-center justify-center p-2 group"
                  title={partner.name}
                >
                  <span className="text-xs sm:text-sm font-display font-bold tracking-wider text-white/60 group-hover:text-amber-300 transition-colors">
                    {partner.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Traditional African Geometric Textile Ribbon */}
        <div className="w-full h-7 overflow-hidden relative z-10">
          <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 1200 28">
            <defs>
              <pattern id="africanGeometricPatternDocs" width="40" height="28" patternUnits="userSpaceOnUse">
                <rect width="40" height="28" fill="#78350f" />
                <polygon points="0,0 20,14 0,28" fill="#1c1917" />
                <polygon points="40,0 20,14 40,28" fill="#d97706" />
                <polygon points="20,0 40,14 20,28" fill="#b45309" />
                <polygon points="20,4 28,14 20,24 12,14" fill="#fef3c7" stroke="#92400e" strokeWidth="1" />
                <circle cx="20" cy="14" r="2" fill="#78350f" />
              </pattern>
            </defs>
            <rect width="1200" height="28" fill="url(#africanGeometricPatternDocs)" />
          </svg>
        </div>
      </main>

      {/* DETAILED SPECIFICATION MODAL (when clicking "Explore Specs" on any layer) */}
      <AnimatePresence>
        {selectedLayer && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#0b1020] border border-amber-500/40 rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-[0_0_50px_rgba(245,158,11,0.3)] relative overflow-hidden"
            >
              <button
                onClick={() => setSelectedLayer(null)}
                className="absolute top-5 right-5 p-2 rounded-full bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2 mb-2">
                <span className="px-2.5 py-0.5 rounded bg-amber-500/20 text-amber-300 font-mono text-xs">
                  {selectedLayer.code}
                </span>
                <span className="text-xs font-mono text-emerald-400">
                  Status: {selectedLayer.status}
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mb-4">
                {selectedLayer.title} Specification
              </h3>

              <div className="h-48 w-full rounded-2xl overflow-hidden mb-6 border border-white/10">
                <img
                  src={selectedLayer.image}
                  alt={selectedLayer.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <p className="text-white/80 text-sm leading-relaxed mb-6 font-light">
                {selectedLayer.summary}
              </p>

              <div className="bg-black/50 p-4 rounded-xl border border-white/10 mb-6">
                <h4 className="text-xs font-mono text-amber-400 uppercase tracking-wider mb-2">
                  Key Technical Capabilities
                </h4>
                <div className="grid sm:grid-cols-2 gap-2 text-xs text-white/80">
                  {selectedLayer.bullets.map((b, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-end gap-3">
                <button
                  onClick={() => setSelectedLayer(null)}
                  className="px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white text-xs font-mono tracking-wider transition-all"
                >
                  Close
                </button>
                <Link
                  to={selectedLayer.docLink}
                  onClick={() => setSelectedLayer(null)}
                  className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-semibold text-xs font-mono tracking-wider transition-all flex items-center gap-1.5"
                >
                  <span>Open Deep Dive</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* VISION MODAL */}
      <AnimatePresence>
        {showVisionModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#0b1020] border border-amber-500/40 rounded-3xl max-w-2xl w-full p-8 shadow-[0_0_50px_rgba(245,158,11,0.3)] relative"
            >
              <button
                onClick={() => setShowVisionModal(false)}
                className="absolute top-5 right-5 p-2 rounded-full bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <span className="text-xs font-mono uppercase tracking-[0.2em] text-amber-400 block mb-1">
                SOVEREIGN VISION
              </span>
              <h3 className="font-serif text-3xl font-bold text-white mb-4">
                Intelligence Without Borders
              </h3>

              <p className="text-white/80 text-sm leading-relaxed mb-6 font-light">
                MoStar envisions an Africa that authors its own algorithmic destiny. Rather than passively consuming foreign cognitive pipelines, MoStar harmonizes traditional African philosophical precepts—Ubuntu, custodianship, and communal testimony—with cutting-edge multi-agent reasoning.
              </p>

              <div className="space-y-3 mb-6 font-mono text-xs text-white/70 bg-black/40 p-4 rounded-xl border border-white/10">
                <div className="flex items-center gap-2 text-amber-300">
                  <Sparkles className="w-4 h-4" />
                  <strong>"Models propose. People decide. Guardians bound."</strong>
                </div>
                <p>1. Every answer is tethered to stored and auditable sources.</p>
                <p>2. Corrections never erase; the historical ledger remains inviolate.</p>
                <p>3. Consequential actions demand unambiguous human authorization.</p>
              </div>

              <div className="flex justify-end gap-3">
                <button
                  onClick={() => setShowVisionModal(false)}
                  className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-semibold text-xs font-mono tracking-wider transition-all"
                >
                  Understood
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <Footer />
      <ChatBot />
    </div>
  );
};

export default Docs;
