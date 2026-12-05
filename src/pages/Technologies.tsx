import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Network, Flame, Shield, Zap, Globe, RotateCw, CheckCircle2, ArrowRight } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ChatBot from '@/components/ChatBot';
import BackgroundField from '@/components/BackgroundField';
import BlinkingSquares from '@/components/BlinkingSquares';
import FlipCard from '@/components/ui/FlipCard';
import SplitFlapText from '@/components/ui/SplitFlapText';
import MoStarSigilRelic from '@/components/MoStarSigilRelic';

interface Technology {
  id: string;
  name: string;
  tagline: string;
  description: string;
  status: string;
  sigilType: 'engineering' | 'consultancy' | 'ip' | 'compliance';
  year: number;
  image: string;
  specs: string[];
}

const technologies: Technology[] = [
  {
    id: 'mntrk',
    name: 'MNTRK',
    tagline: 'Vector Biosurveillance Grid',
    description:
      'An intelligent biosurveillance platform tracking rodent vector movement using hybrid IoT and AI grid signals. Integrated with MoStar Grid for predictive outbreak control and environmental correlation analytics.',
    status: 'Operational',
    sigilType: 'compliance',
    year: 2023,
    image: '/images/eco-monitoring.png',
    specs: ['IoT Signal Ingestion', 'Epidemic Early Warning', 'MoStar Grid Sync'],
  },
  {
    id: 'deepcal',
    name: 'DeepCAL',
    tagline: 'Adaptive Logistics Suite',
    description:
      'Deep Contextual Adaptive Logistics — a hybrid intelligence engine coordinating distributed assets in real time. Merges Reinforcement Learning, Supply Chain Optimization, and Predictive Routing.',
    status: 'Active',
    sigilType: 'engineering',
    year: 2024,
    image: '/images/eco-processing.png',
    specs: ['Reinforcement Learning', 'Supply Chain Prepositioning', 'Sovereign Route Mapping'],
  },
  {
    id: 'flameborn',
    name: 'FlameBorn',
    tagline: 'AI Tokenization Layer',
    description:
      'FlameBorn enables digital asset tokenization for AI behaviors, establishing identity and provenance in synthetic cognition. Integrated with MoStar Oracle for proof-of-reason.',
    status: 'Deployed',
    sigilType: 'ip',
    year: 2024,
    image: '/images/flameborn-logo.png',
    specs: ['FLB Asset Tokenization', 'SANKOFA Attestation', 'Behavioral Proof-of-Reason'],
  },
  {
    id: 'radxflb',
    name: 'RAD-X FLB',
    tagline: 'Radiometric Analysis Engine',
    description:
      'An experimental fusion platform connecting radiometric environmental inputs to adaptive neural fields. Enables anomaly prediction for climate-linked biological events.',
    status: 'Research',
    sigilType: 'engineering',
    year: 2023,
    image: '/images/radx.png',
    specs: ['Radiometric Sensor Mesh', 'Adaptive Neural Fields', 'Pathogen Climate Linkage'],
  },
  {
    id: 'tsatsefly',
    name: 'TsaTse Fly',
    tagline: 'Micro-Surveillance Mesh AI',
    description:
      'A miniaturized surveillance AI designed for vector tracking, low-power mesh networking, and intelligent pathogen signal analysis operating autonomously.',
    status: 'Active',
    sigilType: 'consultancy',
    year: 2024,
    image: '/images/tsatsefly.png',
    specs: ['Low-Power Mesh Protocol', 'Autonomous Signal Filtering', 'Vector Pathogen Analysis'],
  },
  {
    id: 'mogrid',
    name: 'MoStar Grid',
    tagline: 'Multi-Model Decision Fabric',
    description:
      'The cognitive substrate of MoStar Intelligent Systems. MoStar Grid orchestrates decision routing, grid intelligence, and adaptive diagnostics across all AI nodes using a hybrid core.',
    status: 'Core System',
    sigilType: 'engineering',
    year: 2025,
    image: '/images/mostargrid.png',
    specs: ['Multi-Model Orchestration', 'Distributed Mesh Terminal', 'Covenant Consensus Gate'],
  },
];

const Technologies: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-[#141E30] bg-navy-mirage-canvas text-white relative overflow-x-hidden">
      {/* Background Technology Vault Atmosphere (Distant server monolith traces + feathered right energy field) */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <BackgroundField opacity={0.16} fadeMask={false} color="#38bdf8" className="h-full w-full absolute inset-0" />
        <BlinkingSquares
          squareSize={14}
          gap={4}
          color="#d7b56d"
          maxOpacity={0.18}
          minOpacity={0.02}
          twinkleProbability={0.02}
          twinkleSpeed={0.02}
          fadeMask={false}
          className="absolute inset-0 opacity-60"
        />
        <div className="absolute inset-0 bg-radial-gradient from-[#1e3352]/35 via-[#141E30]/85 to-[#0c1522]" />
        <div className="absolute inset-0 bg-cyber-grid bg-[length:36px_36px] opacity-10" />

        {/* Feathered Right-Side Energy Field */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-[#38bdf8]/10 via-[#d7b56d]/5 to-transparent blur-3xl pointer-events-none" />
      </div>

      <Navbar />

      <main className="flex-1 text-white px-4 sm:px-6 lg:px-8 py-12 pt-32 relative z-10 max-w-7xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full"
        >
          {/* Header */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#141E30] to-[#35577D] border border-[#35577D]/60 text-[#CBD5E1] font-mono text-xs uppercase tracking-[2.5px] mb-3 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              TECHNOLOGY VAULT · SYSTEMS MATRIX
            </div>

            <h1 className="text-4xl sm:text-5xl font-display font-bold tracking-tight text-white mb-3">
              Cognitive <span className="bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-400 text-gradient">Infrastructure</span>
            </h1>

            {/* SplitFlap Header */}
            <div className="my-5 flex justify-center overflow-x-auto py-1">
              <SplitFlapText
                words={[
                  'MOGRID DECISION MESH',
                  'MNTRK BIOSURVEILLANCE',
                  'DEEPCAL LOGISTICS',
                  'FLAMEBORN TOKEN LAYER',
                  'RAD-X RADIOMETRICS'
                ]}
                fontSize={20}
                tileRadius={5}
                tileColor="#141E30"
                textColor="#f2d993"
                flipDuration={0.12}
                cycleDelay={2800}
                padTo={22}
              />
            </div>

            <p className="text-xs sm:text-sm text-[#94A3B8] max-w-2xl mx-auto leading-relaxed font-sans">
              Operational technological dossiers stored within MoStar sovereign infrastructure. Inspect system specifications, proof of reason, and deployment bounds.
            </p>
          </div>

          {/* Interactive Flip Dossier Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
            {technologies.map((tech) => {
              // Status Pill Style
              const statusStyle =
                tech.status === 'Operational' || tech.status === 'Active'
                  ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                  : tech.status === 'Deployed' || tech.status === 'Core System'
                  ? 'bg-amber-400/15 border-amber-400/40 text-amber-300'
                  : 'bg-[#38BDF8]/15 border-[#38BDF8]/40 text-[#38BDF8]';

              // FRONT OF DOSSIER CARD
              const frontContent = (
                <div className="relative w-full h-full flex flex-col justify-between p-5 bg-gradient-to-b from-[#141E30]/95 via-[#0A101D]/95 to-[#141E30]/95 rounded-2xl border border-[#35577D]/60 overflow-hidden shadow-2xl group hover:border-amber-400/70 transition-all duration-300">
                  {/* Top Hardware Header Bar */}
                  <div className="relative z-10 flex items-center justify-between pb-2 border-b border-[#35577D]/30">
                    <span className="px-2.5 py-1 rounded-md bg-[#080d1a]/90 border border-[#35577D]/60 text-[10px] font-mono font-bold text-[#CBD5E1] shadow-md backdrop-blur-md">
                      EST. {tech.year}
                    </span>
                    <span className={`px-2.5 py-1 rounded-md text-[10px] font-mono font-bold uppercase border backdrop-blur-md shadow-md ${statusStyle}`}>
                      {tech.status}
                    </span>
                  </div>

                  {/* High Exposure 3D Relic Sigil in Center */}
                  <div className="relative z-10 my-auto text-center py-4 flex flex-col items-center">
                    <div className="relative mb-3">
                      <div className="absolute inset-0 bg-radial-gradient from-amber-400/20 via-transparent to-transparent rounded-full blur-xl group-hover:scale-125 transition-transform duration-500 pointer-events-none" />
                      <MoStarSigilRelic
                        type={tech.sigilType}
                        size={115}
                        className="group-hover:scale-105 transition-transform duration-300 drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)]"
                      />
                    </div>

                    <h3 className="font-display text-2xl font-bold text-white mb-1 group-hover:text-amber-300 transition-colors drop-shadow-md">
                      {tech.name}
                    </h3>
                    <p className="text-xs font-mono text-[#38BDF8] tracking-wide font-medium uppercase">
                      {tech.tagline}
                    </p>
                  </div>

                  {/* Bottom Flip Action */}
                  <div className="relative z-10 pt-3 border-t border-[#35577D]/40 flex items-center justify-between text-xs font-mono text-[#93C5FD]">
                    <span className="flex items-center gap-1.5 text-[11px] text-[#94A3B8]">
                      <RotateCw className="w-3.5 h-3.5 text-amber-300 animate-spin" style={{ animationDuration: '8s' }} />
                      Click to Inspect
                    </span>
                    <span className="text-amber-300 font-bold text-[11px] uppercase tracking-wider">
                      Read Specs ↺
                    </span>
                  </div>
                </div>
              );

              // BACK OF DOSSIER CARD
              const backContent = (
                <div className="relative w-full h-full flex flex-col justify-between p-6 bg-gradient-to-b from-[#080d1a] via-[#141E30] to-[#080d1a] rounded-2xl border border-amber-400/70 overflow-y-auto text-white shadow-2xl">
                  <div>
                    <div className="flex items-center justify-between pb-3 border-b border-[#35577D]/50 mb-3">
                      <h4 className="font-display text-xl font-bold text-amber-300">
                        {tech.name}
                      </h4>
                      <span className="text-[10px] font-mono text-[#38BDF8] px-2 py-0.5 rounded bg-[#35577D]/30 border border-[#35577D]/60">
                        {tech.status}
                      </span>
                    </div>

                    <p className="text-xs text-[#CBD5E1] leading-relaxed font-sans font-light mb-4">
                      {tech.description}
                    </p>

                    <div className="space-y-1.5 text-xs font-mono text-[#CBD5E1]">
                      <div className="text-[10px] uppercase font-bold text-amber-300 tracking-wider mb-1">
                        System Specifications:
                      </div>
                      {tech.specs.map((spec, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981] shrink-0" />
                          <span>{spec}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#35577D]/40 flex items-center justify-between text-xs font-mono">
                    <span className="text-[#94A3B8] text-[11px]">Vault Status: Verified</span>
                    <span className="text-amber-300 font-bold text-[11px]">
                      Deployed {tech.year}
                    </span>
                  </div>
                </div>
              );

              return (
                <div key={tech.id} className="flex justify-center w-full">
                  <FlipCard
                    front={frontContent}
                    back={backContent}
                    axis="y"
                    width="100%"
                    height={400}
                    radius={20}
                    background="transparent"
                    hoverScale={1.03}
                    tiltMax={10}
                    glare
                    glareOpacity={0.15}
                    shadow
                    shadowColor="#000000"
                    shadowOpacity={0.6}
                    ariaLabel={`Flip dossier card for ${tech.name}`}
                  />
                </div>
              );
            })}
          </div>

          <div className="mt-16 text-center text-[#94A3B8] font-mono text-xs border-t border-[#35577D]/20 pt-6">
            © {new Date().getFullYear()} MoStar Intelligent Systems — Sovereign Technology Vault
          </div>
        </motion.div>
      </main>

      <Footer />
      <ChatBot />
    </div>
  );
};

export default Technologies;
