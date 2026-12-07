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
  { id: 'sig-01', location: 'Akwa Ibom Pilot', symptoms: ['anomaly_detected', 'sensor_drift'], odu: 0, verdict: 'Pilot Review', timestamp: new Date().toISOString() },
  { id: 'sig-02', location: 'Lagos Pilot', symptoms: ['thermal_spike'], odu: 0, verdict: 'Monitored', timestamp: new Date(Date.now() - 45000).toISOString() },
  { id: 'sig-03', location: 'Accra Node', symptoms: ['nominal'], odu: 0, verdict: 'Nominal', timestamp: new Date(Date.now() - 90000).toISOString() },
  { id: 'sig-04', location: 'Johannesburg Core', symptoms: ['frequency_jitter'], odu: 0, verdict: 'Guarded', timestamp: new Date(Date.now() - 150000).toISOString() },
  { id: 'sig-05', location: 'Kigali Node', symptoms: ['nominal'], odu: 0, verdict: 'Nominal', timestamp: new Date(Date.now() - 210000).toISOString() },
  { id: 'sig-06', location: 'Addis Watchtower', symptoms: ['atmospheric_variance'], odu: 0, verdict: 'Pilot Review', timestamp: new Date(Date.now() - 280000).toISOString() },
];

const MOCK_DECISIONS: FinalDecision[] = [
  {
    status: 'PILOT',
    layer: 'LPI Engine',
    location: 'Akwa Ibom Pilot',
    root_cause: 'Environmental telemetry variance logged for SANKOFA root-cause review',
    odu: 0,
    confidence: 0,
    recommended_action: 'Hold for human pilot sign-off',
    policy: 'SANKOFA-SEC-01',
    assessor_hash: '0x7f4e912cba838f3214a6',
    decision_hash: '0x3c2d8e4f55a189cb9071',
    assessor_timestamp: new Date().toISOString(),
    decision_timestamp: new Date().toISOString(),
    orchestrated_at: 'MoStar Grid Core',
  },
  {
    status: 'PILOT',
    layer: 'DeepCAL',
    location: 'Lagos Pilot',
    root_cause: 'Thermal profile flagged within governed pilot envelope',
    odu: 0,
    confidence: 0,
    recommended_action: 'Record sync completed for operator inspection',
    policy: 'AFRO-PROTO-V2',
    assessor_hash: '0x1a2b3c4d5e6f7a8b9c0d',
    decision_hash: '0x5e6f7a8b9c0d1e2f3a4b',
    assessor_timestamp: new Date(Date.now() - 45000).toISOString(),
    decision_timestamp: new Date(Date.now() - 45000).toISOString(),
    orchestrated_at: 'MoStar Grid Core',
  },
];

/**
 * Send a signal to the MoStar Grid for evaluation
 * Static public preview returns a governed pilot record
 */
export const sendSignal = async (signal: Signal): Promise<FinalDecision> => {
  // Pilot fallback record
  return {
    status: 'PILOT',
    layer: 'LPI Substrate',
    location: signal.location || 'Distributed Grid',
    root_cause: `Evaluated ${signal.symptoms?.length || 0} indicators for human sign-off.`,
    odu: 0,
    confidence: 0,
    recommended_action: 'Hold for human review and record sync',
    policy: 'SANKOFA-GOVERNANCE-COVENANT',
    assessor_hash: `0x${Math.random().toString(16).substring(2, 10)}${Math.random().toString(16).substring(2, 10)}`,
    decision_hash: `0x${Math.random().toString(16).substring(2, 10)}${Math.random().toString(16).substring(2, 10)}`,
    assessor_timestamp: new Date().toISOString(),
    decision_timestamp: new Date().toISOString(),
    orchestrated_at: 'MoStar Grid Core',
  };
};

/**
 * Fetch recent grid signals (static pilot records)
 */
export const fetchGridSignals = async () => {
  return MOCK_SIGNALS;
};

/**
 * Fetch recent grid decisions (static pilot records)
 */
export const fetchGridDecisions = async () => {
  return MOCK_DECISIONS;
};
