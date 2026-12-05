import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Scale, 
  ShieldCheck, 
  Search, 
  Database, 
  FileCheck2, 
  AlertCircle, 
  Terminal, 
  Hash, 
  CheckCircle2, 
  RotateCcw, 
  ArrowRight,
  ExternalLink
} from 'lucide-react';
import { Link } from 'react-router-dom';

interface SampleQuery {
  id: string;
  title: string;
  query: string;
  category: string;
  recordsFound: number;
  absenceField?: string;
  sources: { id: string; title: string; hash: string }[];
  resultSummary: string;
  correctionLog?: { originalError: string; correction: string; timestamp: string };
}

const PRESET_QUERIES: SampleQuery[] = [
  {
    id: 'query-1',
    title: 'Kilwa District Boundary Dispute',
    query: 'Are there active land rights or territorial disputes recorded for Kilwa District Block 4?',
    category: 'Sovereign Records',
    recordsFound: 0,
    absenceField: 'Active disputes: 0 matching records found. 1 historical dispute settled (2024-11).',
    sources: [
      { id: 'SRC-KE-KW-2024-09', title: 'Kilwa Lands Registry Seal v4.2', hash: 'e3b0c442...98b2' },
      { id: 'SRC-AU-DISP-0881', title: 'AU Continental Cadastral Archive', hash: '8f4321b...a19c' }
    ],
    resultSummary: 'None active in current read-only store. The query ran against AU Continental Cadastral partition #41. System reports absence rather than generating speculative or unverified status.',
    correctionLog: {
      originalError: 'Old 2023 surveyor provisional flag flagged as "contested"',
      correction: 'Rectified by Gazette Notice 910/24 with twin-column errata pair attached without erasure.',
      timestamp: '2024-11-18 14:22 UTC'
    }
  },
  {
    id: 'query-2',
    title: 'Trans-Sahel Space-Weather Telemetry',
    query: 'Evaluate geomagnetic storm ionospheric distortion index along trans-Sahel logistics route S-7.',
    category: 'Geospatial & Space Weather',
    recordsFound: 3,
    sources: [
      { id: 'SRC-NOAA-SWPC-M3', title: 'Solar Wind Proton Telemetry Feed', hash: '3a189f...55bc' },
      { id: 'SRC-AFRI-SAT-02', title: 'AFRISA Sovereign Orbital Ground Station', hash: '77c01b...ef80' },
      { id: 'SRC-RADX-CORR-7', title: 'RAD-X Vector Surveillance Node 12', hash: 'b5e199...021d' }
    ],
    resultSummary: 'Kp index 3.8 (Moderate disturbance). Ionospheric delay delta: +4.2ms. Unambiguous telemetry verified across dual sensors. Drone corridors S-7A and S-7B cleared for autonomous flight with optical fallback active.',
  },
  {
    id: 'query-3',
    title: 'SANKOFA Restorative Fund Allocation',
    query: 'Audit historical resource extraction restitution status for Lake Chad Basin watershed restoration project.',
    category: 'Restorative Governance',
    recordsFound: 2,
    sources: [
      { id: 'SRC-SANKOFA-LC-01', title: 'Nyame Healer Watershed Audit 2026', hash: '29fa01...d87e' },
      { id: 'SRC-NEON-COH-994', title: 'NeonDB Community Consensus Proof #994', hash: '990ac4...bc33' }
    ],
    resultSummary: '4,280,000 MoStar Sovereign Credits committed. 84 community solar pumping wells completed with direct democratic signature verification. 0 unrecorded expenditures detected in the hash lineage.',
  }
];

export const TruthEngineSandbox: React.FC = () => {
  const [selectedPreset, setSelectedPreset] = useState<SampleQuery>(PRESET_QUERIES[0]);
  const [activeStep, setActiveStep] = useState<number>(0);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [executionReceipt, setExecutionReceipt] = useState<string | null>(null);

  const handleRunCheck = () => {
    setIsRunning(true);
    setActiveStep(1);
    setExecutionReceipt(null);

    // Step sequence simulating the Truth Engine 3.0 pipeline
    setTimeout(() => {
      setActiveStep(2);
      setTimeout(() => {
        setActiveStep(3);
        setTimeout(() => {
          setActiveStep(4);
          setIsRunning(false);
          setExecutionReceipt(`0x${Math.random().toString(16).substring(2, 10)}${Math.random().toString(16).substring(2, 10)}`);
        }, 600);
      }, 700);
    }, 600);
  };

  return (
    <div className="rounded-3xl bg-[#090d19] border border-amber-500/25 p-6 sm:p-8 relative overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.6)]">
      {/* Background cyber grid */}
      <div className="absolute inset-0 bg-cyber-grid bg-[length:24px_24px] opacity-10 pointer-events-none" />
      <div className="absolute -top-24 -right-24 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-amber-500/15 relative z-10">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-[10px] font-mono uppercase tracking-widest text-amber-300">
              Interactive Testbed
            </span>
            <span className="text-xs font-mono text-emerald-400 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Principle 01 & 02 Engine
            </span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight">
            Truth Engine 3.0 Verification Sandbox
          </h3>
          <p className="text-white/60 text-xs sm:text-sm mt-1 max-w-2xl font-light">
            Simulate a bounded, read-only query. Observe how MoStar links every answer to stored records, explicitly asserts absence without hallucination, and seals history non-destructively.
          </p>
        </div>

        <Link
          to="/docs/principles/answer-from-what-we-hold"
          className="inline-flex items-center gap-1.5 text-xs font-mono text-amber-400 hover:text-amber-300 transition-colors whitespace-nowrap"
        >
          <span>Principle 01 Paper</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Preset Selector */}
      <div className="py-6 relative z-10">
        <label className="text-xs font-mono uppercase tracking-wider text-white/50 block mb-2.5">
          Select Sample Inquiry Scenario:
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {PRESET_QUERIES.map((preset) => (
            <button
              key={preset.id}
              onClick={() => {
                setSelectedPreset(preset);
                setActiveStep(0);
                setExecutionReceipt(null);
              }}
              className={`p-3.5 rounded-xl border text-left transition-all relative ${
                selectedPreset.id === preset.id
                  ? 'bg-amber-500/10 border-amber-400/80 shadow-[0_0_15px_rgba(245,158,11,0.2)]'
                  : 'bg-white/[0.02] border-white/10 hover:border-amber-500/30 hover:bg-white/[0.04]'
              }`}
            >
              <div className="flex items-center justify-between text-[10px] font-mono text-amber-400 mb-1">
                <span>{preset.category}</span>
                {selectedPreset.id === preset.id && (
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                )}
              </div>
              <h4 className="text-xs font-semibold text-white leading-snug">
                {preset.title}
              </h4>
            </button>
          ))}
        </div>
      </div>

      {/* Query Terminal Box */}
      <div className="bg-black/60 rounded-2xl border border-white/10 p-5 mb-6 relative z-10 font-mono">
        <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10 text-xs text-white/40">
          <div className="flex items-center gap-2">
            <Terminal className="w-3.5 h-3.5 text-amber-400" />
            <span>query.adjudicate(readOnly: true, storeBound: true)</span>
          </div>
          <span className="text-[10px] text-amber-400/80 uppercase">Ubuntu Consensus Gate</span>
        </div>

        <div className="text-sm text-white/90 mb-4 pl-3 border-l-2 border-amber-500/60 leading-relaxed font-sans">
          "{selectedPreset.query}"
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <div className="flex items-center gap-4 text-xs text-white/50">
            <span className="flex items-center gap-1.5">
              <Database className="w-3.5 h-3.5 text-amber-400" />
              Partition: Partition-41
            </span>
            <span className="flex items-center gap-1.5">
              <Scale className="w-3.5 h-3.5 text-amber-400" />
              Guardian: Woo (Advisor)
            </span>
          </div>

          <button
            onClick={handleRunCheck}
            disabled={isRunning}
            className="px-5 py-2 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-semibold text-xs font-mono uppercase tracking-wider shadow-[0_0_15px_rgba(245,158,11,0.3)] transition-all disabled:opacity-50 flex items-center gap-2"
          >
            {isRunning ? (
              <>
                <span className="w-3 h-3 border-2 border-black border-t-transparent rounded-full animate-spin" />
                <span>Verifying Sources...</span>
              </>
            ) : (
              <>
                <FileCheck2 className="w-3.5 h-3.5" />
                <span>Execute Verifiable Check</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* 4-Step Pipeline Visualizer */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6 relative z-10">
        {/* Step 1 */}
        <div
          className={`p-3.5 rounded-xl border transition-all ${
            activeStep >= 1
              ? 'bg-amber-500/10 border-amber-500/40 text-amber-300'
              : 'bg-white/[0.01] border-white/5 text-white/40'
          }`}
        >
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10px] font-mono">01. PRE-SCREEN</span>
            {activeStep >= 1 && <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />}
          </div>
          <div className="text-xs font-semibold text-white">Covenant Gate</div>
          <div className="text-[10px] text-white/60 mt-0.5">Constitutional bounds check</div>
        </div>

        {/* Step 2 */}
        <div
          className={`p-3.5 rounded-xl border transition-all ${
            activeStep >= 2
              ? 'bg-amber-500/10 border-amber-500/40 text-amber-300'
              : 'bg-white/[0.01] border-white/5 text-white/40'
          }`}
        >
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10px] font-mono">02. QUERY</span>
            {activeStep >= 2 && <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />}
          </div>
          <div className="text-xs font-semibold text-white">Store Search</div>
          <div className="text-[10px] text-white/60 mt-0.5">Bounded read-only partition</div>
        </div>

        {/* Step 3 */}
        <div
          className={`p-3.5 rounded-xl border transition-all ${
            activeStep >= 3
              ? 'bg-amber-500/10 border-amber-500/40 text-amber-300'
              : 'bg-white/[0.01] border-white/5 text-white/40'
          }`}
        >
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10px] font-mono">03. CONSENSUS</span>
            {activeStep >= 3 && <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />}
          </div>
          <div className="text-xs font-semibold text-white">Dual Model Logic</div>
          <div className="text-[10px] text-white/60 mt-0.5">DCX1 & DCX2 verification</div>
        </div>

        {/* Step 4 */}
        <div
          className={`p-3.5 rounded-xl border transition-all ${
            activeStep >= 4
              ? 'bg-amber-500/10 border-amber-500/40 text-amber-300'
              : 'bg-white/[0.01] border-white/5 text-white/40'
          }`}
        >
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10px] font-mono">04. LINEAGE</span>
            {activeStep >= 4 && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
          </div>
          <div className="text-xs font-semibold text-white">Sealed Receipt</div>
          <div className="text-[10px] text-white/60 mt-0.5">Immutable hash ledger</div>
        </div>
      </div>

      {/* Verification Output Box */}
      <AnimatePresence>
        {activeStep >= 3 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-5 rounded-2xl bg-black/50 border border-amber-500/30 relative z-10 space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/10">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                  Verifiable Ground Truth Response
                </span>
              </div>
              {executionReceipt && (
                <span className="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-[10px] font-mono text-emerald-400 flex items-center gap-1">
                  <Hash className="w-3 h-3" />
                  Receipt: {executionReceipt}
                </span>
              )}
            </div>

            {/* Answer statement */}
            <p className="text-sm text-white/90 leading-relaxed font-sans">
              {selectedPreset.resultSummary}
            </p>

            {/* Explicit absence indicator if applicable */}
            {selectedPreset.absenceField && (
              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/25 flex items-start gap-2.5 text-xs text-amber-200">
                <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="font-mono text-amber-300 block">Absence Statement (Principle 01):</strong>
                  <span>{selectedPreset.absenceField}</span>
                </div>
              </div>
            )}

            {/* Cited Sources */}
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-white/40 block mb-2">
                Linked Store Records ({selectedPreset.sources.length} Verified Sources):
              </span>
              <div className="grid sm:grid-cols-2 gap-2">
                {selectedPreset.sources.map((src) => (
                  <div
                    key={src.id}
                    className="p-2.5 rounded-lg bg-white/[0.02] border border-white/10 flex items-center justify-between text-xs font-mono"
                  >
                    <div>
                      <span className="text-amber-400 font-semibold block">{src.id}</span>
                      <span className="text-white/70 text-[11px] font-sans">{src.title}</span>
                    </div>
                    <span className="text-[10px] text-white/40">{src.hash}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Non-destructive twin-column correction log if present */}
            {selectedPreset.correctionLog && (
              <div className="p-3.5 rounded-xl bg-purple-500/10 border border-purple-500/20 text-xs font-mono">
                <div className="flex items-center justify-between mb-1 text-purple-300 font-bold">
                  <span>Twin-Column Errata Ledger (Principle 02):</span>
                  <span className="text-[10px] text-white/50">{selectedPreset.correctionLog.timestamp}</span>
                </div>
                <div className="grid sm:grid-cols-2 gap-2 text-[11px] mt-1.5">
                  <div className="p-2 rounded bg-black/40 border border-red-500/20 text-red-300/80">
                    <span className="text-[9px] uppercase tracking-wider block text-red-400 mb-0.5">Historical Stumble (Kept on record)</span>
                    {selectedPreset.correctionLog.originalError}
                  </div>
                  <div className="p-2 rounded bg-black/40 border border-emerald-500/20 text-emerald-300/80">
                    <span className="text-[9px] uppercase tracking-wider block text-emerald-400 mb-0.5">Subsequent Stride (Paired correction)</span>
                    {selectedPreset.correctionLog.correction}
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
