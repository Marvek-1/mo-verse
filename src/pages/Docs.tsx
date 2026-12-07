import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Play,
  CheckCircle2,
  Sparkles,
  Layers,
  X,
  FileText
} from 'lucide-react';

import { PrinciplePaperCard } from '@/components/docs/PrinciplePaperCard';
import { PRINCIPLES } from '@/data/principles';
import SplitFlapText from '@/components/ui/SplitFlapText';
import { scrollCameraState, resetScrollCameraState } from '@/lib/scrollCamera';
import { useSmoothScroll } from '@/contexts/SmoothScrollContext';

// Image assets
import heroGuardianImg from '@/assets/images/mostar_hero_guardian_1789932026506.jpg';
import reasoningBrainImg from '@/assets/images/mostar_reasoning_brain_1789932038608.jpg';
import geospatialSatImg from '@/assets/images/mostar_geospatial_sat_1789932052173.jpg';
import truthScalesImg from '@/assets/images/mostar_truth_scales_1789932063696.jpg';
import substrateServersImg from '@/assets/images/mostar_neondb_servers_1789932077743.jpg';
import missionSavannahImg from '@/assets/images/mostar_mission_savannah_1789932089269.jpg';
import multiAgentGridImg from '@/assets/images/celestial_african_world_1789917495681.jpg';

import { THE_GRID_REDIRECT_URL, PUBLIC_CONTACT_EMAIL } from '@/config/navigation';

gsap.registerPlugin(ScrollTrigger);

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
    status: 'PILOT',
    image: reasoningBrainImg,
    bullets: [
      'Neural & Symbolic Reasoning',
      'Knowledge-Graph Memory',
      'Explainable Inference Trees',
      'Multi-Model Synthesis'
    ],
    docLink: '/docs/principles/answer-from-what-we-hold',
    summary: 'Multi-model synthesis engine pairing neural inference with symbolic reasoning and knowledge-graph memory. Generates source-linked rationale chains before actions execute.'
  },
  {
    id: 'geospatial-intelligence',
    title: 'Geospatial Intelligence',
    code: 'LYR-02',
    status: 'PILOT',
    image: geospatialSatImg,
    bullets: [
      'Multi-Source Signal Fusion',
      'Space Weather Monitoring',
      'Designed for Use Across Africa',
      'Ground-Truth Human Review'
    ],
    docLink: '/docs/principles/say-what-we-do-not-know',
    summary: 'Environmental sensor feeds, space-weather telemetry, and regional hazard mapping designed for use across Africa with source attribution.'
  },
  {
    id: 'truth-engine',
    title: 'Truth Engine 3.0',
    code: 'LYR-03',
    status: 'PILOT',
    image: truthScalesImg,
    bullets: [
      'Ethical Adjudication Gate',
      'Source-Linked Records',
      'Revision, Not Deletion',
      'Every Decision Recorded'
    ],
    docLink: '/docs/principles/keep-the-record-straight',
    summary: 'Principle 01 and 02 enforcement module. Every factual statement links to a stored record; absence is explicitly asserted rather than fabricated.'
  },
  {
    id: 'knowledge-substrate',
    title: 'Knowledge & Record Substrate',
    code: 'LYR-04',
    status: 'PILOT',
    image: substrateServersImg,
    bullets: [
      'Knowledge-Graph Memory Bridge',
      'Relational Record Store',
      'Provenance Lineage',
      'Human Sign-Off Trails'
    ],
    docLink: '/docs/principles/hold-knowledge-with-consent',
    summary: 'Persistent state repository tracking entity relationships, provenance links, and human-in-the-loop governance records.'
  },
  {
    id: 'multi-agent-grid',
    title: 'The MoStar Agents',
    code: 'LYR-05',
    status: 'PILOT',
    image: multiAgentGridImg,
    bullets: [
      'Ubuntu Multi-Agent Cooperative',
      'Sovereign Functional Roles',
      'Constitutional Safe Bounds',
      'Human Decision Authority'
    ],
    docLink: '/docs/principles/keep-people-in-charge',
    summary: 'Cooperative multi-agent architecture operating under the Ubuntu covenant ("Models propose. People decide."). Ensures human sign-off for all consequential acts.'
  }
];

const BUILT_FOR_AUDIENCES = [
  { name: 'African Union', label: 'African Union' },
  { name: 'Health Agencies', label: 'Health Agencies' },
  { name: 'Ministries of Health', label: 'Ministries' },
  { name: 'NGOs', label: 'NGO Partners' },
  { name: 'Research Institutes', label: 'Research' },
  { name: 'Community Councils', label: 'Communities' },
  { name: 'Language Keepers', label: 'Ibibio Guild' },
  { name: 'Regional Logistics', label: 'Logistics' },
];

export const Docs: React.FC = () => {
  const [selectedLayer, setSelectedLayer] = useState<IntelligenceLayer | null>(null);
  const [showVisionModal, setShowVisionModal] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'layers' | 'principles'>('layers');

  const containerRef = useRef<HTMLDivElement>(null);
  const { isReducedMotion } = useSmoothScroll();

  useEffect(() => {
    return () => {
      resetScrollCameraState();
    };
  }, []);

  useLayoutEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    if (isReducedMotion) {
      resetScrollCameraState();
      return;
    }

    const ctx = gsap.context(() => {
      scrollCameraState.active = true;

      // 1. Continuous forward Three.js camera path with explicit brief holds on Hero and Mission
      const camTl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.75,
          onUpdate: (self) => {
            scrollCameraState.progress = self.progress;
          },
        },
      });

      camTl
        // Hold briefly on Hero statement
        .to(scrollCameraState, {
          x: 0.25,
          y: 0.45,
          z: 21.6,
          lookX: 0,
          lookY: 0.08,
          lookZ: -2,
          intensity: 1.0,
          duration: 1.4,
          ease: 'none',
        })
        // Advance to Chapter 2: Four Pillars
        .to(scrollCameraState, {
          x: -1.35,
          y: 0.8,
          z: 16.4,
          lookX: 0.35,
          lookY: 0,
          lookZ: -2,
          intensity: 0.72,
          duration: 1.4,
          ease: 'power1.inOut',
        })
        // Glide forward through Chapter 3: 5 Core Layers
        .to(scrollCameraState, {
          x: 1.45,
          y: -0.35,
          z: 10.6,
          lookX: -0.25,
          lookY: -0.15,
          lookZ: -2,
          intensity: 0.56,
          duration: 2.0,
          ease: 'power1.inOut',
        })
        // Approach Chapter 4: The Mission
        .to(scrollCameraState, {
          x: -0.35,
          y: 0.12,
          z: 7.4,
          lookX: 0,
          lookY: 0,
          lookZ: -2,
          intensity: 0.92,
          duration: 1.2,
          ease: 'power1.inOut',
        })
        // Hold camera briefly on Mission statement
        .to(scrollCameraState, {
          x: -0.22,
          y: 0.08,
          z: 7.05,
          lookX: 0,
          lookY: 0,
          lookZ: -2,
          intensity: 0.94,
          duration: 1.1,
          ease: 'none',
        })
        // Emerge forward to Chapter 5: Who We Build For
        .to(scrollCameraState, {
          x: 0.75,
          y: -0.4,
          z: 3.6,
          lookX: 0,
          lookY: -0.2,
          lookZ: -3,
          intensity: 0.66,
          duration: 1.4,
          ease: 'power1.inOut',
        })
        // Settle through the center for Chapter 6 / Footer & Enter the Grid
        .to(scrollCameraState, {
          x: 0,
          y: 0,
          z: 1.6,
          lookX: 0,
          lookY: 0,
          lookZ: -4,
          intensity: 0.95,
          duration: 1.0,
          ease: 'power1.out',
        });

      // 2. Hero line-by-line mount reveal + outgoing recede on scroll
      const heroLines = root.querySelectorAll('#hero [data-line-reveal]');
      if (heroLines.length) {
        gsap.fromTo(
          heroLines,
          { opacity: 0, y: 22 },
          { opacity: 1, y: 0, duration: 0.68, stagger: 0.09, ease: 'power3.out', clearProps: 'transform' }
        );
      }

      const heroStage = root.querySelector('#hero [data-chapter-stage]');
      if (heroStage) {
        gsap.to(heroStage, {
          opacity: 0.14,
          z: -165,
          y: -32,
          scale: 0.93,
          ease: 'power2.in',
          scrollTrigger: {
            trigger: '#hero',
            start: 'bottom 78%',
            end: 'bottom top',
            scrub: 0.75,
          },
        });
      }

      // 3. Subsequent chapter depth transitions + line-by-line reveals + staggered depth items
      const chapters = gsap.utils.toArray<HTMLElement>('[data-chapter]:not(#hero)', root);
      chapters.forEach((chapter) => {
        const stage = chapter.querySelector<HTMLElement>('[data-chapter-stage]');
        if (stage) {
          gsap.fromTo(
            stage,
            { opacity: 0.12, z: -135, y: 44, scale: 0.94 },
            {
              opacity: 1,
              z: 0,
              y: 0,
              scale: 1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: chapter,
                start: 'top 92%',
                end: 'top 38%',
                scrub: 0.75,
              },
            }
          );

          gsap.to(stage, {
            opacity: 0.16,
            z: -165,
            y: -34,
            scale: 0.93,
            ease: 'power2.in',
            scrollTrigger: {
              trigger: chapter,
              start: 'bottom 68%',
              end: 'bottom top',
              scrub: 0.75,
            },
          });
        }

        const lines = chapter.querySelectorAll<HTMLElement>('[data-line-reveal]');
        if (lines.length) {
          gsap.fromTo(
            lines,
            { opacity: 0, y: 24 },
            {
              opacity: 1,
              y: 0,
              duration: 0.65,
              stagger: 0.09,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: chapter,
                start: 'top 76%',
                once: true,
              },
            }
          );
        }

        const depthItems = chapter.querySelectorAll<HTMLElement>('[data-depth-item]');
        if (depthItems.length) {
          gsap.fromTo(
            depthItems,
            { opacity: 0, z: -105, y: 38, scale: 0.93 },
            {
              opacity: 1,
              z: 0,
              y: 0,
              scale: 1,
              duration: 0.72,
              stagger: 0.11,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: chapter,
                start: 'top 72%',
                once: true,
              },
            }
          );
        }
      });

      ScrollTrigger.refresh();
    }, root);

    return () => {
      ctx.revert();
      resetScrollCameraState();
    };
  }, [isReducedMotion]);

  // Animate newly switched tab items into depth smoothly
  useEffect(() => {
    const root = containerRef.current;
    if (!root || isReducedMotion) return;
    const items = root.querySelectorAll<HTMLElement>('#layers [data-depth-item]');
    if (!items.length) return;
    gsap.fromTo(
      items,
      { opacity: 0, z: -80, y: 28, scale: 0.95 },
      { opacity: 1, z: 0, y: 0, scale: 1, duration: 0.55, stagger: 0.08, ease: 'power3.out' }
    );
  }, [activeTab, isReducedMotion]);

  return (
    <div
      ref={containerRef}
      className="flex-1 flex flex-col w-full font-sans selection:bg-[#F5C518]/30 selection:text-[#F5C518] pt-20 sm:pt-24 [perspective:1200px]"
    >
      {/* CHAPTER 1: HERO (1.28x viewport for brief statement hold) */}
      <section
        id="hero"
        data-chapter
        className="relative min-h-[108vh] lg:min-h-[128vh] px-4 sm:px-6 lg:px-8 [perspective:1200px]"
      >
        <div
          data-chapter-stage
          className="lg:sticky lg:top-24 min-h-[calc(100vh-6rem)] flex items-center py-8 lg:py-12 [transform-style:preserve-3d]"
        >
          <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: Heading, Narrative & CTAs */}
            <div className="lg:col-span-6 z-10">
              <div className="p-6 sm:p-8 rounded-2xl bg-[#070b14]/78 border border-white/10 backdrop-blur-md space-y-6">
                <div className="space-y-3">
                  <span
                    data-line-reveal
                    className="text-[11px] sm:text-xs font-mono font-semibold uppercase tracking-[0.22em] text-[#F5C518] block"
                  >
                    Africa Rooted · Globally Impactful
                  </span>

                  <h1 className="flex flex-col items-start gap-2 m-0" aria-label="Intelligence Without Borders">
                    <SplitFlapText
                      text="INTELLIGENCE"
                      fontSize={36}
                      padTo={12}
                      tileRadius={6}
                      tileColor="#0f172a"
                      textColor="#F5C518"
                      flipDuration={0.07}
                      flipsPerChar={3}
                      loop={false}
                    />
                    <SplitFlapText
                      text="WITHOUT BORDERS"
                      fontSize={36}
                      padTo={15}
                      tileRadius={6}
                      tileColor="#0f172a"
                      textColor="#f8fafc"
                      flipDuration={0.07}
                      flipsPerChar={3}
                      loop={false}
                    />
                  </h1>
                </div>

                <p
                  data-line-reveal
                  className="text-slate-100 text-base sm:text-lg leading-relaxed max-w-xl"
                >
                  The MoStar Intelligent System — a sovereign, transparent, and governed network of intelligence systems, built on truth, designed for people, and engineered for a better tomorrow.
                </p>

                <div data-line-reveal className="flex flex-wrap items-center gap-3.5 pt-1">
                  <a
                    href={THE_GRID_REDIRECT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3.5 rounded-full bg-[#F5C518] hover:bg-white text-[#070b14] font-semibold text-sm tracking-wide shadow-[0_0_22px_rgba(245,197,24,0.35)] transition-colors inline-flex items-center gap-2 group"
                  >
                    <span>Enter the Grid</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </a>

                  <button
                    type="button"
                    onClick={() => setShowVisionModal(true)}
                    className="px-6 py-3.5 rounded-full bg-[#0d1424]/90 hover:bg-[#141E30] border border-[#F5C518]/45 text-[#F5C518] hover:text-white font-medium text-sm tracking-wide transition-colors inline-flex items-center gap-2.5 cursor-pointer"
                  >
                    <span className="w-5 h-5 rounded-full border border-current flex items-center justify-center">
                      <Play className="w-2.5 h-2.5 fill-current ml-0.5" />
                    </span>
                    <span>Explore Our Vision</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Right Column: Portrait Guardian Artwork (borderless editorial frame) */}
            <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
              <div className="relative w-full max-w-lg lg:max-w-xl rounded-2xl overflow-hidden bg-[#070b14] shadow-[0_24px_60px_rgba(0,0,0,0.65)] group">
                <img
                  src={heroGuardianImg}
                  alt="MoStar Guardian - Africa Rooted Sovereign Intelligence"
                  referrerPolicy="no-referrer"
                  className="w-full h-[380px] sm:h-[480px] object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#070b14] via-transparent to-black/50 pointer-events-none" />

                <div className="absolute top-5 right-5 text-right font-serif pointer-events-none select-none bg-[#070b14]/70 backdrop-blur-sm px-3.5 py-2.5 rounded-xl border border-[#F5C518]/20">
                  <p className="text-xs sm:text-sm font-semibold tracking-[0.22em] text-[#F5C518] leading-relaxed uppercase">
                    OUR PEOPLE <br />
                    OUR PLANET <br />
                    OUR INTELLIGENCE <br />
                    <span className="text-amber-100 font-sans text-[10px] tracking-[0.28em]">A BRIGHTER TOMORROW</span>
                  </p>
                </div>

                <div className="absolute bottom-4 left-4 right-4 px-4 py-3 rounded-xl bg-[#070b14]/88 backdrop-blur-md border border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                  <span className="text-[#F5C518]">Sovereign Substrate Pilot</span>
                  <span className="text-slate-200">Afro-Futurist Cognitive Architecture</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER 2: FOUR PILLARS (~1.05x viewport) */}
      <section
        id="pillars"
        data-chapter
        className="relative z-10 min-h-[95vh] lg:min-h-[108vh] flex items-center py-20 px-4 sm:px-6 lg:px-8 [perspective:1200px]"
      >
        <div
          data-chapter-stage
          className="max-w-7xl mx-auto w-full space-y-12 [transform-style:preserve-3d]"
        >
          <div className="space-y-4 border-b border-white/15 pb-8">
            <span
              data-line-reveal
              className="text-[11px] font-mono uppercase tracking-[0.24em] text-[#F5C518] block"
            >
              Chapter 02 · Constitutional Grounding
            </span>
            <h2 className="m-0">
              <SplitFlapText
                text="FOUR PILLARS"
                fontSize={34}
                padTo={12}
                tileRadius={6}
                tileColor="#0f172a"
                textColor="#F5C518"
                flipDuration={0.07}
                flipsPerChar={3}
                loop={false}
                flipOnEnter
              />
            </h2>
            <p
              data-line-reveal
              className="text-slate-200 text-sm sm:text-base max-w-2xl leading-relaxed"
            >
              Every system component answers to four commitments anchored in sovereign stewardship, cultural continuity, and accountable human governance.
            </p>
          </div>

          <div
            data-depth-group
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 [transform-style:preserve-3d]"
          >
            {/* Pillar 1: OUR PEOPLE */}
            <div data-depth-item className="flex flex-col gap-4 pt-4 border-t border-[#F5C518]/30">
              <div className="w-14 h-14 rounded-full border border-[#F5C518]/50 bg-[#0d1424]/80 flex items-center justify-center text-[#F5C518] shrink-0">
                <svg viewBox="0 0 24 24" className="w-7 h-7 stroke-current" fill="none" strokeWidth="1.75">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.93 4.93l2.12 2.12M16.95 16.95l2.12 2.12M4.93 19.07l2.12-2.12M16.95 7.05l2.12-2.12" />
                </svg>
              </div>
              <div>
                <h3 className="text-sm font-mono uppercase tracking-widest text-[#F5C518] font-bold">
                  OUR PEOPLE
                </h3>
                <p className="text-slate-200 text-sm mt-2 leading-relaxed">
                  Inclusive growth through sovereign intelligence
                </p>
              </div>
            </div>

            {/* Pillar 2: OUR PLANET */}
            <div data-depth-item className="flex flex-col gap-4 pt-4 border-t border-[#F5C518]/30">
              <div className="w-14 h-14 rounded-full border border-[#F5C518]/50 bg-[#0d1424]/80 flex items-center justify-center text-[#F5C518] shrink-0">
                <svg viewBox="0 0 24 24" className="w-7 h-7 stroke-current" fill="none" strokeWidth="1.75">
                  <circle cx="12" cy="12" r="9" />
                  <ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(-30 12 12)" />
                </svg>
              </div>
              <div>
                <h3 className="text-sm font-mono uppercase tracking-widest text-[#F5C518] font-bold">
                  OUR PLANET
                </h3>
                <p className="text-slate-200 text-sm mt-2 leading-relaxed">
                  A healthier, safer, and more resilient world
                </p>
              </div>
            </div>

            {/* Pillar 3: OUR CULTURE */}
            <div data-depth-item className="flex flex-col gap-4 pt-4 border-t border-[#F5C518]/30">
              <div className="w-14 h-14 rounded-full border border-[#F5C518]/50 bg-[#0d1424]/80 flex items-center justify-center text-[#F5C518] shrink-0">
                <svg viewBox="0 0 24 24" className="w-7 h-7 stroke-current" fill="none" strokeWidth="1.75">
                  <path d="M12 2C6.5 2 2 6.5 2 12c0 5 4 9 9 9 1 0 1-1 1-2 0-.5 0-1-.5-1.5C9.5 16 9 14.5 9 13c0-3 2.5-5 5.5-5H18c2 0 4 2 4 4 0 5.5-4.5 10-10 10" />
                  <circle cx="8" cy="8" r="1.5" fill="currentColor" />
                  <circle cx="15" cy="6" r="1.5" fill="currentColor" />
                </svg>
              </div>
              <div>
                <h3 className="text-sm font-mono uppercase tracking-widest text-[#F5C518] font-bold">
                  OUR CULTURE
                </h3>
                <p className="text-slate-200 text-sm mt-2 leading-relaxed">
                  Knowledge, heritage, and ancestral identity preserved
                </p>
              </div>
            </div>

            {/* Pillar 4: OUR FUTURE */}
            <div data-depth-item className="flex flex-col gap-4 pt-4 border-t border-[#F5C518]/30">
              <div className="w-14 h-14 rounded-full border border-[#F5C518]/50 bg-[#0d1424]/80 flex items-center justify-center text-[#F5C518] shrink-0">
                <svg viewBox="0 0 24 24" className="w-7 h-7 stroke-current" fill="none" strokeWidth="1.75">
                  <path d="M18.178 8c5.096 0 5.096 8 0 8-2.67 0-4.555-2.474-6.178-5.333C10.377 7.807 8.491 5.333 5.822 5.333c-5.096 0-5.096 8 0 8 2.67 0 4.555-2.474 6.178-5.333C13.623 5.14 15.509 2.667 18.178 2.667" />
                </svg>
              </div>
              <div>
                <h3 className="text-sm font-mono uppercase tracking-widest text-[#F5C518] font-bold">
                  OUR FUTURE
                </h3>
                <p className="text-slate-200 text-sm mt-2 leading-relaxed">
                  Technology governed strictly with human purpose
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER 3: FIVE CORE LAYERS & PRINCIPLE PAPERS HUB (~1.35x viewport, borderless Lusion style) */}
      <section
        id="layers"
        data-chapter
        className="relative z-10 min-h-[120vh] lg:min-h-[138vh] flex items-center py-20 px-4 sm:px-6 lg:px-8 scroll-mt-24 [perspective:1200px]"
      >
        <div
          data-chapter-stage
          className="max-w-7xl mx-auto w-full [transform-style:preserve-3d]"
        >
          {/* Header + View Switcher */}
          <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-6 mb-12 pb-6 border-b border-white/15">
            <div className="space-y-3">
              <span
                data-line-reveal
                className="text-[11px] font-mono text-[#F5C518] tracking-[0.22em] uppercase block"
              >
                Chapter 03 · Core Architecture
              </span>
              <h2 className="m-0">
                <SplitFlapText
                  key={activeTab}
                  text={activeTab === 'layers' ? '5 CORE LAYERS' : 'PRINCIPLE PAPERS'}
                  fontSize={32}
                  padTo={16}
                  tileRadius={6}
                  tileColor="#0f172a"
                  textColor="#F5C518"
                  flipDuration={0.07}
                  flipsPerChar={3}
                  loop={false}
                  flipOnEnter
                />
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
              <button
                type="button"
                onClick={() => setActiveTab('layers')}
                className={`px-4 py-2 rounded-full transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 ${
                  activeTab === 'layers'
                    ? 'bg-[#F5C518] text-[#070b14] font-bold'
                    : 'bg-[#0d1424]/90 text-[#F5C518] hover:text-white border border-[#F5C518]/30'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>5 Core Layers</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('principles')}
                className={`px-4 py-2 rounded-full transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 ${
                  activeTab === 'principles'
                    ? 'bg-[#F5C518] text-[#070b14] font-bold'
                    : 'bg-[#0d1424]/90 text-[#F5C518] hover:text-white border border-[#F5C518]/30'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Principle Papers</span>
              </button>
            </div>
          </div>

          {/* TAB 1: 5 CORE LAYERS (Borderless Lusion-style: Images + Unboxed Details only) */}
          {activeTab === 'layers' && (
            <div className="space-y-8">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-300">
                <span data-line-reveal>Showing 5 Core Intelligence Layers of the MoStar Grid</span>
                <Link
                  to="/docs/principles"
                  className="text-[#F5C518] hover:text-white flex items-center gap-1 transition-colors"
                >
                  <span>All Principle Papers</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>

              <div
                data-depth-group
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-14 [transform-style:preserve-3d]"
              >
                {INTELLIGENCE_LAYERS.map((layer, index) => (
                  <article
                    key={layer.id}
                    data-depth-item
                    className={`group flex flex-col justify-between ${
                      index % 3 === 1 ? 'lg:translate-y-6' : ''
                    }`}
                  >
                    <div>
                      {/* Clean Borderless Media Plate (no enclosing card shell or pill badges) */}
                      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#070b14] mb-5">
                        <img
                          src={layer.image}
                          alt={layer.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#070b14]/85 via-transparent to-transparent pointer-events-none" />
                      </div>

                      {/* Unboxed Typographic Details */}
                      <div className="space-y-3">
                        <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-[#F5C518]">
                          <span>{layer.code}</span>
                          <span aria-hidden="true">·</span>
                          <span className="text-slate-300">{layer.status}</span>
                        </div>

                        <h3 className="font-display text-2xl font-bold text-white group-hover:text-[#F5C518] transition-colors">
                          {layer.title}
                        </h3>

                        <ul className="space-y-2 text-xs sm:text-sm text-slate-200 font-sans pt-1">
                          {layer.bullets.map((bullet, idx) => (
                            <li
                              key={idx}
                              className="py-1.5 border-b border-white/10 last:border-b-0 text-slate-200"
                            >
                              {bullet}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Clean Inline Actions */}
                    <div className="pt-5 mt-4 border-t border-white/15 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => setSelectedLayer(layer)}
                        className="text-xs font-mono text-[#F5C518] hover:text-white inline-flex items-center gap-1.5 group/btn cursor-pointer transition-colors"
                      >
                        <span>Explore Specs</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                      </button>
                      <Link
                        to={layer.docLink}
                        className="text-xs font-mono text-slate-200 hover:text-[#F5C518] transition-colors"
                      >
                        Paper ↗
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: CANONICAL PRINCIPLE PAPERS */}
          {activeTab === 'principles' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs font-mono text-slate-300 mb-2 gap-2">
                <span>Published Canonical Governance Principle Papers</span>
                <span className="text-[#F5C518]">MoStar Intelligent Systems Ltd (RC 9753604)</span>
              </div>

              <div
                data-depth-group
                className="grid md:grid-cols-2 gap-6 [transform-style:preserve-3d]"
              >
                {PRINCIPLES.map((paper, idx) => (
                  <div key={paper.id} data-depth-item>
                    <PrinciplePaperCard paper={paper} number={idx + 1} />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* CHAPTER 4: THE MISSION (#mission — 1.28x viewport for brief camera hold) */}
      <section
        id="mission"
        data-chapter
        className="relative overflow-x-clip min-h-[108vh] lg:min-h-[128vh] px-4 sm:px-6 lg:px-8 z-10 scroll-mt-24 [perspective:1200px]"
      >
        <div
          data-chapter-stage
          className="lg:sticky lg:top-24 min-h-[calc(100vh-6rem)] flex items-center py-10 [transform-style:preserve-3d]"
        >
          <div className="max-w-7xl mx-auto w-full rounded-3xl overflow-hidden relative border border-[#F5C518]/25 shadow-2xl min-h-[460px] flex items-center">
            <img
              src={missionSavannahImg}
              alt="African Savannah Sunset"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#070b14]/92 via-[#070b14]/72 to-[#070b14]/88" />

            <div className="relative z-10 w-full p-6 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-10">
              {/* Left Quote */}
              <div className="max-w-md space-y-4">
                <blockquote
                  data-line-reveal
                  className="font-serif italic text-xl sm:text-2xl text-amber-100 leading-relaxed"
                >
                  “Our roots give us depth. Our innovation gives us reach. Together, we build what lasts.”
                </blockquote>
                <p
                  data-line-reveal
                  className="text-xs font-mono uppercase tracking-widest text-[#F5C518] font-bold"
                >
                  — The MoStar Axiom
                </p>
              </div>

              {/* Right Mission Content */}
              <div className="max-w-lg w-full space-y-5 bg-[#070b14]/88 backdrop-blur-md p-6 sm:p-8 rounded-2xl border border-[#F5C518]/30 shadow-xl">
                <div className="space-y-3">
                  <span
                    data-line-reveal
                    className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#F5C518] block"
                  >
                    Chapter 04 · Sovereignty & Purpose
                  </span>
                  <h2 className="m-0">
                    <SplitFlapText
                      text="THE MISSION"
                      fontSize={28}
                      padTo={11}
                      tileRadius={6}
                      tileColor="#0f172a"
                      textColor="#F5C518"
                      flipDuration={0.07}
                      flipsPerChar={3}
                      loop={false}
                      flipOnEnter
                    />
                  </h2>
                  <p
                    data-line-reveal
                    className="font-serif text-xl sm:text-2xl font-bold text-white leading-tight pt-1"
                  >
                    A Resilient Africa. <br />
                    A Smarter World.
                  </p>
                </div>
                <p
                  data-line-reveal
                  className="text-slate-200 text-xs sm:text-sm leading-relaxed"
                >
                  MoStar exists to ensure that intelligence elevates humanity — rooted in sovereign values, guided by verifiable truth, and bound to human decisions.
                </p>
                <div data-line-reveal className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    to="/docs/principles"
                    className="px-5 py-3 rounded-full bg-[#F5C518] hover:bg-white text-[#070b14] font-semibold text-xs font-mono uppercase tracking-wider transition-colors inline-flex items-center gap-2 group"
                  >
                    <span>Read Principle Papers</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                  <a
                    href={`mailto:${PUBLIC_CONTACT_EMAIL}`}
                    className="px-5 py-3 rounded-full bg-[#0d1424]/90 hover:bg-[#141E30] border border-[#F5C518]/35 text-[#F5C518] hover:text-white text-xs font-mono uppercase tracking-wider transition-colors"
                  >
                    Contact Us
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER 5: WHO WE BUILD FOR (~1.05x viewport) */}
      <section
        id="who-we-build-for"
        data-chapter
        className="relative z-10 min-h-[92vh] lg:min-h-[105vh] flex items-center py-20 px-4 sm:px-6 lg:px-8 scroll-mt-24 [perspective:1200px]"
      >
        <div
          data-chapter-stage
          className="max-w-7xl mx-auto w-full space-y-12 [transform-style:preserve-3d]"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/15 pb-8">
            <div className="space-y-3">
              <span
                data-line-reveal
                className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#F5C518] block"
              >
                Chapter 05 · Institutional Stewardship
              </span>
              <h2 className="m-0">
                <SplitFlapText
                  text="WHO WE BUILD FOR"
                  fontSize={30}
                  padTo={16}
                  tileRadius={6}
                  tileColor="#0f172a"
                  textColor="#F5C518"
                  flipDuration={0.07}
                  flipsPerChar={3}
                  loop={false}
                  flipOnEnter
                />
              </h2>
            </div>

            <span
              data-line-reveal
              className="text-xs sm:text-sm font-mono text-slate-300 max-w-md"
            >
              Cooperative consensus across institutional, scientific, and sovereign entities.
            </span>
          </div>

          <div
            data-depth-group
            className="grid grid-cols-2 sm:grid-cols-4 gap-x-8 gap-y-8 [transform-style:preserve-3d]"
          >
            {BUILT_FOR_AUDIENCES.map((audience, idx) => (
              <div
                key={audience.name}
                data-depth-item
                className="pb-4 border-b border-white/15 hover:border-[#F5C518] transition-colors flex flex-col gap-1 group"
                title={audience.name}
              >
                <span className="text-[10px] font-mono text-slate-400 tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="text-sm sm:text-base font-display font-bold tracking-wide text-slate-100 group-hover:text-[#F5C518] transition-colors">
                  {audience.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RESERVED PREVIEW GALLERY SECTION ABOVE FOOTER (Kept empty per launch directive) */}
      <section
        id="preview"
        aria-label="Screenshot preview gallery (reserved)"
        data-gallery-reserved="true"
        className="relative z-10 scroll-mt-24 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8"
      />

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

      {/* DETAILED SPECIFICATION MODAL (when clicking "Explore Specs" on any layer) */}
      <AnimatePresence>
        {selectedLayer && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#0b1020] border border-[#F5C518]/35 rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-[0_0_50px_rgba(245,197,24,0.25)] relative overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setSelectedLayer(null)}
                className="absolute top-5 right-5 p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-200 hover:text-white transition-colors cursor-pointer"
                aria-label="Close specification modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2 text-xs font-mono mb-2">
                <span className="text-[#F5C518]">{selectedLayer.code}</span>
                <span className="text-white/30" aria-hidden="true">·</span>
                <span className="text-slate-300">Status: {selectedLayer.status}</span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mb-4">
                {selectedLayer.title} Specification
              </h3>

              <div className="h-48 w-full rounded-2xl overflow-hidden mb-6">
                <img
                  src={selectedLayer.image}
                  alt={selectedLayer.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <p className="text-slate-200 text-sm leading-relaxed mb-6">
                {selectedLayer.summary}
              </p>

              <div className="bg-black/45 p-4 rounded-xl border border-white/10 mb-6">
                <h4 className="text-xs font-mono text-[#F5C518] uppercase tracking-wider mb-2">
                  Key Technical Capabilities
                </h4>
                <div className="grid sm:grid-cols-2 gap-2 text-xs text-slate-200">
                  {selectedLayer.bullets.map((b, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#F5C518] shrink-0" />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedLayer(null)}
                  className="px-5 py-2.5 rounded-full bg-white/5 hover:bg-white/10 text-white text-xs font-mono tracking-wider transition-colors cursor-pointer"
                >
                  Close
                </button>
                <Link
                  to={selectedLayer.docLink}
                  onClick={() => setSelectedLayer(null)}
                  className="px-5 py-2.5 rounded-full bg-[#F5C518] hover:bg-white text-[#070b14] font-semibold text-xs font-mono tracking-wider transition-colors flex items-center gap-1.5"
                >
                  <span>Open Principle Paper</span>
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
              className="bg-[#0b1020] border border-[#F5C518]/35 rounded-3xl max-w-2xl w-full p-8 shadow-[0_0_50px_rgba(245,197,24,0.25)] relative"
            >
              <button
                type="button"
                onClick={() => setShowVisionModal(false)}
                className="absolute top-5 right-5 p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-200 hover:text-white transition-colors cursor-pointer"
                aria-label="Close vision modal"
              >
                <X className="w-5 h-5" />
              </button>

              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#F5C518] block mb-1">
                SOVEREIGN VISION
              </span>
              <h3 className="font-serif text-3xl font-bold text-white mb-4">
                Intelligence Without Borders
              </h3>

              <p className="text-slate-200 text-sm leading-relaxed mb-6">
                MoStar envisions an Africa that authors its own algorithmic destiny. Rather than passively consuming foreign cognitive pipelines, MoStar harmonizes traditional African philosophical precepts—Ubuntu, custodianship, and communal testimony—with cutting-edge multi-agent reasoning.
              </p>

              <div className="space-y-3 mb-6 font-mono text-xs text-slate-200 bg-black/40 p-4 rounded-xl border border-white/10">
                <div className="flex items-center gap-2 text-[#F5C518]">
                  <Sparkles className="w-4 h-4" />
                  <strong>"Models propose. People decide. Guardians bound."</strong>
                </div>
                <p>1. Every answer is tethered to stored and auditable sources.</p>
                <p>2. Corrections never erase; the historical ledger remains inviolate.</p>
                <p>3. Consequential actions demand unambiguous human authorization.</p>
              </div>

              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowVisionModal(false)}
                  className="px-6 py-2.5 rounded-full bg-[#F5C518] hover:bg-white text-[#070b14] font-semibold text-xs font-mono tracking-wider transition-colors cursor-pointer"
                >
                  Understood
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Docs;
