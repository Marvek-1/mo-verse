import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import MoStarSigilRelic from '@/components/MoStarSigilRelic';
import {
  Shield,
  Sparkles,
  ArrowRight,
  ExternalLink,
  Filter,
  CheckCircle2,
  AlertTriangle,
  Layers,
  Database,
  Compass,
  Globe,
  Grid,
  RotateCw,
  Info,
  Zap
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ChatBot from '@/components/ChatBot';
import BackgroundField from '@/components/BackgroundField';
import BlinkingSquares from '@/components/BlinkingSquares';
import { UNIVERSE_SYSTEMS, UNIVERSE_REALMS, UniverseSystem } from '@/data/universe';
import { UniverseCosmologyMap } from '@/components/universe/UniverseCosmologyMap';
import SplitFlapText from '@/components/ui/SplitFlapText';
import FlipCard from '@/components/ui/FlipCard';

const CATEGORIES = ['All', 'Core', 'Language & knowledge', 'Platform', 'Applications', 'Initiatives'] as const;

// Verified local image assets mapping for each system
const SYSTEM_IMAGE_MAP: Record<string, string> = {
  'the-grid': '/images/mostargrid.png',
  'platform-api': '/images/architecture_overview.png',
  'ibibio-language-layer': '/images/agent-writer.png',
  'flameborn': '/images/flameborn-logo.png',
  'afrotrack': '/images/eco-networks.png',
  'deepcal-logistics': '/images/eco-processing.png',
  'mntrk-vector': '/images/eco-monitoring.png',
  'rad-x-flb': '/images/radx.png',
  'tsatse-fly-ai': '/images/tsatsefly.png',
  'signal-observatory': '/images/eco-intelligence.png',
  'testimony-pilot': '/images/balancer-guardian.png',
  'truth-engine': '/images/eco-security.png',
  'woo-ethical-interpreter': '/images/agent-woo.png',
  'moscript': '/images/codeconduit.png',
  'overlord-core': '/images/agent-mo.png',
  'sentinel-net': '/images/sentinel-guardian.png',
  'flameborn-education': '/images/flame-guardian.png',
  'real-world-gateway': '/images/page2_celestial_world.jpg',
};

const Universe: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'map' | 'systems'>('map');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filteredSystems = UNIVERSE_SYSTEMS.filter((sys) => {
    const matchesCategory = selectedCategory === 'All' || sys.category === selectedCategory;
    const matchesQuery =
      sys.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sys.oneLine.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sys.notThis.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  return (
    <div className="min-h-screen bg-[#141E30] bg-navy-mirage-canvas text-white overflow-x-hidden selection:bg-yellow-400/30 selection:text-yellow-300 flex flex-col">
      <Navbar />

      <BlinkingSquares
        squareSize={14}
        gap={4}
        color="#d7b56d"
        maxOpacity={0.18}
        minOpacity={0.02}
        twinkleProbability={0.02}
        twinkleSpeed={0.02}
        fadeMask={false}
        className="fixed inset-0 z-0 pointer-events-none opacity-60"
      />
      <div className="fixed inset-0 bg-radial-gradient from-[#1e3352]/35 via-[#141E30]/85 to-[#0c1522] pointer-events-none z-0" />
      <div className="fixed inset-0 bg-cyber-grid bg-[length:36px_36px] opacity-10 pointer-events-none z-0" />

      <main className="flex-grow">
        {/* Hero Header with SplitFlapText Component */}
        <section className="relative pt-28 sm:pt-32 pb-12 px-4 sm:px-6 lg:px-8 z-10">
          <div className="max-w-7xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#141E30] to-[#35577D] border border-[#35577D]/60 text-[#CBD5E1] font-mono text-xs uppercase tracking-[2px] mb-4 shadow-sm">
              <Compass className="w-3.5 h-3.5 animate-spin text-amber-300" style={{ animationDuration: '12s' }} />
              <span>COSMOLOGICAL CHAMBER · SYSTEM ARCHITECTURE</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 tracking-tight">
              The MoStar <span className="bg-gradient-to-r from-yellow-300 via-amber-200 to-yellow-400 text-gradient">Universe</span>
            </h1>

          {/* Interactive Split Flap Text Animation */}
          <div className="my-6 flex justify-center overflow-x-auto py-2">
            <SplitFlapText
              words={[
                'CELESTIAL REALMS',
                '10 GOVERNED REALMS',
                '18 SOVEREIGN SYSTEMS',
                'SOVEREIGN AI MESH'
              ]}
              fontSize={24}
              tileRadius={6}
              tileColor="#141E30"
              textColor="#facc15"
              flipDuration={0.12}
              cycleDelay={2600}
              padTo={18}
            />
          </div>

          <p className="text-base sm:text-lg text-yellow-100/80 max-w-3xl mx-auto mb-8 leading-relaxed font-light">
            A self-evolving network of reasoning intelligences built on truth, sovereignty, and shared African prosperity.
            Every realm holds a distinct mandate; every system is sealed within explicit moral and operational boundaries.
          </p>

          {/* View Mode Toggle */}
          <div className="inline-flex items-center p-1.5 rounded-full bg-[#141E30]/90 border border-[#35577D]/60 backdrop-blur-xl mb-6 shadow-lg">
            <button
              onClick={() => setActiveTab('map')}
              className={`px-5 py-2 rounded-full text-xs sm:text-sm font-mono transition-all flex items-center gap-2 cursor-pointer ${
                activeTab === 'map'
                  ? 'bg-gradient-to-r from-[#141E30] to-[#35577D] text-white border border-[#35577D] font-bold shadow-[0_0_16px_rgba(53,87,125,0.6)]'
                  : 'text-white/70 hover:text-white hover:bg-white/5'
              }`}
            >
              <Globe className="w-4 h-4" />
              <span>Cosmological Map (10 Realms)</span>
            </button>
            <button
              onClick={() => setActiveTab('systems')}
              className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-mono transition-all flex items-center gap-2 cursor-pointer ${
                activeTab === 'systems'
                  ? 'bg-gradient-to-r from-yellow-400 to-amber-500 text-black font-bold shadow-[0_0_20px_rgba(250,204,21,0.5)]'
                  : 'text-white/70 hover:text-white hover:bg-white/5'
              }`}
            >
              <Grid className="w-4 h-4" />
              <span>Interactive Flip Cards ({UNIVERSE_SYSTEMS.length} Systems)</span>
            </button>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-3">
            <Link
              to="/next"
              className="px-5 py-2.5 rounded-xl glassmorphism border border-yellow-400/30 text-yellow-300 hover:bg-yellow-400/10 text-xs font-mono tracking-wider transition-all inline-flex items-center gap-2"
            >
              The Way to Go (Roadmap) <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              to="/docs/principles/answer-from-what-we-hold"
              className="px-5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white/80 hover:text-white hover:bg-white/10 text-xs font-mono tracking-wider transition-all"
            >
              Read Principle Papers
            </Link>
          </div>
        </div>
      </section>

      {/* Conditional View: Cosmology Map vs. FlipCards Systems Grid */}
      {activeTab === 'map' ? (
        <section className="relative z-10 pb-20 px-4 sm:px-6 lg:px-8">
          <UniverseCosmologyMap />
        </section>
      ) : (
        <>
          {/* Filter & Search Bar */}
          <section className="relative z-10 pb-8 px-4 sm:px-6 lg:px-8">
            <div className="container mx-auto max-w-7xl">
              <div className="flex flex-col md:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-[#141E30]/80 border border-[#35577D]/60 backdrop-blur-xl shadow-lg">
                <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
                  <span className="text-xs font-mono text-[#93C5FD] flex items-center gap-1 mr-2">
                    <Filter className="w-3.5 h-3.5 text-[#38BDF8]" /> Filter:
                  </span>
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                        selectedCategory === cat
                          ? 'bg-gradient-to-r from-yellow-400 to-amber-500 text-black font-semibold shadow-[0_0_15px_rgba(250,204,21,0.4)]'
                          : 'bg-[#0F2027]/70 text-white/70 hover:text-white hover:bg-[#35577D]/40'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                <div className="w-full md:w-64">
                  <input
                    type="text"
                    placeholder="Search systems..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-[#0F2027] border border-[#35577D]/60 text-white text-xs font-mono placeholder:text-white/30 focus:outline-none focus:border-yellow-400"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Interactive FlipCards Grid */}
          <section className="relative z-10 py-8 px-4 sm:px-6 lg:px-8 flex-1">
            <div className="container mx-auto max-w-7xl">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
                {filteredSystems.map((sys) => {
                  const realm = UNIVERSE_REALMS.find((r) => r.id === sys.realmId);
                  const systemImage = SYSTEM_IMAGE_MAP[sys.id] || '/images/page2_celestial_world.jpg';

                  // Status Pill Style
                  const statusStyle =
                    sys.status === 'Operational'
                      ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                      : sys.status === 'Building'
                      ? 'bg-amber-400/15 border-amber-400/40 text-amber-300'
                      : 'bg-[#38BDF8]/15 border-[#38BDF8]/40 text-[#38BDF8]';

                  // FRONT OF FLIP DOSSIER CARD
                  const frontContent = (
                    <div className="relative w-full h-full flex flex-col justify-between p-5 bg-gradient-to-b from-[#141E30]/95 via-[#0A101D]/95 to-[#141E30]/95 rounded-2xl border border-[#35577D]/60 overflow-hidden shadow-2xl group hover:border-amber-400/70 transition-all duration-300">
                      {/* Top Background Cover Image Overlay */}
                      <div className="absolute inset-0 z-0 opacity-25 group-hover:opacity-40 group-hover:scale-105 transition-all duration-500 pointer-events-none">
                        <img
                          src={systemImage}
                          alt={sys.name}
                          className="w-full h-full object-cover filter brightness-90 contrast-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0A101D] via-[#0A101D]/80 to-[#141E30]/90" />
                      </div>

                      {/* Front Top Hardware Header Bar */}
                      <div className="relative z-10 flex items-center justify-between gap-2 pb-2 border-b border-[#35577D]/30">
                        <span className="px-2.5 py-1 rounded-md bg-[#080d1a]/90 border border-[#35577D]/60 text-[10px] font-mono text-[#CBD5E1] font-bold uppercase tracking-wider backdrop-blur-md shadow-md">
                          {sys.category}
                        </span>
                        <span className={`px-2.5 py-1 rounded-md text-[10px] font-mono font-bold uppercase border backdrop-blur-md shadow-md ${statusStyle}`}>
                          {sys.status}
                        </span>
                      </div>

                      {/* Front Middle Hero Object (3D Relic Sigil) */}
                      <div className="relative z-10 my-auto text-center py-3 flex flex-col items-center">
                        <div className="relative mb-3">
                          <div className="absolute inset-0 bg-radial-gradient from-amber-400/20 via-transparent to-transparent rounded-full blur-xl group-hover:scale-125 transition-transform duration-500 pointer-events-none" />
                          <MoStarSigilRelic
                            type={
                              sys.category === 'Core'
                                ? 'engineering'
                                : sys.category === 'Platform'
                                ? 'consultancy'
                                : sys.category === 'Applications'
                                ? 'ip'
                                : 'compliance'
                            }
                            size={105}
                            className="group-hover:scale-105 transition-transform duration-300 drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)]"
                          />
                        </div>

                        <h3 className="font-display text-xl sm:text-2xl font-bold text-white mb-1 tracking-tight group-hover:text-amber-300 transition-colors drop-shadow-md">
                          {sys.name}
                        </h3>

                        {realm && (
                          <div className="inline-block px-3 py-0.5 rounded-full text-[10px] font-mono border backdrop-blur-md mt-1 font-semibold uppercase tracking-wider"
                            style={{
                              borderColor: `${realm.accentHex}60`,
                              color: realm.accentHex,
                              backgroundColor: `${realm.accentHex}20`,
                            }}
                          >
                            {realm.name}
                          </div>
                        )}
                      </div>

                      {/* Front Bottom Action Footer */}
                      <div className="relative z-10 pt-3 border-t border-[#35577D]/40 flex items-center justify-between text-xs font-mono text-[#93C5FD]">
                        <span className="flex items-center gap-1.5 text-[11px] text-[#94A3B8]">
                          <RotateCw className="w-3.5 h-3.5 text-amber-300 animate-spin" style={{ animationDuration: '8s' }} />
                          Click to Inspect
                        </span>
                        <span className="text-amber-300 font-bold text-[11px] uppercase tracking-wider">
                          View Specs ↺
                        </span>
                      </div>
                    </div>
                  );

                  // BACK OF FLIP DOSSIER CARD
                  const backContent = (
                    <div className="relative w-full h-full flex flex-col justify-between p-5 bg-gradient-to-b from-[#080d1a] via-[#141E30] to-[#080d1a] rounded-2xl border border-amber-400/70 overflow-y-auto text-white shadow-2xl">
                      <div>
                        {/* Header */}
                        <div className="flex items-center justify-between pb-2.5 border-b border-[#35577D]/50 mb-3">
                          <h4 className="font-display text-lg font-bold text-amber-300">
                            {sys.name}
                          </h4>
                          <span className="text-[10px] font-mono text-[#38BDF8] px-2 py-0.5 rounded bg-[#35577D]/30 border border-[#35577D]/60">
                            {sys.category}
                          </span>
                        </div>

                        {/* Purpose Description */}
                        <p className="text-xs text-[#CBD5E1] leading-relaxed font-sans font-light mb-3">
                          {sys.oneLine}
                        </p>

                        {/* Operational Bound: What this is NOT */}
                        <div className="p-2.5 rounded-xl bg-red-950/40 border border-red-500/40 text-xs text-red-200 mb-3 font-mono">
                          <div className="flex items-center gap-1 text-red-400 font-semibold mb-0.5 text-[10px] uppercase tracking-wider">
                            <AlertTriangle className="w-3.5 h-3.5" /> What this is not
                          </div>
                          <p className="leading-normal text-[10px] text-red-200/90">{sys.notThis}</p>
                        </div>

                        {/* Works With */}
                        {sys.worksWith.length > 0 && (
                          <div className="mb-3">
                            <span className="text-[10px] font-mono text-[#38BDF8] uppercase tracking-wider block mb-1">
                              Works With
                            </span>
                            <div className="flex flex-wrap gap-1.5">
                              {sys.worksWith.map((wId) => {
                                const partner = UNIVERSE_SYSTEMS.find((p) => p.id === wId);
                                return (
                                  <span
                                    key={wId}
                                    className="px-2 py-0.5 rounded bg-[#35577D]/40 text-[10px] font-mono text-cyan-200 border border-[#38BDF8]/30"
                                  >
                                    {partner ? partner.name : wId}
                                  </span>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Footer Actions */}
                      <div className="pt-2.5 border-t border-[#35577D]/40 flex items-center justify-between text-[11px] font-mono">
                        <span className="text-[#94A3B8]">
                          {sys.since ? `Active since ${sys.since}` : 'Design in progress'}
                        </span>
                        {sys.evidenceUrl ? (
                          <Link
                            to={sys.evidenceUrl}
                            onClick={(e) => e.stopPropagation()}
                            className="px-3 py-1 rounded-lg bg-amber-400 text-black font-bold text-[11px] hover:bg-amber-300 transition-colors inline-flex items-center gap-1 cursor-pointer"
                          >
                            Evidence <ArrowRight className="w-3 h-3" />
                          </Link>
                        ) : (
                          <span className="text-amber-300 font-bold">Verified ✓</span>
                        )}
                      </div>
                    </div>
                  );

                  return (
                    <div key={sys.id} className="flex justify-center w-full">
                      <FlipCard
                        front={frontContent}
                        back={backContent}
                        axis="y"
                        width="100%"
                        height={430}
                        radius={20}
                        background="transparent"
                        hoverScale={1.03}
                        tiltMax={10}
                        glare
                        glareOpacity={0.18}
                        shadow
                        shadowColor="#000000"
                        shadowOpacity={0.6}
                        ariaLabel={`Flip card for ${sys.name}`}
                      />
                    </div>
                  );
                })}
              </div>

              {filteredSystems.length === 0 && (
                <div className="text-center py-20 text-white/50 font-mono text-sm">
                  No Universe systems found matching "{searchQuery}".
                </div>
              )}
            </div>
          </section>
        </>
      )}

        {/* Governance Footnote */}
        <section className="py-12 border-t border-white/10 bg-[#060910] relative z-10">
          <div className="container mx-auto px-4 max-w-4xl text-center">
            <p className="text-xs font-mono text-white/50 leading-relaxed">
              All Universe systems are governed under the MoStar Constitution (RC 9753604).
              <br />
              "Models propose. People decide. Guardians bound."
            </p>
          </div>
        </section>
      </main>

      <Footer />
      <ChatBot />
    </div>
  );
};

export default Universe;
