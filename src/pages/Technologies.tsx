import React from 'react';
import { RotateCw, CheckCircle2 } from 'lucide-react';
import FlipCard from '@/components/ui/FlipCard';
import SplitFlapText from '@/components/ui/SplitFlapText';
import MoStarSigilRelic from '@/components/MoStarSigilRelic';
import { AnimatedSection, StaggerContainer, StaggerItem } from '@/components/AnimatedSection';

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
    id: 'mostar-native',
    name: 'MoStar Native',
    tagline: 'African Foundation AI Model',
    description:
      'Our first foundation AI model, trained from scratch on strictly governed African-language and knowledge resources, with Ibibio as a priority language.',
    status: 'IN TRAINING',
    sigilType: 'engineering',
    year: 2025,
    image: '/images/agent-writer.png',
    specs: ['Built From Scratch', 'Ibibio Priority Language', 'Strictly Governed Corpus'],
  },
  {
    id: 'mntrk',
    name: 'MNTRK',
    tagline: 'Vector Biosurveillance Grid',
    description:
      'A biosurveillance platform tracking rodent vector movement using sensor and vision signals. Integrated with the MoStar Grid for early outbreak alerts and human review.',
    status: 'PILOT',
    sigilType: 'compliance',
    year: 2023,
    image: '/images/eco-monitoring.png',
    specs: ['Sensor Signal Ingestion', 'Epidemic Early Warning', 'MoStar Grid Sync'],
  },
  {
    id: 'deepcal',
    name: 'DeepCAL',
    tagline: 'Adaptive Logistics Suite',
    description:
      'Deep Contextual Adaptive Logistics — a neural and symbolic reasoning engine using N-AHP, N-TOPSIS, and Grey Theory for transparent supply prepositioning.',
    status: 'PILOT',
    sigilType: 'engineering',
    year: 2024,
    image: '/images/eco-processing.png',
    specs: ['N-AHP + N-TOPSIS', 'Supply Chain Prepositioning', 'Grey Theory Bounds'],
  },
  {
    id: 'flameborn',
    name: 'FlameBorn',
    tagline: 'Community Health Layer',
    description:
      'Planned digital health knowledge and stewardship framework establishing verifiable provenance and consent-first attribution under human governance.',
    status: 'Planned',
    sigilType: 'ip',
    year: 2024,
    image: '/images/flameborn-logo.png',
    specs: ['Community Health Records', 'SANKOFA Attestation', 'Consent-First Identity'],
  },
  {
    id: 'radxflb',
    name: 'RAD-X-FLB',
    tagline: 'Root-Cause Disease Surveillance',
    description:
      'Root-cause disease surveillance linking environmental telemetry and SANKOFA infrastructure tracing so recovery addresses causes, not only symptoms.',
    status: 'PILOT',
    sigilType: 'engineering',
    year: 2023,
    image: '/images/radx.png',
    specs: ['Sensor Mesh Fusion', 'Root-Cause Tracing', 'SANKOFA Recovery Protocol'],
  },
  {
    id: 'tsatsefly',
    name: 'TsaTse Fly',
    tagline: 'Micro-Surveillance AI',
    description:
      'A lightweight surveillance AI designed for vector monitoring and pathogen signal analysis, flagging findings for human clinical sign-off.',
    status: 'PILOT',
    sigilType: 'consultancy',
    year: 2024,
    image: '/images/tsatsefly.png',
    specs: ['Low-Power Signal Protocol', 'Flagging for Human Review', 'Vector Pathogen Analysis'],
  },
  {
    id: 'mogrid',
    name: 'MoStar Grid',
    tagline: 'Sovereign Knowledge Substrate',
    description:
      'The cognitive substrate of MoStar Intelligent Systems. Connects knowledge-graph memory, signal records, and governance rules under human sign-off.',
    status: 'PILOT',
    sigilType: 'engineering',
    year: 2025,
    image: '/images/mostargrid.png',
    specs: ['Knowledge-Graph Memory', 'Multi-Model Synthesis', 'Every Decision Recorded'],
  },
];

const Technologies: React.FC = () => {
  return (
    <div className="flex-1 flex flex-col w-full pt-28 sm:pt-32 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <AnimatedSection animation="fadeUp" className="text-center mb-10 w-full rounded-3xl bg-[#0a101d]/88 border border-[#35577D]/50 p-6 sm:p-8 backdrop-blur-md shadow-xl">
            <div className="inline-flex flex-wrap items-center justify-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#141E30] to-[#35577D] border border-[#35577D]/60 text-slate-200 font-mono text-xs uppercase tracking-[2px] mb-3 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse shrink-0" />
              <span>TECHNOLOGY VAULT · SYSTEMS MATRIX</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-display font-bold tracking-tight text-white mb-3">
              Cognitive <span className="bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-400 text-gradient">Infrastructure</span>
            </h1>

            {/* SplitFlap Header */}
            <div className="my-5 flex justify-center overflow-x-hidden py-1">
              <SplitFlapText
                words={[
                  'MOSTAR NATIVE TRAINING',
                  'MOSTAR GRID SUBSTRATE',
                  'MNTRK BIOSURVEILLANCE',
                  'DEEPCAL LOGISTICS',
                  'RAD-X-FLB SURVEILLANCE',
                  'FLAMEBORN PLANNED'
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

            <p className="text-sm sm:text-base text-slate-200 max-w-2xl mx-auto leading-relaxed font-sans">
              Pilot technological dossiers stored within MoStar sovereign infrastructure. Inspect system specifications, governance bounds, and human oversight gates.
            </p>
          </AnimatedSection>

          {/* Interactive Flip Dossier Cards Grid */}
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch" staggerDelay={0.06}>
            {technologies.map((tech) => {
              // Status Pill Style
              const statusStyle =
                tech.status === 'IN TRAINING'
                  ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                  : tech.status === 'PILOT'
                  ? 'bg-amber-400/15 border-amber-400/40 text-amber-300'
                  : 'bg-[#38BDF8]/15 border-[#38BDF8]/40 text-[#38BDF8]';

              // FRONT OF DOSSIER CARD
              const frontContent = (
                <div className="relative w-full h-full flex flex-col justify-between p-5 bg-gradient-to-b from-[#141E30]/95 via-[#0A101D]/95 to-[#141E30]/95 rounded-2xl border border-[#35577D]/60 overflow-hidden shadow-2xl group hover:border-amber-400/70 transition-all duration-300">
                  {/* Top Hardware Header Bar */}
                  <div className="relative z-10 flex items-center justify-between pb-2 border-b border-[#35577D]/30">
                    <span className="px-2.5 py-1 rounded-md bg-[#080d1a]/90 border border-[#35577D]/60 text-[10px] font-mono font-bold text-[#CBD5E1] shadow-md backdrop-blur-md">
                      {tech.status === 'Planned' ? 'ROADMAP SPEC' : 'PILOT SPEC'}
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
                    <span className="text-[#94A3B8] text-[11px]">Status: {tech.status}</span>
                    <span className="text-amber-300 font-bold text-[11px]">
                      {tech.status === 'Planned' ? 'Roadmap' : 'Pilot Spec'}
                    </span>
                  </div>
                </div>
              );

              return (
                <StaggerItem key={tech.id} animation="scaleUp" className="flex justify-center w-full">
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
                </StaggerItem>
              );
            })}
          </StaggerContainer>

          <div className="mt-16 text-center text-[#94A3B8] font-mono text-xs border-t border-[#35577D]/20 pt-6">
            © {new Date().getFullYear()} MoStar Intelligent Systems — Sovereign Technology Vault
          </div>
    </div>
  );
};

export default Technologies;
