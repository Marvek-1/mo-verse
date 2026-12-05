import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FileText, 
  ChevronDown, 
  ChevronUp, 
  ArrowRight, 
  CheckCircle2, 
  AlertTriangle, 
  BookOpen, 
  Scale, 
  ShieldCheck 
} from 'lucide-react';
import { PrinciplePaper } from '@/data/principles';

interface PrinciplePaperCardProps {
  paper: PrinciplePaper;
  number: number;
}

export const PrinciplePaperCard: React.FC<PrinciplePaperCardProps> = ({ paper, number }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="rounded-2xl bg-[#0b101e] border border-amber-500/20 hover:border-amber-400/50 transition-all duration-300 overflow-hidden flex flex-col justify-between shadow-[0_4px_24px_rgba(0,0,0,0.5)] group">
      <div className="p-6 sm:p-7">
        {/* Header badges */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded bg-amber-500/15 border border-amber-500/30 text-amber-300 font-mono text-xs font-semibold">
              Principle {String(number).padStart(2, '0')}
            </span>
            <span className="text-[11px] font-mono text-white/50">
              v{paper.version} · {paper.status}
            </span>
          </div>
          <span className="text-[10px] font-mono text-amber-400/70 border border-white/10 px-2 py-0.5 rounded-full bg-white/[0.02]">
            {paper.review}
          </span>
        </div>

        {/* Paper Title */}
        <h3 className="font-serif text-2xl sm:text-2xl font-bold text-white group-hover:text-amber-300 transition-colors mb-3 leading-snug">
          {paper.title}
        </h3>

        {/* Abstract */}
        <p className="text-white/70 text-sm leading-relaxed mb-4 font-light">
          {paper.abstract}
        </p>

        {/* Core Claim Box */}
        <div className="p-4 rounded-xl bg-black/40 border border-amber-500/20 mb-4">
          <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 font-bold block mb-1">
            Constitutional Claim
          </span>
          <p className="text-xs sm:text-sm text-amber-100/90 italic font-serif leading-relaxed">
            "{paper.claim}"
          </p>
        </div>

        {/* Expandable Guarantees vs Non-Guarantees Matrix */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="space-y-4 pt-2 border-t border-white/10 mt-4 overflow-hidden"
            >
              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-semibold mb-2 flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  What This Principle Guarantees:
                </h4>
                <div className="space-y-2">
                  {paper.guarantees.map((g, idx) => (
                    <div key={idx} className="p-2.5 rounded-lg bg-emerald-500/5 border border-emerald-500/20 text-xs">
                      <div className="flex items-start gap-2 text-emerald-300 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                        <span>{g.guarantee}</span>
                      </div>
                      <div className="pl-5 text-white/50 text-[11px] mt-1">
                        <strong className="text-white/70 font-mono text-[10px]">Does NOT Guarantee: </strong>
                        {g.nonGuarantee}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Defined Terms Preview */}
              {paper.definedTerms.length > 0 && (
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-amber-400 font-semibold mb-2">
                    Key Definitions:
                  </h4>
                  <div className="space-y-1.5 text-xs">
                    {paper.definedTerms.slice(0, 3).map((term, i) => (
                      <div key={i} className="text-white/75">
                        <strong className="text-white font-mono">{term.term}: </strong>
                        <span>{term.definition}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Card Footer Actions */}
      <div className="px-6 py-4 bg-black/30 border-t border-white/5 flex items-center justify-between">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-xs font-mono text-white/60 hover:text-white flex items-center gap-1 transition-colors"
        >
          <span>{isExpanded ? 'Hide Details' : 'View Guarantees & Terms'}</span>
          {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>

        <Link
          to={`/docs/principles/${paper.slug}`}
          className="text-xs font-mono text-amber-400 hover:text-amber-300 font-semibold flex items-center gap-1.5 group/btn"
        >
          <span>Read Full Paper</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
};
