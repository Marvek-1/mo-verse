import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Microscope, Coins, Sparkles, Send, CheckCircle2 } from 'lucide-react';
import SplitFlapText from '@/components/ui/SplitFlapText';
import { AnimatedSection } from '@/components/AnimatedSection';

interface Gate {
  id: string;
  name: string;
  tag: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
  details: string;
  color: string;
  glow: string;
}

const GATES: Gate[] = [
  {
    id: 'build',
    name: 'BUILD',
    tag: 'Developers & Engineers',
    icon: Code2,
    description: 'Developers who want to build on MoStar.',
    details: 'Integrate through our Platform API, write MoScript bounded routines, or build verifiable health apps.',
    color: 'from-amber-400 to-yellow-500',
    glow: 'border-amber-400 shadow-[0_0_30px_rgba(250,204,21,0.35)]',
  },
  {
    id: 'research',
    name: 'RESEARCH',
    tag: 'Scientists & Evaluators',
    icon: Microscope,
    description: 'Researchers who want to test, critique or extend the work.',
    details: 'Examine our formal principle papers, audit absence assertions, run benchmark evaluations against real-world stores.',
    color: 'from-emerald-400 to-teal-500',
    glow: 'border-emerald-400 shadow-[0_0_30px_rgba(52,211,153,0.35)]',
  },
  {
    id: 'fund',
    name: 'FUND',
    tag: 'Allies & Patrons',
    icon: Coins,
    description: 'Funders who want to support governed, African-rooted AI.',
    details: 'Provide computational resources, endowment support, or long-term operational backing for open-science public goods.',
    color: 'from-[#38BDF8] to-blue-600',
    glow: 'border-[#38BDF8] shadow-[0_0_30px_rgba(56,189,248,0.35)]',
  },
  {
    id: 'share-knowledge',
    name: 'SHARE KNOWLEDGE',
    tag: 'Language Keepers & Elders',
    icon: Sparkles,
    description: 'Knowledge holders, elders and language keepers.',
    details: 'Consent comes first, and you can withdraw at any time. We hold testimony with named source attribution and strict exit guarantees.',
    color: 'from-pink-400 to-purple-500',
    glow: 'border-pink-400 shadow-[0_0_30px_rgba(244,114,182,0.35)]',
  },
];

const Join: React.FC = () => {
  const [selectedGate, setSelectedGate] = useState<string>('build');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const activeGateObj = GATES.find((g) => g.id === selectedGate) || GATES[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    const subject = encodeURIComponent(`Join the Circle: ${activeGateObj.name} (${activeGateObj.tag})`);
    const body = encodeURIComponent(
      `Name / Handle: ${name.trim()}\nEmail: ${email.trim()}\nGate: ${activeGateObj.name}\nMessage:\n${message.trim()}\n`
    );
    window.location.href = `mailto:flamearc@mostarsystems.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <div className="flex-1 flex flex-col w-full pt-28 sm:pt-32 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto justify-between">
      {/* Chamber Header */}
      <AnimatedSection animation="fadeUp" className="text-center mb-10 rounded-3xl bg-[#0a101d]/88 border border-[#35577D]/50 p-6 sm:p-8 backdrop-blur-md shadow-xl">
          <div className="inline-flex flex-wrap items-center justify-center gap-2 px-4 py-1.5 rounded-full bg-amber-400/15 border border-amber-400/40 text-amber-200 font-mono text-xs uppercase tracking-[2px] mb-4 max-w-full text-center leading-snug">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse shrink-0" />
            <span>CIRCLE CHAMBER · PARTICIPATION & RECIPROCITY</span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-display font-bold tracking-tight text-white mb-3 leading-tight break-words">
            Join the <span className="bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-400 text-gradient">Circle</span>
          </h1>

          <div className="my-4 flex justify-center overflow-x-hidden py-1">
            <SplitFlapText
              words={[
                'BUILD ON MOSTAR',
                'RESEARCH & AUDIT',
                'FUND OPEN SCIENCE',
                'SHARE KNOWLEDGE'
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

          <p className="text-sm sm:text-base text-slate-200 max-w-2xl mx-auto leading-relaxed font-sans">
            Choose an illuminated gate around the central platform to enter the circle.
            <span className="block text-amber-300 font-mono text-xs sm:text-sm mt-2">
              "Consent comes first, and you can withdraw at any time."
            </span>
          </p>
      </AnimatedSection>

      {/* Spatial Circular Platform & 4 Illuminated Gates */}
      <AnimatedSection animation="slideUp" className="relative my-8 py-8 flex flex-col items-center justify-center">
          {/* Central Platform Disk */}
          <div className="relative w-full max-w-4xl p-8 sm:p-12 rounded-3xl bg-gradient-to-b from-[#141E30]/90 via-[#0A101D]/95 to-[#080d1a] border border-[#35577D]/60 shadow-[0_20px_80px_rgba(0,0,0,0.8)] backdrop-blur-xl overflow-hidden">
            {/* Ambient Circular Glow Ring in Chamber */}
            <div className="absolute inset-0 bg-radial-gradient from-amber-400/15 via-[#38BDF8]/5 to-transparent opacity-70 pointer-events-none" />

            {/* Central Monad Symbol */}
            <div className="text-center mb-8 relative z-10">
              <div className="w-16 h-16 mx-auto mb-2 rounded-full bg-[#141E30] border border-amber-400/50 flex items-center justify-center shadow-[0_0_25px_rgba(250,204,21,0.3)]">
                <span className="text-amber-300 text-2xl font-bold">✦</span>
              </div>
              <span className="font-mono text-[10px] text-amber-300/80 tracking-[3px] uppercase">
                COVENANT PLATFORM
              </span>
            </div>

            {/* 4 Illuminated Gates Grid (Arranged in Circular Chamber Quad) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 relative z-10 mb-8">
              {GATES.map((gate, gateIdx) => {
                const GateIcon = gate.icon;
                const isSelected = selectedGate === gate.id;

                return (
                  <button
                    key={gate.id}
                    onClick={() => {
                      setSelectedGate(gate.id);
                      setSubmitted(false);
                    }}
                    className={`p-5 rounded-2xl border text-left transition-all duration-300 relative group cursor-pointer ${
                      isSelected
                        ? `bg-[#141E30] ${gate.glow} scale-[1.02]`
                        : 'bg-[#080d1a]/90 border-[#35577D]/50 hover:border-amber-400/50 hover:bg-[#141E30]/80'
                    }`}
                  >
                    {/* Top Gate Badge */}
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center border transition-colors shrink-0 ${
                          isSelected
                            ? 'bg-amber-400/20 border-amber-400 text-amber-300'
                            : 'bg-[#141E30] border-[#35577D]/60 text-[#CBD5E1] group-hover:text-amber-300'
                        }`}
                      >
                        <GateIcon className="w-5 h-5" />
                      </div>
                      <span
                        className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full border whitespace-nowrap ${
                          isSelected
                            ? 'bg-amber-400/20 border-amber-400/60 text-amber-300'
                            : 'bg-[#0d1526] border-[#35577D]/50 text-slate-300'
                        }`}
                      >
                        GATE 0{gateIdx + 1}
                      </span>
                    </div>

                    <h3 className="font-display text-lg font-bold text-white mb-1 group-hover:text-amber-300 transition-colors leading-snug">
                      {gate.name}
                    </h3>
                    <p className="text-xs font-mono text-[#38BDF8] mb-2 font-medium leading-snug">
                      {gate.tag}
                    </p>
                    <p className="text-xs text-slate-200 leading-relaxed font-sans">
                      {gate.description}
                    </p>

                    {/* Active Gate Indicator Beam */}
                    {isSelected && (
                      <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-12 h-1 bg-gradient-to-r from-amber-300 to-yellow-500 rounded-full shadow-[0_0_12px_rgba(250,204,21,0.9)]" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Form Portal inside Active Gate */}
            <div className="relative z-10 pt-6 border-t border-[#35577D]/50 bg-[#080d1a]/90 rounded-2xl p-6 sm:p-8 border border-[#35577D]/60 shadow-2xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-lg bg-amber-400/10 border border-amber-400/30 flex items-center justify-center text-amber-300 font-bold">
                  ✓
                </div>
                <div>
                  <h4 className="font-display text-xl font-bold text-white">
                    Selected Gate: {activeGateObj.name}
                  </h4>
                  <p className="text-xs font-mono text-[#38BDF8]">
                    {activeGateObj.details}
                  </p>
                </div>
              </div>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-6 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-center"
                >
                  <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto mb-2" />
                  <h5 className="font-display text-lg font-bold text-white mb-1">
                    Email Client Opened
                  </h5>
                  <p className="text-xs text-emerald-200/80 font-mono">
                    Thank you, {name}. If your email client did not open automatically, email flamearc@mostarsystems.com directly.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 font-sans text-xs">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-mono text-[#CBD5E1] mb-1">
                        Full Name / Handle *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Dr. Amina Bello or @dev_node"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#141E30] border border-[#35577D]/60 text-white placeholder-white/30 focus:outline-none focus:border-amber-400 font-mono text-xs transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-mono text-[#CBD5E1] mb-1">
                        Electronic Mail *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="e.g. amina@institution.org"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#141E30] border border-[#35577D]/60 text-white placeholder-white/30 focus:outline-none focus:border-amber-400 font-mono text-xs transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono text-[#CBD5E1] mb-1">
                      Statement of Reciprocity & Intent
                    </label>
                    <textarea
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your background, research interest, or computational resources..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#141E30] border border-[#35577D]/60 text-white placeholder-white/30 focus:outline-none focus:border-amber-400 font-mono text-xs transition-colors"
                    />
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <span className="text-[10px] font-mono text-[#94A3B8]">
                      🔒 Encrypted transmission · Exit guarantees honored
                    </span>

                    <button
                      type="submit"
                      className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-400 text-black font-bold font-mono text-xs hover:brightness-110 transition-all inline-flex items-center gap-2 cursor-pointer shadow-[0_0_20px_rgba(250,204,21,0.3)]"
                    >
                      Transmit Gate Intent <Send className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
      </AnimatedSection>

      <div className="text-center text-[#94A3B8] font-mono text-xs border-t border-[#35577D]/20 pt-6">
        © {new Date().getFullYear()} MoStar Intelligent Systems — Circle Chamber
      </div>
    </div>
  );
};

export default Join;
