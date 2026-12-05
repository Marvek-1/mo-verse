import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, ExternalLink, CheckCircle2, ShieldAlert, ArrowRight, History } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ChatBot from '@/components/ChatBot';
import BackgroundField from '@/components/BackgroundField';
import { SYSTEM_UPDATES } from '@/data/updates';

const Updates: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#070b14] text-white overflow-x-hidden selection:bg-mostar-cyan/30 selection:text-mostar-cyan flex flex-col">
      <Navbar />

      <BackgroundField opacity={0.12} fadeMask={false} color="#22d3ee" className="h-full w-full pointer-events-none fixed inset-0 z-0" />
      <div className="fixed inset-0 bg-cyber-grid bg-[length:32px_32px] opacity-10 pointer-events-none z-0" />

      <main className="flex-grow">
        {/* Hero */}
        <section className="relative pt-28 sm:pt-32 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8 z-10">
          <div className="max-w-7xl mx-auto text-center">
            <span className="px-4 py-1.5 rounded-full bg-mostar-cyan/10 border border-mostar-cyan/30 text-mostar-cyan font-mono text-xs uppercase tracking-[2px] inline-block mb-4">
              Principle 02 Ledger
            </span>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6 tracking-tight">
              Updates & <span className="bg-blue-magenta-gradient text-gradient">Corrections</span>
            </h1>
            <p className="text-base sm:text-lg text-white/70 max-w-2xl mx-auto leading-relaxed font-light mb-6">
              Approved updates, newest first. A correction is a new entry beside the original, and the original stays. Nothing is erased.
            </p>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-white/70">
              <History className="w-4 h-4 text-mostar-cyan" />
              <span>Rule: Mistakes are corrected in the open.</span>
            </div>
          </div>
        </section>

        {/* Updates Stream */}
        <section className="relative z-10 py-8 px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto space-y-6">
            {SYSTEM_UPDATES.map((update, index) => (
              <motion.div
                key={update.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                className="p-6 sm:p-8 rounded-2xl glassmorphism border border-white/10 hover:border-mostar-cyan/30 transition-all relative"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-md bg-mostar-cyan/10 border border-mostar-cyan/30 text-[11px] font-mono text-mostar-cyan">
                      {update.kind}
                    </span>
                    <span className="text-xs font-mono text-white/50">
                      Component: <strong className="text-white/80">{update.component}</strong>
                    </span>
                  </div>
                  <time className="text-xs font-mono text-white/40">
                    {update.date}
                  </time>
                </div>

                <p className="text-white/90 text-sm sm:text-base leading-relaxed mb-4">
                  {update.summary}
                </p>

                {update.evidenceUrl && (
                  <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                    <span className="text-[11px] font-mono text-white/40">
                      Verified record
                    </span>
                    <Link
                      to={update.evidenceUrl}
                      className="text-xs font-mono text-mostar-cyan hover:underline inline-flex items-center gap-1"
                    >
                      How to check <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                )}
              </motion.div>
            ))}

            {/* Submission Notice */}
            <div className="p-6 rounded-2xl bg-[#060b18] border border-white/10 text-center">
              <h3 className="font-display text-lg font-bold text-white mb-2">
                Found an Error in Our Records?
              </h3>
              <p className="text-white/60 text-xs sm:text-sm max-w-lg mx-auto leading-relaxed mb-4">
                We welcome corrections from researchers, readers, and communities. All verified errata are permanently appended to this register.
              </p>
              <a
                href="mailto:covenant@mostarsystems.com?subject=Record%20Correction%20Submission"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-mono text-white transition-all border border-white/10"
              >
                Submit a Correction Notice <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <ChatBot />
    </div>
  );
};

export default Updates;
