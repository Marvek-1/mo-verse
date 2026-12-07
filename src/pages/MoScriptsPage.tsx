import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Terminal,
  ShieldCheck,
  Copy,
  Check,
  BookOpen,
  Lock,
  GitBranch,
  ArrowRight
} from 'lucide-react';
import SplitFlapText from '@/components/ui/SplitFlapText';
import { AnimatedSection, StaggerContainer, StaggerItem } from '@/components/AnimatedSection';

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
    description: 'Verifies factual claims against stored records, writes an append-only audit entry, and keeps the citation lineage side-by-side with corrections.',
    code: `// MoScripts v1.2 — SANKOFA Provenance Seal
routine SANKOFA_ProvenanceSeal(claim: ClaimRef, store: KnowledgeGraph) -> AuditVerdict {
    bounded_step_limit = 256;
    
    // Step 1: Query citation gate
    let sources = store.queryCitations(claim.id);
    if (sources.length == 0) {
        return AuditVerdict::AbsenceReported {
            claim_id: claim.id,
            checked_at: Timestamp::now(),
            proof: "NO_RECORD_FOUND"
        };
    }

    // Step 2: Record provenance lineage
    let record_ref = RecordChain::prepare(claim, sources);

    // Step 3: Append to record (Revision, Not Deletion)
    Ledger::appendBlock({
        claim_ref: claim.content_ref,
        citation_ref: record_ref,
        human_signoff_required: true
    });

    return AuditVerdict::Recorded {
        source_linked: true,
        citation_count: sources.length,
        record_ref: record_ref
    };
}`,
  },
  {
    id: 'routine-sentinel',
    title: 'SENTINEL Outbreak Signal Filter',
    filename: 'Sentinel_SignalFilter.ms',
    badge: 'PROTOTYPE GATE',
    description: 'Reads multi-source disease telemetry, computes risk flags, and passes recommendations for certified human sign-off.',
    code: `// MoScripts v1.2 — SENTINEL Signal Filter
routine Sentinel_SignalFilter(telemetry: DiseaseFeed) -> ClinicalRecommendation {
    bounded_step_limit = 512;
    
    // Step 1: Filter raw signal for sensor noise
    let clean_feed = telemetry.filterNoise(max_variance = 0.05);

    // Step 2: Compute spatial hazard index
    let hazard_level = SpatialIndex::evaluateHazard(clean_feed.coordinates);

    // Step 3: Human Decision Gate — Models Propose, People Decide
    if (hazard_level > 0.75) {
        return ClinicalRecommendation::FlagForHumanReview {
            region: "Akwa Ibom Pilot Corridor",
            hazard_score: hazard_level,
            suggested_prepositioning: ["Medical Kits", "PPE", "Diagnostic Testing"],
            action_status: "PENDING_HUMAN_SIGNOFF"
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

  const handleCopy = (id: string, code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="flex-1 flex flex-col w-full pt-28 sm:pt-32 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto font-sans">
      {/* Header Hero */}
      <AnimatedSection animation="fadeUp" className="text-center mb-12 rounded-3xl bg-[#0a101d]/88 border border-[#35577D]/50 p-6 sm:p-8 backdrop-blur-md shadow-xl">
          <div className="inline-flex flex-wrap items-center justify-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#141E30] to-[#35577D] border border-[#35577D]/60 text-slate-200 font-mono text-xs uppercase tracking-[2px] mb-4 shadow-sm">
            <Terminal className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" />
            <span>MOIS RUNTIME SPECIFICATION · MOSCRIPTS (.MS)</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 tracking-tight">
            MoScripts <span className="bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-400 text-gradient">.ms</span>
          </h1>

          <div className="my-6 flex justify-center overflow-x-hidden py-1">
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

          <p className="text-base sm:text-lg text-slate-200 max-w-3xl mx-auto leading-relaxed">
            A small, bounded runtime specification for describing, recording, and reviewing governed routines within the MoStar Grid. Engineered for explicit step bounds, source citation linking, and human sign-off.
          </p>
      </AnimatedSection>

      {/* 4 Core Pillars Grid */}
      <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14" staggerDelay={0.06}>
          {[
            {
              title: 'Bounded Step Execution',
              desc: 'Every routine declares an explicit maximum step limit (`bounded_step_limit = 256`), eliminating runaway recursion or infinite loops.',
              icon: ShieldCheck,
              badge: 'SAFETY'
            },
            {
              title: 'Mandatory Citation Gate',
              desc: 'State updates require linking outputs to records held in knowledge-graph memory.',
              icon: BookOpen,
              badge: 'PROVENANCE'
            },
            {
              title: 'Append-Only Record',
              desc: 'Executed routines record each decision and revision on the SANKOFA provenance ledger without overwriting history.',
              icon: Lock,
              badge: 'AUDIT RECORD'
            },
            {
              title: 'Human Gavel Sign-off',
              desc: 'Consequential operational workflows require explicit human sign-off before field execution.',
              icon: GitBranch,
              badge: 'SOVEREIGNTY'
            }
          ].map((pillar, idx) => {
            const IconComp = pillar.icon;
            return (
              <StaggerItem key={idx} animation="scaleUp" className="h-full flex">
                <div
                  className="p-5 rounded-2xl bg-gradient-to-b from-[#141E30]/90 via-[#18283e]/85 to-[#141E30]/90 border border-[#35577D]/45 backdrop-blur-md shadow-xl flex flex-col justify-between w-full"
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
              </StaggerItem>
            );
          })}
        </StaggerContainer>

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
        <AnimatedSection animation="fadeUp" className="p-6 rounded-2xl bg-gradient-to-r from-[#141E30]/90 to-[#1c2e47]/90 border border-[#35577D]/50 text-center shadow-xl">
          <h3 className="font-display text-lg font-bold text-white mb-1">
            Build Bounded MoScripts Routines
          </h3>
          <p className="text-xs text-[#CBD5E1]/80 max-w-xl mx-auto mb-4 font-sans font-light">
            All MoScripts routines execute within bounded parameters under human sign-off and Guardian oversight.
          </p>
          <Link
            to="/join"
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-[#141E30] to-[#35577D] border border-[#35577D]/80 text-white font-mono text-xs font-bold shadow-md hover:border-[#38BDF8] transition-all"
          >
            <span>Apply as a Developer in the Sovereign Circle</span>
            <ArrowRight className="w-3.5 h-3.5 text-amber-300" />
          </Link>
        </AnimatedSection>
    </div>
  );
};

export default MoScriptsPage;
