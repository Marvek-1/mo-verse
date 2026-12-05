import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, RotateCw, ShieldCheck, CheckCircle2 } from 'lucide-react';
import FlipCard from './ui/FlipCard';
import SplitFlapText from './ui/SplitFlapText';
import MoStarSigilRelic from './MoStarSigilRelic';
import BackgroundField from './BackgroundField';

interface StatutoryObject {
  code: string;
  badge: string;
  sigilType: 'engineering' | 'consultancy' | 'ip' | 'compliance';
  title: string;
  description: string;
  bullets: string[];
  status: 'OPERATIONAL' | 'DEPLOYED' | 'STATUTORY';
}

const STATUTORY_OBJECTS: StatutoryObject[] = [
  {
    code: 'PRIMARY OBJECT',
    badge: 'CORE MANDATE',
    sigilType: 'engineering',
    title: 'AI & Software Engineering',
    description:
      'Design, architecture, programming, deployment, and integration of AI systems, machine learning models, automated workflow engines, and geospatial analytics.',
    bullets: [
      'AI & Machine Learning Models',
      'Automated Workflow Engines',
      'Geospatial Data Analytics',
    ],
    status: 'OPERATIONAL',
  },
  {
    code: 'OBJECT A',
    badge: 'CONSULTANCY & SYSTEMS',
    sigilType: 'consultancy',
    title: 'IT Consultancy & Systems Management',
    description:
      'IT consulting, systems architecture design, database management, software maintenance, cloud application integration, and digital infrastructure services.',
    bullets: [
      'IT Consulting & Systems Design',
      'Database & Cloud Integration',
      'Digital Technical Services',
    ],
    status: 'OPERATIONAL',
  },
  {
    code: 'OBJECT B',
    badge: 'IP COMMERCIALIZATION',
    sigilType: 'ip',
    title: 'Intellectual Property Commercialization',
    description:
      'Develop, acquire, register, license, hold, and commercialize proprietary digital software tools, source codes, synthetic datasets, and technological innovations.',
    bullets: [
      'Proprietary Digital Tools',
      'Source Code Commercialization',
      'Synthetic Datasets & Licensing',
    ],
    status: 'DEPLOYED',
  },
  {
    code: 'OBJECT C',
    badge: 'STATUTORY COMPLIANCE',
    sigilType: 'compliance',
    title: 'Incidental Operations',
    description:
      'All such other lawful things as are necessary, incidental, or conducive to the attainment of the primary objects in full compliance with CAMA 2020.',
    bullets: [
      'CAMA 2020 Statutory Compliance',
      'Lawful Attainment of Objects',
      'Corporate Governance Assurance',
    ],
    status: 'STATUTORY',
  },
];

const ProofBanner: React.FC = () => {
  return (
    <section 
      id="what-we-do" 
      className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden border-t border-b border-[#35577D]/30 scroll-mt-20 bg-[#141E30]/95"
    >
      {/* Strategic Operations Chamber Environment */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <BackgroundField
          color="#38bdf8"
          opacity={0.18}
          nodes={28}
          className="h-full w-full absolute inset-0"
        />
        <div className="absolute inset-0 bg-radial-gradient from-[#1e3352]/40 via-[#141E30]/85 to-[#0c1522]" />
        <div className="absolute inset-0 bg-cyber-grid bg-[length:36px_36px] opacity-10" />
        <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-[#141E30] to-transparent pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-[#141E30] to-transparent pointer-events-none" />
      </div>

      <div className="w-full max-w-7xl mx-auto relative z-10 flex flex-col justify-between flex-grow">
        {/* Header: Immersive Chamber Title */}
        <div className="text-center pt-2 mb-6 shrink-0">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gradient-to-r from-[#141E30] to-[#35577D] border border-[#35577D]/60 text-[#CBD5E1] font-mono text-xs uppercase tracking-[2.5px] mb-2 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            OPERATIONS CHAMBER
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white tracking-tight mb-2">
            Capabilities in <span className="bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-400 text-gradient">Practice</span>
          </h2>

          <p className="text-xs sm:text-sm text-[#94A3B8] max-w-2xl mx-auto leading-relaxed font-sans mb-3">
            Tactical execution of statutory objects under governed intelligence. Flip any operational dossier to inspect systems, source code licensing, and compliance bounds.
          </p>

          <div className="flex justify-center overflow-x-auto py-1 my-1">
            <SplitFlapText
              words={[
                'AI & SOFTWARE ENGINE',
                'IT CONSULTANCY GRID',
                'IP COMMERCIALIZATION',
                'STATUTORY OPERATIONS'
              ]}
              fontSize={18}
              tileRadius={5}
              tileColor="#141E30"
              textColor="#f2d993"
              flipDuration={0.12}
              cycleDelay={2800}
              padTo={20}
            />
          </div>
        </div>

        {/* 4 Statutory Operational Dossier Artifacts */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 w-full flex-grow items-stretch my-auto py-2">
          {STATUTORY_OBJECTS.map((obj) => {
            // Status Pill Styling
            const statusStyle =
              obj.status === 'OPERATIONAL'
                ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                : obj.status === 'DEPLOYED'
                ? 'bg-amber-400/15 border-amber-400/40 text-amber-300'
                : 'bg-[#38BDF8]/15 border-[#38BDF8]/40 text-[#38BDF8]';

            // FRONT OF DOSSIER CARD
            const frontContent = (
              <div className="relative w-full h-full flex flex-col justify-between p-5 bg-gradient-to-b from-[#141E30]/95 via-[#0A101D]/95 to-[#141E30]/95 rounded-2xl border border-[#35577D]/60 overflow-hidden shadow-2xl group hover:border-amber-400/70 transition-all duration-300">
                {/* Top Hardware Header Bar */}
                <div className="relative z-10 flex items-center justify-between gap-2 pb-2 border-b border-[#35577D]/30">
                  <span className="px-2.5 py-1 rounded-md bg-[#080d1a]/90 border border-[#35577D]/60 text-[10px] font-mono text-[#CBD5E1] font-bold uppercase tracking-wider backdrop-blur-md shadow-md">
                    {obj.code}
                  </span>
                  <span className={`px-2.5 py-1 rounded-md text-[10px] font-mono font-bold uppercase border backdrop-blur-md shadow-md ${statusStyle}`}>
                    {obj.status}
                  </span>
                </div>

                {/* Middle Hero Object (High Authority 3D Relic Sigil) */}
                <div className="relative z-10 my-auto text-center py-4 flex flex-col items-center">
                  <div className="relative mb-3">
                    {/* Ambient Glow Halo behind Relic */}
                    <div className="absolute inset-0 bg-radial-gradient from-amber-400/20 via-transparent to-transparent rounded-full blur-xl group-hover:scale-125 transition-transform duration-500 pointer-events-none" />
                    <MoStarSigilRelic
                      type={obj.sigilType}
                      size={115}
                      className="group-hover:scale-105 transition-transform duration-300 drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)]"
                    />
                  </div>

                  <h3 className="font-display text-base sm:text-lg font-bold text-white group-hover:text-amber-300 transition-colors leading-snug drop-shadow-md max-w-[220px]">
                    {obj.title}
                  </h3>
                  <span className="inline-block text-[10px] font-mono text-[#38BDF8] mt-2 px-2.5 py-0.5 rounded-full bg-[#35577D]/25 border border-[#35577D]/50 uppercase tracking-wider">
                    {obj.badge}
                  </span>
                </div>

                {/* Bottom Action Footer */}
                <div className="relative z-10 pt-3 border-t border-[#35577D]/40 flex items-center justify-between text-xs font-mono text-[#93C5FD]">
                  <span className="flex items-center gap-1.5 text-[11px] text-[#94A3B8]">
                    <RotateCw className="w-3.5 h-3.5 text-amber-300 animate-spin" style={{ animationDuration: '8s' }} />
                    Click to Inspect
                  </span>
                  <span className="text-amber-300 font-bold text-[11px] uppercase tracking-wider">
                    Inspect Dossier ↺
                  </span>
                </div>
              </div>
            );

            // BACK OF DOSSIER CARD
            const backContent = (
              <div className="relative w-full h-full flex flex-col justify-between p-5 bg-gradient-to-b from-[#080d1a] via-[#141E30] to-[#080d1a] rounded-2xl border border-amber-400/70 overflow-y-auto text-white shadow-2xl">
                <div>
                  <div className="flex items-center justify-between pb-2.5 border-b border-[#35577D]/50 mb-3">
                    <h4 className="font-display text-base font-bold text-amber-300">
                      {obj.title}
                    </h4>
                    <span className="text-[9px] font-mono text-[#38BDF8] px-2 py-0.5 rounded bg-[#35577D]/30 border border-[#35577D]/60">
                      {obj.code}
                    </span>
                  </div>

                  <p className="text-xs text-[#CBD5E1] leading-relaxed font-light mb-3 font-sans">
                    {obj.description}
                  </p>

                  <ul className="space-y-1.5 text-[11px] text-[#CBD5E1] font-mono mb-3">
                    {obj.bullets.map((bullet, idx) => (
                      <li key={idx} className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2.5 border-t border-[#35577D]/40 flex items-center justify-between text-[11px] font-mono">
                  <span className="text-[#94A3B8]">CAMA 2020 Verified ✓</span>
                  <Link
                    to="/about"
                    onClick={(e) => e.stopPropagation()}
                    className="px-3 py-1 rounded-lg bg-amber-400 text-black font-bold text-[11px] hover:bg-amber-300 transition-colors inline-flex items-center gap-1 cursor-pointer"
                  >
                    View Charter <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            );

            return (
              <div key={obj.code} className="flex justify-center w-full">
                <FlipCard
                  front={frontContent}
                  back={backContent}
                  axis="y"
                  width="100%"
                  height={390}
                  radius={18}
                  background="transparent"
                  hoverScale={1.03}
                  tiltMax={10}
                  glare
                  glareOpacity={0.15}
                  shadow
                  shadowColor="#000000"
                  shadowOpacity={0.6}
                  ariaLabel={`Flip dossier card for ${obj.title}`}
                />
              </div>
            );
          })}
        </div>

        {/* Bottom Status Strip */}
        <div className="pt-3 pb-1 border-t border-[#35577D]/20 flex flex-col sm:flex-row items-center justify-between gap-1.5 text-[10px] sm:text-[11px] text-[#94A3B8] font-mono shrink-0">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            <span>MOSTAR INTELLIGENT SYSTEMS LTD · Strategic Operations Chamber · CAMA 2020 Compliant</span>
          </div>

          <div className="flex items-center gap-3">
            <Link to="/about" className="hover:text-white transition-colors">
              View Corporate Dossier →
            </Link>
            <span>·</span>
            <Link to="/docs" className="hover:text-white transition-colors">
              Principle Papers
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProofBanner;
