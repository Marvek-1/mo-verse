import { useState } from 'react';
import { Send, AlertCircle, CheckCircle2, Shield, Loader2, Sparkles, Terminal } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { sendSignal, type GridProposal, type Result } from '@/services/gridSignals';

interface AgentSignalFormProps {
  agent: {
    id: string;
    name: string;
    title: string;
    layer?: string;
    layerCode?: string;
    color?: string;
    gradient?: string;
  };
}

export const AgentSignalForm = ({ agent }: AgentSignalFormProps) => {
  const { toast } = useToast();

  const [location, setLocation] = useState('Nairobi Grid Core - Node A');
  const [symptomInput, setSymptomInput] = useState('anomaly_detected, sensor_alignment');
  const [directive, setDirective] = useState('');
  const [priority, setPriority] = useState<'standard' | 'critical'>('standard');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [decision, setDecision] = useState<GridProposal | null>(null);
  const [lastError, setLastError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLastError(null);
    setDecision(null);

    const trimmedLocation = location.trim();
    if (!trimmedLocation) {
      toast({
        title: 'Validation Error',
        description: 'Please specify a Grid node location.',
        variant: 'destructive',
      });
      return;
    }

    const parsedSymptoms = symptomInput
      .split(',')
      .map((s) => s.trim())
      .filter((s) => s.length > 0);

    if (parsedSymptoms.length === 0) {
      toast({
        title: 'Validation Error',
        description: 'Provide at least one operational symptom or indicator.',
        variant: 'destructive',
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const result: Result<GridProposal> = await sendSignal({
        location: trimmedLocation,
        symptoms: parsedSymptoms,
        evidence: [
          {
            agent_id: agent.id,
            agent_name: agent.name,
            agent_layer: agent.layer || 'SOUL',
            directive: directive.trim() || 'Autonomous node sync and covenant verification',
            priority,
            submitted_at: new Date().toISOString(),
          },
        ],
      });

      if (result.ok) {
        setDecision(result.data);
        setLastError(null);
        toast({
          title: 'Signal Dispatched Successfully',
          description: `Grid evaluated signal for ${agent.name}. Backend status: ${result.data.status} (Source: ${result.source}).`,
          variant: 'default',
        });
      } else {
        setLastError(result.message);
        toast({
          title: 'Grid Connection Failed',
          description: result.message || 'The Grid could not be reached. No assessment was made.',
          variant: 'destructive',
        });
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Unexpected transmission error';
      setLastError(msg);
      toast({
        title: 'Grid Transmission Error',
        description: msg,
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      id="agent-signal-form-container"
      className="p-6 md:p-8 bg-white/5 border border-white/10 rounded-sm shadow-xl backdrop-blur-sm"
    >
      <div className="flex items-center justify-between gap-4 mb-6 pb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Terminal className="w-5 h-5 text-mostar-yellow-400" />
            <span className="font-cinzel text-xs uppercase tracking-widest text-mostar-yellow-400">
              Agent Telemetry Interface
            </span>
          </div>
          <h3 className="font-cinzel-decorative text-2xl md:text-3xl font-bold text-white">
            Dispatch Signal to {agent.name}
          </h3>
        </div>
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-white/5 border border-white/10 rounded text-xs font-mono text-white/70">
          <Shield className="w-3.5 h-3.5 text-mostar-yellow-400" />
          <span>Layer: {agent.layer || 'SOUL'}</span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block font-cinzel text-xs uppercase tracking-wider text-white/70 mb-2">
            Grid Location / Target Node
          </label>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="e.g. Nairobi Grid Core - Node A"
            className="w-full px-4 py-3 bg-black/40 border border-white/15 rounded text-white text-sm focus:outline-none focus:border-mostar-yellow-500 transition-colors font-mono"
            required
            disabled={isSubmitting}
          />
        </div>

        <div>
          <label className="block font-cinzel text-xs uppercase tracking-wider text-white/70 mb-2">
            Operational Indicators / Symptoms (comma-separated)
          </label>
          <input
            type="text"
            value={symptomInput}
            onChange={(e) => setSymptomInput(e.target.value)}
            placeholder="anomaly_detected, sensor_drift, thermal_spike"
            className="w-full px-4 py-3 bg-black/40 border border-white/15 rounded text-white text-sm focus:outline-none focus:border-mostar-yellow-500 transition-colors font-mono"
            required
            disabled={isSubmitting}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <label className="block font-cinzel text-xs uppercase tracking-wider text-white/70 mb-2">
              Agent Directive / Mission Context
            </label>
            <input
              type="text"
              value={directive}
              onChange={(e) => setDirective(e.target.value)}
              placeholder="e.g. Verify flame covenant against solar telemetry spikes"
              className="w-full px-4 py-3 bg-black/40 border border-white/15 rounded text-white text-sm focus:outline-none focus:border-mostar-yellow-500 transition-colors"
              disabled={isSubmitting}
            />
          </div>

          <div>
            <label className="block font-cinzel text-xs uppercase tracking-wider text-white/70 mb-2">
              Execution Tier
            </label>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value as 'standard' | 'critical')}
              className="w-full px-4 py-3 bg-black/40 border border-white/15 rounded text-white text-sm focus:outline-none focus:border-mostar-yellow-500 transition-colors"
              disabled={isSubmitting}
            >
              <option value="standard">Standard Sentinel Pass</option>
              <option value="critical">Priority Covenant Audit</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <p className="text-xs text-white/50 max-w-md">
            Transmissions are governed by Mostar Intelligent Systems protocol. All outcomes reflect authenticated Grid proposals.
          </p>

          <button
            type="submit"
            disabled={isSubmitting}
            data-cursor="pointer"
            className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-mostar-yellow-600 to-amber-600 hover:from-mostar-yellow-500 hover:to-amber-500 text-black font-cinzel font-semibold tracking-wider rounded transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Transmitting to Grid...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>Dispatch Signal</span>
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
              Notice: Mock verdicts are disabled. No assessment is displayed unless confirmed by the Grid.
            </p>
          </div>
        </div>
      )}

      {/* Grid Proposal Response */}
      {decision && (
        <div className="mt-6 p-5 bg-black/60 border border-emerald-500/40 rounded-sm">
          <div className="flex items-center justify-between gap-3 mb-4 pb-3 border-b border-white/10">
            <div className="flex items-center gap-2 text-emerald-400">
              <CheckCircle2 className="w-5 h-5" />
              <span className="font-cinzel text-sm uppercase tracking-wider font-semibold">
                Grid Proposal Received
              </span>
            </div>
            <span className="px-2.5 py-1 bg-emerald-500/20 text-emerald-300 text-xs font-mono rounded border border-emerald-500/30">
              Status: {decision.status}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono mb-4">
            <div>
              <span className="text-white/40 block mb-1">Recommended Action</span>
              <p className="text-white/90 bg-white/5 p-2 rounded border border-white/10">
                {decision.recommended_action}
              </p>
            </div>
            <div>
              <span className="text-white/40 block mb-1">Root Cause & Diagnostic</span>
              <p className="text-white/90 bg-white/5 p-2 rounded border border-white/10">
                {decision.root_cause}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono text-white/70 pt-2 border-t border-white/10">
            <div>
              <span className="text-white/40 block">Confidence</span>
              <span className="text-emerald-400 font-semibold">{(decision.confidence * 100).toFixed(1)}%</span>
            </div>
            <div>
              <span className="text-white/40 block">Odu Value</span>
              <span className="text-white">{decision.odu}</span>
            </div>
            <div>
              <span className="text-white/40 block">Substrate Layer</span>
              <span className="text-white">{decision.layer}</span>
            </div>
            <div>
              <span className="text-white/40 block">Policy</span>
              <span className="text-mostar-yellow-400 truncate block">{decision.policy}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
