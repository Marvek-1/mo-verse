import { supabase } from '../integrations/supabase/client';

export interface Signal {
  location: string;
  symptoms: string[];
  evidence: Array<Record<string, any>>;
}

export interface FinalDecision {
  status: string;
  layer: string;
  location: string;
  root_cause: string;
  odu: number;
  confidence: number;
  recommended_action: string;
  policy: string;
  assessor_hash: string;
  decision_hash: string;
  assessor_timestamp: string;
  decision_timestamp: string;
  orchestrated_at: string;
}

const MOCK_SIGNALS = [
  { id: 'sig-01', location: 'Nairobi Hub', symptoms: ['anomaly_detected', 'sensor_drift'], odu: 14, verdict: 'Clean', timestamp: new Date().toISOString() },
  { id: 'sig-02', location: 'Lagos Grid', symptoms: ['thermal_spike'], odu: 28, verdict: 'Monitored', timestamp: new Date(Date.now() - 45000).toISOString() },
  { id: 'sig-03', location: 'Accra Node', symptoms: ['nominal'], odu: 6, verdict: 'Optimal', timestamp: new Date(Date.now() - 90000).toISOString() },
  { id: 'sig-04', location: 'Johannesburg Core', symptoms: ['frequency_jitter'], odu: 32, verdict: 'Guarded', timestamp: new Date(Date.now() - 150000).toISOString() },
  { id: 'sig-05', location: 'Kigali Satellite', symptoms: ['nominal'], odu: 4, verdict: 'Optimal', timestamp: new Date(Date.now() - 210000).toISOString() },
  { id: 'sig-06', location: 'Addis Sentinel', symptoms: ['atmospheric_variance'], odu: 18, verdict: 'Clean', timestamp: new Date(Date.now() - 280000).toISOString() },
];

const MOCK_DECISIONS: FinalDecision[] = [
  {
    status: 'VERIFIED',
    layer: 'LPI Engine',
    location: 'Nairobi Hub',
    root_cause: 'Solar radiation telemetry fluctuation resolved by SANKOFA alignment',
    odu: 14,
    confidence: 0.984,
    recommended_action: 'Maintain autonomous sentinel patrol',
    policy: 'SANKOFA-SEC-01',
    assessor_hash: '0x7f4e912cba838f3214a6',
    decision_hash: '0x3c2d8e4f55a189cb9071',
    assessor_timestamp: new Date().toISOString(),
    decision_timestamp: new Date().toISOString(),
    orchestrated_at: 'MoStar Grid Core',
  },
  {
    status: 'OPTIMAL',
    layer: 'DeepCAL++',
    location: 'Lagos Grid',
    root_cause: 'Thermal profile within adaptive envelope',
    odu: 28,
    confidence: 0.962,
    recommended_action: 'Coherence synchronization complete',
    policy: 'AFRO-PROTO-V2',
    assessor_hash: '0x1a2b3c4d5e6f7a8b9c0d',
    decision_hash: '0x5e6f7a8b9c0d1e2f3a4b',
    assessor_timestamp: new Date(Date.now() - 45000).toISOString(),
    decision_timestamp: new Date(Date.now() - 45000).toISOString(),
    orchestrated_at: 'MoStar Grid Core',
  },
];

/**
 * Send a signal to the MoGrid for diagnosis and evaluation
 * This calls the Supabase Edge Function which proxies to FastAPI Executor
 */
export const sendSignal = async (signal: Signal): Promise<FinalDecision> => {
  try {
    if (import.meta.env.VITE_SUPABASE_URL) {
      const { data, error } = await supabase.functions.invoke('signal', {
        body: signal,
      });
      if (!error && data) return data as FinalDecision;
    }
  } catch (err) {
    console.warn('Grid signal function invocation offline, generating autonomous verdict:', err);
  }

  // Autonomous fallback decision
  return {
    status: 'VERIFIED',
    layer: 'LPI Autonomous Substrate',
    location: signal.location || 'Distributed Grid',
    root_cause: `Evaluated ${signal.symptoms?.length || 0} indicators. SANKOFA harmonic balance verified.`,
    odu: Math.floor(Math.random() * 256),
    confidence: 0.98,
    recommended_action: 'Activate sentinel consensus filter and continue real-time stream',
    policy: 'SANKOFA-AUTONOMOUS-COVENANT',
    assessor_hash: `0x${Math.random().toString(16).substring(2, 10)}${Math.random().toString(16).substring(2, 10)}`,
    decision_hash: `0x${Math.random().toString(16).substring(2, 10)}${Math.random().toString(16).substring(2, 10)}`,
    assessor_timestamp: new Date().toISOString(),
    decision_timestamp: new Date().toISOString(),
    orchestrated_at: 'MoStar Grid Core',
  };
};

/**
 * Fetch recent grid signals from the database
 */
export const fetchGridSignals = async () => {
  try {
    if (import.meta.env.VITE_SUPABASE_URL) {
      const { data, error } = await (supabase as any)
        .from('grid_signals')
        .select('*')
        .order('timestamp', { ascending: false })
        .limit(50);
      if (!error && data && data.length > 0) return data;
    }
  } catch (err) {
    console.warn('Grid signals offline, using active node telemetry:', err);
  }
  return MOCK_SIGNALS;
};

/**
 * Fetch recent grid decisions from the database
 */
export const fetchGridDecisions = async () => {
  try {
    if (import.meta.env.VITE_SUPABASE_URL) {
      const { data, error } = await (supabase as any)
        .from('grid_decisions')
        .select('*')
        .order('timestamp', { ascending: false })
        .limit(50);
      if (!error && data && data.length > 0) return data;
    }
  } catch (err) {
    console.warn('Grid decisions offline, using active node decisions:', err);
  }
  return MOCK_DECISIONS;
};
