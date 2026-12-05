import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Code2,
  Terminal,
  ShieldCheck,
  CheckCircle2,
  Copy,
  Check,
  Zap,
  BookOpen,
  Lock,
  GitBranch,
  Layers,
  ArrowRight
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ChatBot from '@/components/ChatBot';
import BackgroundField from '@/components/BackgroundField';
import BlinkingSquares from '@/components/BlinkingSquares';
import SplitFlapText from '@/components/ui/SplitFlapText';

interface CodeSnippet {
  id: string;
  title: string;
  filename: string;
  badge: string;
  description: string;
  code: string;
}

const SAMPLE_ROUTINES: CodeSnippet[] = [
  {
    id: 'routine-audit',
    title: 'SANKOFA Ledger Audit & Provenance Seal',
    filename: 'SANKOFA_ProvenanceSeal.ms',
    badge: 'BOUNDED EXECUTION',
    description: 'Verifies factual claims against the local store, creates an immutable block hash, and logs the citation lineage side-by-side with corrections.',
    code: `// MoScripts v1.2 — SANKOFA Provenance Seal
routine SANKOFA_ProvenanceSeal(claim: ClaimRef, store: KnowledgeGraph) -> AuditVerdict {
    bounded_step_limit = 256;
    
    // Step 1: Query deterministic citation gate
    let sources = store.queryCitations(claim.id);
    if (sources.length == 0) {
        return AuditVerdict::AbsenceReported {
            claim_id: claim.id,
            checked_at: Timestamp::now(),
            proof: "NO_RECORD_FOUND"
        };
    }

    // Step 2: Generate Merkle hash for lineage tracking
    let merkle_root = HashChain::compute(claim, sources);

    // Step 3: Seal on immutable ledger (Revision, Not Deletion)
    Ledger::appendBlock({
        claim_hash: claim.content_hash,
        citation_root: merkle_root,
        author: "The Flame Architect",
        human_signoff_required: true
    });

    return AuditVerdict::Verified {
        confidence: 0.992,
        citation_count: sources.length,
        merkle_root: merkle_root
    };
}`,
  },
  {
    id: 'routine-sentinel',
    title: 'SENTINEL-47 Outbreak Signal Filter',
    filename: 'Sentinel_SignalFilter.ms',
    badge: 'PROTOTYPE GATE',
    description: 'Reads multi-source IoT disease telemetry, calculates epidemiological threat probability, and flags recommendations for certified human review.',
    code: `// MoScripts v1.2 — SENTINEL-47 Signal Filter
routine Sentinel_SignalFilter(telemetry: DiseaseFeed) -> ClinicalRecommendation {
    bounded_step_limit = 512;
    
    // Step 1: Filter raw IoT signal for sensor noise
    let clean_feed = telemetry.filterNoise(max_variance = 0.05);

    // Step 2: Compute spatial hazard index via PostGIS
    let hazard_level = SpatialIndex::evaluateHazard(clean_feed.coordinates);

    // Step 3: Human Authority Gavel — Models Propose, People Decide
    if (hazard_level > 0.75) {
        return ClinicalRecommendation::FlagForHumanReview {
            region: "Akwa Ibom Pilot Corridor",
            hazard_score: hazard_level,
            suggested_prepositioning: ["Medical Kits", "PPE", "Diagnostic Testing"],
            action_status: "PENDING_HUMAN_CRYPTOGRAPHIC_APPROVAL"
        };
    }

    return ClinicalRecommendation::NominalMonitoring;
}`,
  },
  {
    id: 'routine-deepcal',
    title: 'DeepCAL Neutrosophic Supply Router',
    filename: 'DeepCAL_SupplyPreposition.ms',
    badge: 'LOGISTICS SUITE',
    description: 'Calculates optimal medical supply prepositioning scores using Neutrosophic-AHP, TOPSIS, and Grey Theory across African supply corridors.',
    code: `// MoScripts v1.2 — DeepCAL Supply Prepositioning
routine DeepCAL_SupplyPreposition(nodes: List<MedicalCenter>, supplies: CargoManifest) -> DispatchPlan {
    bounded_step_limit = 1024;
    
    // Step 1: Neutrosophic-AHP weight matrix
    let ahp_matrix = Neutrosophic::computeWeights(
        urgency = 0.40,
        population_density = 0.30,
        transit_friction = 0.35
    );

    // Step 2: TOPSIS ideal solution ranking
    let ranked_destinations = TOPSIS::rankNodes(nodes, ahp_matrix);

    // Step 3: Grey Theory uncertainty bound
    let grey_uncertainty = GreyTheory::modelFriction(ranked_destinations);

    return DispatchPlan {
        top_node: ranked_destinations[0].id,
        suggested_route: "Sovereign Transport Axis Alpha",
        uncertainty_bounds: grey_uncertainty,
        human_approval_gate: "REQUIRED_OPERATOR_SIGNATURE"
    };
}`,
  },
];

export const MoScriptsPage: React.FC = () => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleCopy = (id: string, code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="min-h-screen bg-[#141E30] bg-navy-mirage-canvas text-white overflow-x-hidden selection:bg-amber-400/30 selection:text-amber-300 flex flex-col font-sans">
      <Navbar />

      {/* Atmospheric Background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <BackgroundField opacity={0.16} fadeMask={false} color="#38bdf8" className="h-full w-full absolute inset-0" />
        <BlinkingSquares
          squareSize={14}
          gap={4}
          color="#d7b56d"
          maxOpacity={0.18}
          minOpacity={0.02}
          twinkleProbability={0.02}
          twinkleSpeed={0.02}
          fadeMask={false}
          className="absolute inset-0 opacity-60"
        />
        <div className="absolute inset-0 bg-radial-gradient from-[#1e3352]/35 via-[#141E30]/85 to-[#0c1522]" />
        <div className="absolute inset-0 bg-cyber-grid bg-[length:36px_36px] opacity-10" />
      </div>

      <main className="flex-grow relative z-10 pt-28 sm:pt-32 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        {/* Header Hero */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#141E30] to-[#35577D] border border-[#35577D]/60 text-[#CBD5E1] font-mono text-xs uppercase tracking-[2.5px] mb-4 shadow-sm">
            <Terminal className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span>MOIS RUNTIME SPECIFICATION · MOSCRIPTS (.MS)</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 tracking-tight">
            MoScripts <span className="bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-400 text-gradient">.ms</span>
          </h1>

          <div className="my-6 flex justify-center overflow-x-auto py-1">
            <SplitFlapText
              words={[
                'BOUNDED SYNTAX RUNTIME',
                'SANKOFA PROVENANCE SEAL',
                'DETERMINISTIC VERIFICATION',
                'HUMAN AUTHORITY GAVEL'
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

          <p className="text-base sm:text-lg text-[#CBD5E1] max-w-3xl mx-auto leading-relaxed font-light">
            A small, verifiable runtime language for describing, sealing, and cryptographically executing governed routines within the MoStar Grid. Engineered for deterministic safety, mandatory citation linking, and zero un-bounded execution.
          </p>
        </div>

        {/* 4 Core Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {[
            {
              title: 'Bounded Step Execution',
              desc: 'Every routine declares an explicit maximum step limit (`bounded_step_limit = 256`), eliminating runaway recursion or infinite loops.',
              icon: ShieldCheck,
              badge: 'SAFETY'
            },
            {
              title: 'Mandatory Citation Gate',
              desc: 'State mutations cannot occur without linking every output to verified records held in the Neo4j cognitive store.',
              icon: BookOpen,
              badge: 'PROVENANCE'
            },
            {
              title: 'Immutable Ledger Seal',
              desc: 'Executed routines generate a cryptographic Merkle hash block recorded on the SANKOFA provenance ledger.',
              icon: Lock,
              badge: 'IMMUTABLE'
            },
            {
              title: 'Human Gavel Sign-off',
              desc: 'Irreversible operational workflows require human cryptographic signature sign-off before field execution.',
              icon: GitBranch,
              badge: 'SOVEREIGNTY'
            }
          ].map((pillar, idx) => {
            const IconComp = pillar.icon;
            return (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-gradient-to-b from-[#141E30]/95 via-[#18283e]/90 to-[#141E30]/95 border border-[#35577D]/45 backdrop-blur-xl shadow-xl flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#141E30] to-[#35577D] border border-[#35577D]/60 flex items-center justify-center text-[#38BDF8]">
                      <IconComp className="w-4 h-4" />
                    </div>
                    <span className="px-2 py-0.5 rounded-full text-[9px] font-mono font-bold bg-[#141E30] border border-[#35577D]/50 text-amber-300 uppercase tracking-wider">
                      {pillar.badge}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-white text-base mb-1.5">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-[#CBD5E1]/80 leading-relaxed font-light font-sans">
                    {pillar.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Code Routines Showcase */}
        <div className="space-y-8 mb-16">
          <div className="flex items-center justify-between pb-3 border-b border-[#35577D]/40">
            <div>
              <h2 className="font-display text-2xl font-bold text-white">
                MoScripts Canonical Routine Showcase
              </h2>
              <p className="text-xs text-[#94A3B8] font-mono mt-0.5">
                Inspect sample bounded routines compiled for the MoStar Grid environment.
              </p>
            </div>
            <span className="hidden sm:inline-block px-3 py-1 rounded-full text-xs font-mono bg-[#141E30] border border-[#35577D]/60 text-[#38BDF8]">
              Language Ver: 1.2-SPEC
            </span>
          </div>

          {SAMPLE_ROUTINES.map((snippet) => (
            <div
              key={snippet.id}
              className="rounded-2xl bg-[#0c1522]/95 border border-[#35577D]/60 overflow-hidden shadow-2xl backdrop-blur-2xl"
            >
              {/* Header Bar */}
              <div className="px-5 py-3.5 bg-[#141E30] border-b border-[#35577D]/40 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block" />
                  </div>
                  <span className="font-mono text-xs font-bold text-[#CBD5E1] tracking-wider">
                    {snippet.filename}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-[#141E30] border border-[#35577D]/60 text-amber-300 uppercase tracking-wider">
                    {snippet.badge}
                  </span>
                  <button
                    onClick={() => handleCopy(snippet.id, snippet.code)}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#35577D]/30 hover:bg-[#35577D]/60 border border-[#35577D]/60 text-xs font-mono text-[#CBD5E1] hover:text-white transition-colors cursor-pointer"
                    aria-label={`Copy ${snippet.filename} code`}
                  >
                    {copiedId === snippet.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-300 font-bold">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#38BDF8]" />
                        <span>Copy Code</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Routine Description */}
              <div className="px-5 py-3 bg-[#101928] border-b border-[#35577D]/30 text-xs text-[#CBD5E1]/80 font-sans leading-relaxed">
                <span className="text-amber-300 font-mono font-bold uppercase tracking-wider mr-2">
                  Behavioral Specification:
                </span>
                {snippet.description}
              </div>

              {/* Code Pre Block */}
              <div className="p-5 overflow-x-auto bg-[#080d1a] font-mono text-xs text-[#CBD5E1] leading-relaxed">
                <pre className="whitespace-pre">{snippet.code}</pre>
              </div>
            </div>
          ))}
        </div>

        {/* Footer Note */}
        <div className="p-6 rounded-2xl bg-gradient-to-r from-[#141E30] to-[#1c2e47] border border-[#35577D]/50 text-center shadow-xl">
          <h3 className="font-display text-lg font-bold text-white mb-1">
            Build Bounded MoScripts Routines
          </h3>
          <p className="text-xs text-[#CBD5E1]/80 max-w-xl mx-auto mb-4 font-sans font-light">
            All MoScripts routines execute within sovereign parameters under the supervision of human authorities and the 11 Guardians.
          </p>
          <a
            href="/join"
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-[#141E30] to-[#35577D] border border-[#35577D]/80 text-white font-mono text-xs font-bold shadow-md hover:border-[#38BDF8] transition-all"
          >
            <span>Apply as a Developer in the Sovereign Circle</span>
            <ArrowRight className="w-3.5 h-3.5 text-amber-300" />
          </a>
        </div>
      </main>

      <Footer />
      <ChatBot />
    </div>
  );
};

export default MoScriptsPage;
