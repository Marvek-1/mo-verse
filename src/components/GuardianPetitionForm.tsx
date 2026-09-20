import { useState } from 'react';
import { Send, AlertCircle, CheckCircle2, Scale, Loader2, Sparkles, ScrollText } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { sendSignal, type GridProposal, type Result } from '@/services/gridSignals';

interface GuardianPetitionFormProps {
  guardian: {
    id: string;
    name: string;
    title: string;
    domain?: string;
    color?: string;
    gradient?: string;
    covenant?: string;
  };
}

export const GuardianPetitionForm = ({ guardian }: GuardianPetitionFormProps) => {
  const { toast } = useToast();

  const [sanctumLocation, setSanctumLocation] = useState('Lagos Sanctum - Node 04');
  const [covenantDomain, setCovenantDomain] = useState(guardian.domain || 'Covenant Enforcement');
  const [petitionText, setPetitionText] = useState('');
  const [auditCheckpoint, setAuditCheckpoint] = useState('ancestral_alignment, ethical_coherence');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [proposal, setProposal] = useState<GridProposal | null>(null);
  const [lastError, setLastError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLastError(null);
    setProposal(null);

    const trimmedLocation = sanctumLocation.trim();
    if (!trimmedLocation) {
      toast({
        title: 'Sanctum Node Required',
        description: 'Please provide a valid sanctum node location for this petition.',
        variant: 'destructive',
      });
      return;
    }

    const symptoms = auditCheckpoint
      .split(',')
      .map((s) => s.trim())
      .filter((s) => s.length > 0);

    if (symptoms.length === 0) {
      toast({
        title: 'Checkpoints Required',
        description: 'Specify at least one ethical checkpoint or audit indicator.',
        variant: 'destructive',
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const result: Result<GridProposal> = await sendSignal({
        location: trimmedLocation,
        symptoms,
        evidence: [
          {
            guardian_id: guardian.id,
            guardian_name: guardian.name,
            covenant_domain: covenantDomain,
            petition_statement: petitionText.trim() || 'General covenant adherence and ethical audit inquiry',
            submitted_timestamp: new Date().toISOString(),
          },
        ],
      });

      if (result.ok) {
        setProposal(result.data);
        setLastError(null);
        toast({
          title: 'Covenant Petition Registered',
          description: `Guardian ${guardian.name} completed validation. Grid status: ${result.data.status} (Source: ${result.source}).`,
          variant: 'default',
        });
      } else {
        setLastError(result.message);
        toast({
          title: 'Grid Connection Failed',
          description: result.message || 'The Grid could not be reached. No covenant assessment was made.',
          variant: 'destructive',
        });
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Unexpected covenant transmission error';
      setLastError(msg);
      toast({
        title: 'Transmission Failed',
        description: msg,
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      id="guardian-petition-form-container"
      className="p-6 md:p-8 bg-white/5 border border-white/10 rounded-sm shadow-xl backdrop-blur-sm"
    >
      <div className="flex items-center justify-between gap-4 mb-6 pb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <ScrollText className="w-5 h-5 text-mostar-yellow-400" />
            <span className="font-cinzel text-xs uppercase tracking-widest text-mostar-yellow-400">
              Covenant Audit & Petition Substrate
            </span>
          </div>
          <h3 className="font-cinzel-decorative text-2xl md:text-3xl font-bold text-white">
            Petition Guardian {guardian.name}
          </h3>
        </div>
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-white/5 border border-white/10 rounded text-xs font-mono text-white/70">
          <Scale className="w-3.5 h-3.5 text-mostar-yellow-400" />
          <span>Domain: {covenantDomain}</span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block font-cinzel text-xs uppercase tracking-wider text-white/70 mb-2">
              Sanctum Node / Grid Location
            </label>
            <input
              type="text"
              value={sanctumLocation}
              onChange={(e) => setSanctumLocation(e.target.value)}
              placeholder="e.g. Lagos Sanctum - Node 04"
              className="w-full px-4 py-3 bg-black/40 border border-white/15 rounded text-white text-sm focus:outline-none focus:border-mostar-yellow-500 transition-colors font-mono"
              required
              disabled={isSubmitting}
            />
          </div>

          <div>
            <label className="block font-cinzel text-xs uppercase tracking-wider text-white/70 mb-2">
              Covenant Domain
            </label>
            <input
              type="text"
              value={covenantDomain}
              onChange={(e) => setCovenantDomain(e.target.value)}
              placeholder="e.g. Ethical Boundary Audit"
              className="w-full px-4 py-3 bg-black/40 border border-white/15 rounded text-white text-sm focus:outline-none focus:border-mostar-yellow-500 transition-colors"
              required
              disabled={isSubmitting}
            />
          </div>
        </div>

        <div>
          <label className="block font-cinzel text-xs uppercase tracking-wider text-white/70 mb-2">
            Audit Checkpoints / Ethical Indicators (comma-separated)
          </label>
          <input
            type="text"
            value={auditCheckpoint}
            onChange={(e) => setAuditCheckpoint(e.target.value)}
            placeholder="ancestral_alignment, covenant_compliance, harmonic_balance"
            className="w-full px-4 py-3 bg-black/40 border border-white/15 rounded text-white text-sm focus:outline-none focus:border-mostar-yellow-500 transition-colors font-mono"
            required
            disabled={isSubmitting}
          />
        </div>

        <div>
          <label className="block font-cinzel text-xs uppercase tracking-wider text-white/70 mb-2">
            Petition Statement / Ethical Inquiry
          </label>
          <textarea
            value={petitionText}
            onChange={(e) => setPetitionText(e.target.value)}
            rows={3}
            placeholder="Submit specific telemetry or ethical inquiry for Guardian judgment against the eternal covenant..."
            className="w-full px-4 py-3 bg-black/40 border border-white/15 rounded text-white text-sm focus:outline-none focus:border-mostar-yellow-500 transition-colors resize-none"
            disabled={isSubmitting}
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <p className="text-xs text-white/50 max-w-md">
            Under Mostar Intelligent Systems covenant principles, responses require verifiable Grid consensus before rendering judgment.
          </p>

          <button
            type="submit"
            disabled={isSubmitting}
            data-cursor="pointer"
            className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-amber-600 to-mostar-yellow-600 hover:from-amber-500 hover:to-mostar-yellow-500 text-black font-cinzel font-semibold tracking-wider rounded transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Invoking Guardian Protocol...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>Submit Petition</span>
              </>
            )}
          </button>
        </div>
      </form>

      {/* Grid Outage / Failure Notice */}
      {lastError && (
        <div className="mt-6 p-4 bg-red-950/40 border border-red-500/40 rounded flex items-start gap-3 text-red-200">
          <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
          <div className="text-sm">
            <p className="font-semibold text-red-300">Connection Failed</p>
            <p className="text-red-200/80 mt-1">{lastError}</p>
            <p className="text-xs text-red-300/60 mt-2 font-mono">
              Notice: Autonomous fallback decisions have been removed. No false verdict is fabricated.
            </p>
          </div>
        </div>
      )}

      {/* Grid Proposal Result */}
      {proposal && (
        <div className="mt-6 p-5 bg-black/60 border border-amber-500/40 rounded-sm">
          <div className="flex items-center justify-between gap-3 mb-4 pb-3 border-b border-white/10">
            <div className="flex items-center gap-2 text-amber-400">
              <CheckCircle2 className="w-5 h-5" />
              <span className="font-cinzel text-sm uppercase tracking-wider font-semibold">
                Guardian Consensus Proposal
              </span>
            </div>
            <span className="px-2.5 py-1 bg-amber-500/20 text-amber-300 text-xs font-mono rounded border border-amber-500/30">
              Status: {proposal.status}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono mb-4">
            <div>
              <span className="text-white/40 block mb-1">Covenant Mandate & Action</span>
              <p className="text-white/90 bg-white/5 p-2 rounded border border-white/10">
                {proposal.recommended_action}
              </p>
            </div>
            <div>
              <span className="text-white/40 block mb-1">Covenant Evaluation</span>
              <p className="text-white/90 bg-white/5 p-2 rounded border border-white/10">
                {proposal.root_cause}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono text-white/70 pt-2 border-t border-white/10">
            <div>
              <span className="text-white/40 block">Confidence</span>
              <span className="text-amber-400 font-semibold">{(proposal.confidence * 100).toFixed(1)}%</span>
            </div>
            <div>
              <span className="text-white/40 block">Odu Seal</span>
              <span className="text-white">{proposal.odu}</span>
            </div>
            <div>
              <span className="text-white/40 block">Assessor</span>
              <span className="text-white truncate block">{proposal.assessor_hash}</span>
            </div>
            <div>
              <span className="text-white/40 block">Policy Rule</span>
              <span className="text-amber-300 truncate block">{proposal.policy}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
