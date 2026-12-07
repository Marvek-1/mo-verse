import React from 'react';
import { Link } from 'react-router-dom';
import HeroSection from '../components/HeroSection';
import TechnologyCard from '../components/TechnologyCard';
import VisionSection from '../components/VisionSection';
import GetInvolved from '../components/GetInvolved';
import AgentsSection from '../components/AgentsSection';
import ProofBanner from '../components/ProofBanner';
import { GridArchitectureSection } from '../components/GridArchitectureSection';
import PipelineSection from '../components/PipelineSection';
import { NewsCarousel } from '../components/NewsCarousel';
import { AnimatedSection, StaggerContainer, StaggerItem } from '../components/AnimatedSection';
import { Globe, Database, Brain, Activity, BookOpen, Flame, Cpu, Satellite, Package, Cloud, Link as LinkIcon, BarChart3, Sparkles } from 'lucide-react';

const technologies = [
  { id: 1, title: 'Sentinel Watchtower', description: 'Multi-channel disease signal intelligence with automated verification gates and evidence citations.', icon: <Satellite className="h-10 w-10 text-mostar-cyan" />, features: ['Multi-Source Signals', 'Source Verification', 'Human Review Gate', 'Alert Dispatch'], color: 'cyan', status: 'PILOT' },
  { id: 2, title: 'DeepCAL / Prepositioning Index', description: 'Neuro-symbolic logistics engine: where should supplies already be? N-AHP, N-TOPSIS, and Grey Theory.', icon: <Brain className="h-10 w-10 text-mostar-magenta" />, features: ['N-AHP + N-TOPSIS', 'Grey Theory', 'Logistics Alignment', 'Human Sign-Off'], color: 'magenta', status: 'PILOT' },
  { id: 3, title: 'AfroTrack', description: 'Ground-truth logistics pulse via RFID/QR code tracking designed for use across Africa.', icon: <Package className="h-10 w-10 text-mostar-light-blue" />, features: ['RFID / QR Code', 'Supply Tracking', 'Regional Mapping', 'Guardian Shield'], color: 'blue', status: 'PILOT' },
  { id: 4, title: 'MoStar Native', description: 'Our first foundation AI model, trained from scratch on strictly governed African-language and knowledge resources, with Ibibio as a priority language.', icon: <Cpu className="h-10 w-10 text-mostar-green" />, features: ['Ibibio Priority', 'Governed Corpus', 'Built From Scratch', 'Mo Voice Link'], color: 'green', status: 'IN TRAINING' },
  { id: 5, title: 'TruthEngine Multi-Model Synthesis', description: 'Multi-model synthesis verifies claims through Ubuntu-grounded validation gates with source citations.', icon: <Flame className="h-10 w-10 text-mostar-cyan" />, features: ['Multi-Model Synthesis', 'Source Citations', 'Audit Record', 'Ubuntu Gates'], color: 'cyan', status: 'PILOT' },
  { id: 6, title: 'RAD-X-FLB', description: 'Multi-layer root-cause disease surveillance combining sensor fusion, federated learning, and the SANKOFA protocol.', icon: <Activity className="h-10 w-10 text-mostar-magenta" />, logo: '/images/radx.png', features: ['Federated Learning', 'Root-Cause Trace', 'Sensor Fusion', 'SANKOFA Protocol'], color: 'magenta', status: 'PILOT' },
  { id: 7, title: 'AFRO Storm v2 / AfriGuard', description: 'Multi-threat detection with multi-model synthesis and spatial threat analysis.', icon: <Cloud className="h-10 w-10 text-mostar-green" />, features: ['Multi-Model Synthesis', 'Threat Analyzers', 'Spatial Indexing', 'MoScripts Voice'], color: 'green', status: 'PILOT' },
  { id: 8, title: 'MoStar Grid Knowledge Substrate', description: 'Knowledge-graph memory connecting signal records, entity taxonomies, and audit relationships.', icon: <Globe className="h-10 w-10 text-mostar-light-blue" />, features: ['Knowledge-Graph Memory', 'Source Lookups', 'Audit Trails', 'Ibibio Language'], color: 'blue', status: 'PILOT' },
  { id: 9, title: 'FlameBorn Health Guardians', description: 'Planned survival knowledge and community health guardian layer.', icon: <BookOpen className="h-10 w-10 text-mostar-green" />, logo: '/images/flameborn-logo.png', features: ['Community Health', 'FLB Layer', 'Guardian Identity', 'Planned Ecosystem'], color: 'green', status: 'Planned' },
  { id: 10, title: 'MNTRK Colony Detection', description: 'Computer vision rodent surveillance for outbreak early warning and vector monitoring.', icon: <Database className="h-10 w-10 text-mostar-purple" />, features: ['Vision Detection', 'Vector Tracking', 'Alert Flagging', 'Human Review'], color: 'purple', status: 'PILOT' },
  { id: 11, title: '$AFSL — Logistics Integrity Ledger', description: 'Tokenized procurement workflow concepts with append-only shipment records.', icon: <LinkIcon className="h-10 w-10 text-mostar-cyan" />, features: ['Procurement Rules', 'Append-Only Records', 'MoScripts Nodes', 'Consensus Rules'], color: 'cyan', status: 'Planned' },
  { id: 12, title: 'OSL Logistics Intelligence', description: 'Regional mapping intelligence for supply prepositioning and corridor routing.', icon: <BarChart3 className="h-10 w-10 text-mostar-magenta" />, features: ['Regional Mapping', 'Routing Templates', 'QR Shipments', 'Corridor Planning'], color: 'magenta', status: 'PILOT' },
  { id: 13, title: 'Alignment Substrate', description: 'Synthetic Data Vault alignment pipeline and Ubuntu coherence evaluation framework.', icon: <Sparkles className="h-10 w-10 text-mostar-purple" />, features: ['SDV Pipeline', 'Development Stages', 'Ubuntu Coherence', 'Governance Rules'], color: 'purple', status: 'PILOT' },
];

const Index: React.FC = () => {
  return (
    <div className="flex-1 flex flex-col w-full">
      {/* Hero */}
      <HeroSection />

      {/* Proof Banner */}
      <ProofBanner />

      {/* The MoStar Grid Architecture */}
      <GridArchitectureSection />

      {/* Systems */}
      <section id="technologies" className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-[#0c1522]/45 scroll-mt-20 border-b border-[#35577D]/30">
        <div className="w-full max-w-7xl mx-auto relative z-10 flex flex-col justify-between flex-grow">
          <AnimatedSection animation="fadeUp" className="mb-8 sm:mb-10 text-center shrink-0">
            <span className="inline-block px-3.5 py-1 rounded-full bg-gradient-to-r from-[#141E30] to-[#35577D] border border-[#35577D]/60 text-[#CBD5E1] font-mono text-[10px] tracking-[2.5px] uppercase mb-2 shadow-sm">
              Pilot Intelligence Systems
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold mb-2 bg-blue-magenta-gradient text-gradient">
              Systems
            </h2>
            <p className="max-w-2xl mx-auto text-white/60 text-xs sm:text-sm">
              Systems in pilot across African health and logistics work.
            </p>
          </AnimatedSection>

          {/* 3x2 Grid: 3 columns x 2 rows = 6 systems */}
          <StaggerContainer
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 xl:gap-6 w-full flex-grow items-stretch"
            staggerDelay={0.06}
          >
            {technologies.slice(0, 6).map((tech) => (
              <StaggerItem key={tech.id} animation="slideUp" className="h-full flex">
                <TechnologyCard
                  title={tech.title}
                  description={tech.description}
                  icon={tech.icon}
                  logo={tech.logo}
                  features={tech.features}
                  color={tech.color}
                  status={tech.status}
                />
              </StaggerItem>
            ))}
          </StaggerContainer>

          <div className="mt-8 text-center shrink-0">
            <Link
              to="/universe"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-mostar-cyan hover:text-white transition-colors bg-mostar-cyan/10 hover:bg-mostar-cyan/20 px-4 py-2 rounded-full border border-mostar-cyan/30"
            >
              <span>Explore all systems in the MoStar Universe</span>
              <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Pipeline */}
      <PipelineSection />

      {/* Agents */}
      <AgentsSection />

      {/* Timeline */}
      <NewsCarousel />

      {/* Sovereignty */}
      <VisionSection />

      {/* Get Involved */}
      <GetInvolved />
    </div>
  );
};

export default Index;
