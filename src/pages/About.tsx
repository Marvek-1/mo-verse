import React from 'react';
import { Shield, Heart, Scale, BookOpen, Users, Compass } from 'lucide-react';
import SplitFlapText from '@/components/ui/SplitFlapText';
import MoStarSigilRelic from '@/components/MoStarSigilRelic';
import { AnimatedSection } from '@/components/AnimatedSection';
import { ABOUT_DATA } from '@/data/about';

const valueIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  Memory: BookOpen,
  Consent: Heart,
  Accountability: Scale,
  Humility: Compass,
  Reciprocity: Users,
};

const About: React.FC = () => {
  return (
    <div className="flex-1 flex flex-col w-full pb-12">
      {/* Hero / Vision */}
      <section id="vision" className="relative pt-28 sm:pt-32 pb-12 px-4 sm:px-6 lg:px-8 z-10 scroll-mt-24">
        <AnimatedSection animation="fadeUp" className="max-w-7xl mx-auto text-center rounded-3xl bg-[#0a101d]/88 border border-[#35577D]/50 p-6 sm:p-8 backdrop-blur-md shadow-xl">
            <div className="inline-flex flex-wrap items-center justify-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#141E30] to-[#35577D] border border-[#35577D]/60 text-slate-200 font-mono text-xs uppercase tracking-[2px] mb-4 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse shrink-0" />
              <span>GOVERNANCE HALL · COVENANT & IDENTITY</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 tracking-tight">
              Who <span className="bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-400 text-gradient">We Are</span>
            </h1>

            <div className="my-5 flex justify-center overflow-x-hidden py-1">
              <SplitFlapText
                words={[
                  'AFRICAN SOVEREIGN AI',
                  'GOVERNED COGNITION',
                  'VERIFIABLE PROVENANCE',
                  'REASON BEFORE ANSWERS'
                ]}
                fontSize={20}
                tileRadius={5}
                tileColor="#141E30"
                textColor="#f2d993"
                flipDuration={0.12}
                cycleDelay={2800}
                padTo={20}
              />
            </div>

            <p className="text-lg sm:text-xl text-slate-100 max-w-3xl mx-auto leading-relaxed italic">
              "{ABOUT_DATA.vision}"
            </p>
        </AnimatedSection>
      </section>

      {/* Mission Section */}
      <section id="mission" className="relative z-10 py-6 px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <AnimatedSection animation="fadeUp" className="max-w-7xl mx-auto">
            <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-b from-[#141E30]/90 via-[#0A101D]/95 to-[#080d1a] border border-[#35577D]/60 relative overflow-hidden shadow-2xl backdrop-blur-xl">
              <div className="absolute top-0 right-0 w-64 h-64 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-3">
                Our Mission
              </h2>
              <p className="text-white/95 text-base sm:text-lg leading-relaxed font-sans font-normal mb-4">
                {ABOUT_DATA.canonicalDescription}
              </p>
              <p className="text-[#CBD5E1] text-sm sm:text-base leading-relaxed font-sans font-light mb-6">
                {ABOUT_DATA.mission}
              </p>
              <div className="flex flex-wrap gap-3 pt-4 border-t border-[#35577D]/40 text-xs font-mono text-[#94A3B8]">
                <span>Legal Title: <strong className="text-white">{ABOUT_DATA.legalName}</strong></span>
                <span>•</span>
                <span>RC Number: <strong className="text-amber-300 font-bold">{ABOUT_DATA.rcNumber}</strong></span>
                <span>•</span>
                <span>Jurisdiction: <strong className="text-white">{ABOUT_DATA.jurisdiction}</strong></span>
                <span>•</span>
                <span>Governing Act: <strong className="text-amber-300">{ABOUT_DATA.governingAct}</strong></span>
              </div>
            </div>
        </AnimatedSection>
      </section>

      {/* Statutory Objects of the Company (CAMA 2020) with 3D Relic Sigils */}
      <section className="relative z-10 py-12 px-4 sm:px-6 lg:px-8">
        <AnimatedSection animation="fadeUp" className="max-w-7xl mx-auto">
            <div className="text-center mb-10">
              <span className="text-xs font-mono text-amber-300 uppercase tracking-widest block mb-2">
                Corporate Memorandum & Charter · CAMA 2020
              </span>
              <h2 className="font-display text-3xl font-bold text-white">
                Statutory Corporate Objects
              </h2>
              <p className="text-[#94A3B8] text-xs sm:text-sm max-w-2xl mx-auto mt-2 font-sans font-light">
                Formal business objects established for <strong className="text-white font-medium">{ABOUT_DATA.legalName}</strong> under legal charter.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {ABOUT_DATA.statutoryObjects.map((obj) => {
                const isPrimary = obj.code === 'Primary Object';
                const sigilType = isPrimary
                  ? 'engineering'
                  : obj.code === 'Object A'
                  ? 'consultancy'
                  : obj.code === 'Object B'
                  ? 'ip'
                  : 'compliance';

                return (
                  <div
                    key={obj.code}
                    className={`p-6 sm:p-8 rounded-2xl border transition-all flex flex-col justify-between ${
                      isPrimary
                        ? 'bg-gradient-to-b from-[#141E30] to-[#0A101D] border-amber-400/60 shadow-[0_0_30px_rgba(250,204,21,0.15)]'
                        : 'bg-[#080d1a]/90 border-[#35577D]/60 hover:border-amber-400/50'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div className="flex items-center gap-3">
                        <MoStarSigilRelic type={sigilType} size={64} className="shrink-0" />
                        <div>
                          <span className="px-2.5 py-0.5 rounded-full bg-amber-400/15 border border-amber-400/40 text-[10px] font-mono text-amber-300 font-bold uppercase tracking-wider block w-max mb-1">
                            {obj.code}
                          </span>
                          <h3 className="font-display text-lg font-bold text-white">
                            {obj.title}
                          </h3>
                        </div>
                      </div>
                    </div>

                    <p className="text-xs text-[#CBD5E1] leading-relaxed font-sans font-light mb-4">
                      {obj.description}
                    </p>

                    <div className="pt-3 border-t border-[#35577D]/40 text-[11px] font-mono text-[#38BDF8] flex items-center justify-between">
                      <span>Statutory Status: REGISTERED · PILOT</span>
                      <span>CAMA 2020 Registered</span>
                    </div>
                  </div>
                );
              })}
            </div>
        </AnimatedSection>
      </section>

      {/* Corporate Values */}
      <section className="relative z-10 py-12 px-4 sm:px-6 lg:px-8">
        <AnimatedSection animation="fadeUp" className="max-w-7xl mx-auto">
            <div className="text-center mb-10">
              <span className="text-xs font-mono text-amber-300 uppercase tracking-widest block mb-2">
                Moral & Ethical Operating Principles
              </span>
              <h2 className="font-display text-3xl font-bold text-white">
                Covenant Values
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {ABOUT_DATA.values.map((v) => {
                const IconComp = valueIcons[v.name] || Shield;
                return (
                  <div
                    key={v.name}
                    className="p-6 rounded-2xl bg-[#080d1a]/90 border border-[#35577D]/60 hover:border-amber-400/50 transition-all"
                  >
                    <div className="w-10 h-10 rounded-xl bg-amber-400/10 border border-amber-400/30 flex items-center justify-center text-amber-300 mb-3">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-white mb-2">
                      {v.name}
                    </h3>
                    <p className="text-xs text-[#CBD5E1] leading-relaxed font-sans font-light">
                      {v.text}
                    </p>
                  </div>
                );
              })}
            </div>
        </AnimatedSection>
      </section>
    </div>
  );
};

export default About;
