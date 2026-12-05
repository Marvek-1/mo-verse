import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import HeroSection from '../components/HeroSection';
import TechnologyCard from '../components/TechnologyCard';
import VisionSection from '../components/VisionSection';
import GetInvolved from '../components/GetInvolved';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import ChatBot from '../components/ChatBot';
import AgentsSection from '../components/AgentsSection';
import ProofBanner from '../components/ProofBanner';
import { GridArchitectureSection } from '../components/GridArchitectureSection';
import PipelineSection from '../components/PipelineSection';
import { NewsCarousel } from '../components/NewsCarousel';
import BackgroundField from '../components/BackgroundField';
import { AnimatedSection, StaggerContainer, StaggerItem } from '../components/AnimatedSection';
import { Shield, Globe, Database, Brain, Activity, BookOpen, Flame, Cpu, Satellite, Package, Cloud, Link, BarChart3, Sparkles } from 'lucide-react';

const Index = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  const technologies = [
    { id: 1, title: 'Sentinel Watchtower', description: 'Real-time multi-channel disease signal intelligence with automated verification gates and evidence citations.', icon: <Satellite className="h-10 w-10 text-mostar-cyan" />, features: ['Multi-Source Monitoring', 'Signal Verification', 'Neuromorphic UI', '11 Data Sheets'], color: 'cyan', status: 'LIVE' },
    { id: 2, title: 'DeepCAL / Prepositioning Index', description: 'Neuro-symbolic logistics engine: where should supplies already be? N-AHP, N-TOPSIS, and Grey Theory.', icon: <Brain className="h-10 w-10 text-mostar-magenta" />, features: ['N-AHP + N-TOPSIS', 'Grey Theory', 'Logistics Alignment', '7 Disease Profiles'], color: 'magenta', status: 'LIVE' },
    { id: 3, title: 'AfroTrack', description: 'Ground-truth logistics pulse via RFID/QR code tracking across African supply chains.', icon: <Package className="h-10 w-10 text-mostar-light-blue" />, features: ['RFID / QR Code', 'Real-Time Tracking', 'Mapbox Visualization', 'Guardian Shield'], color: 'blue', status: 'LIVE' },
    { id: 4, title: 'AFRO Storm v2 / AfriGuard', description: 'Multi-threat detection with Azure OpenAI + Gemini. Threat analysis with spatial indexing.', icon: <Cloud className="h-10 w-10 text-mostar-green" />, features: ['Multi-Model Synthesis', 'Threat Analyzers', 'PostGIS Backend', 'MoScripts Voice'], color: 'green', status: 'ACTIVE' },
    { id: 5, title: 'TruthEngine Multi-Model Synthesis', description: 'Three AI models synthesize truth through Ubuntu-grounded validation gates with source citations.', icon: <Flame className="h-10 w-10 text-mostar-cyan" />, features: ['3 AI Models', 'Consensus Verification', 'Pass Rate: 94%', 'Ubuntu Gates'], color: 'cyan', status: 'OPERATIONAL' },
    { id: 6, title: 'RAD-X-FLB', description: 'Full 8-layer disease surveillance: IoT fusion, federated learning, SANKOFA protocol.', icon: <Activity className="h-10 w-10 text-mostar-magenta" />, logo: '/images/radx.png', features: ['Federated Learning', 'Blockchain', 'IoT Fusion', 'SANKOFA Protocol'], color: 'magenta', status: '8-LAYER' },
    { id: 7, title: 'MoStar Grid Knowledge Substrate', description: 'Knowledge graph store connecting operational telemetry, entity taxonomies, and audit relationships.', icon: <Globe className="h-10 w-10 text-mostar-light-blue" />, features: ['Knowledge Graph', 'Deterministic Lookups', 'Audit Trails', 'Ibibio Language'], color: 'blue', status: 'OPERATIONAL' },
    { id: 8, title: 'FlameBorn Health Guardians', description: 'Gamified survival knowledge on Celo network with FLB token economy.', icon: <BookOpen className="h-10 w-10 text-mostar-green" />, logo: '/images/flameborn-logo.png', features: ['Celo Blockchain', 'FLB Token', 'HealthID NFT', 'MiniPay'], color: 'green', status: 'ON-CHAIN' },
    { id: 9, title: 'MNTRK Colony Detection', description: 'Computer vision rodent surveillance. 90.8% precision, 72.6% mAP@50.', icon: <Database className="h-10 w-10 text-mostar-purple" />, features: ['YOLO Detection', '90.8% Precision', '72.6% mAP@50', 'Vector Tracking'], color: 'purple', status: 'DETECTION' },
    { id: 10, title: '$AFSL — Blockchain for Logistics', description: 'Smart contracts, tokenized procurement, immutable shipment records.', icon: <Link className="h-10 w-10 text-mostar-cyan" />, features: ['Smart Contracts', 'Tokenized Procurement', 'MoScripts Nodes', 'Consensus Rules'], color: 'cyan', status: 'CONCEPT' },
    { id: 11, title: 'OSL Logistics Intelligence', description: 'Interactive Mapbox country intelligence for regional supply prepositioning and routing.', icon: <BarChart3 className="h-10 w-10 text-mostar-magenta" />, features: ['Regional Mapping', 'OR/SR Templates', 'QR Shipments', 'Mapbox GL'], color: 'magenta', status: 'PILOT' },
    { id: 12, title: 'Alignment Substrate', description: 'Synthetic Data Vault alignment pipeline and Ubuntu coherence evaluation framework.', icon: <Sparkles className="h-10 w-10 text-mostar-purple" />, features: ['SDV Pipeline', 'Development Stages', 'Ubuntu Coherence', 'Deterministic Rules'], color: 'purple', status: 'PILOT' },
  ];

  if (isLoading) {
    return (
      <AnimatePresence>
        <motion.div
          className="loading-overlay"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="loading-content flex flex-col items-center">
            <div className="w-40 h-40 sm:w-48 sm:h-48 md:w-56 md:h-56 rounded-full overflow-hidden border-2 border-yellow-400/80 shadow-[0_0_50px_rgba(250,204,21,0.4)] bg-[#080d1a] flex items-center justify-center animate-pulse">
              <img
                src="/mostar-logo.png"
                alt="MoStar Intelligent Systems"
                className="w-full h-full object-cover rounded-full"
                referrerPolicy="no-referrer"
              />
            </div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-8 font-display font-bold text-2xl sm:text-3xl text-yellow-400 [text-shadow:0_2px_4px_rgba(0,0,0,0.9)] tracking-wide"
            >
              MOSTAR INTELLIGENT SYSTEMS
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-2 font-mono text-xs sm:text-sm text-yellow-200/80 tracking-[4px] uppercase [text-shadow:0_1px_2px_rgba(0,0,0,0.9)]"
            >
              INITIALIZING GRID PROTOCOL...
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#141E30] bg-navy-mirage-canvas text-white selection:bg-amber-400/30 selection:text-amber-300">
      <Navbar />

      <main className="flex-grow">
        {/* Hero */}
        <HeroSection />

        {/* Proof Banner */}
        <ProofBanner />

        {/* The MoStar Grid Architecture */}
        <GridArchitectureSection />

        {/* Live Systems */}
        <section id="technologies" className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-[#141E30]/95 scroll-mt-20 border-b border-[#35577D]/30">
          {/* Animated Nodes Background Field - Crisp & Vivid */}
          <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
            <BackgroundField
              opacity={0.32}
              fadeMask={false}
              color="#38bdf8"
              nodes={32}
              className="h-full w-full"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#141E30]/60 via-[#1e3352]/30 to-[#141E30]/80" />
            <div className="absolute inset-0 bg-cyber-grid bg-[length:32px_32px] opacity-10" />
          </div>

          <div className="w-full max-w-7xl mx-auto relative z-10 flex flex-col justify-between flex-grow">
            <AnimatedSection animation="fadeUp" className="mb-8 sm:mb-10 text-center shrink-0">
              <span className="inline-block px-3.5 py-1 rounded-full bg-gradient-to-r from-[#141E30] to-[#35577D] border border-[#35577D]/60 text-[#CBD5E1] font-mono text-[10px] tracking-[2.5px] uppercase mb-2 shadow-sm">
                Operational Intelligence
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold mb-2 bg-blue-magenta-gradient text-gradient">
                Live Systems
              </h2>
              <p className="max-w-2xl mx-auto text-white/60 text-xs sm:text-sm">
                Flagship systems deployed across the African continent, tested against ground-truth data.
              </p>
            </AnimatedSection>

            {/* 3x2 Grid: 3 columns x 2 rows = 6 systems */}
            <StaggerContainer
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 xl:gap-6 w-full flex-grow items-stretch"
              staggerDelay={0.06}
            >
              {technologies.slice(0, 6).map((tech, index) => {
                const delayClasses = [
                  'animation-delay-100 delay-100',
                  'animation-delay-200 delay-200',
                  'animation-delay-300 delay-300',
                  'animation-delay-400 delay-400',
                  'animation-delay-500 delay-500',
                  'animation-delay-600 delay-600',
                ][index] || 'animation-delay-100 delay-100';

                return (
                  <StaggerItem key={tech.id} animation="slideUp" className={`h-full flex animate-fade-up ${delayClasses} animate-in fade-in slide-in-from-bottom-4 duration-600 fill-mode-both`}>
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
                );
              })}
            </StaggerContainer>

            <div className="mt-8 text-center shrink-0">
              <a
                href="/universe"
                className="inline-flex items-center gap-1.5 text-xs font-mono text-mostar-cyan hover:text-white transition-colors bg-mostar-cyan/10 hover:bg-mostar-cyan/20 px-4 py-2 rounded-full border border-mostar-cyan/30"
              >
                <span>Explore all 12 systems in the MoStar Universe</span>
                <span>→</span>
              </a>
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
      </main>

      <Footer />
      <ChatBot />
    </div>
  );
};

export default Index;
