// src/services/gridSamples.ts
//
// Sample data for demos and layout work only. It is loaded only when VITE_DEMO_MODE=true
// in a non-production build, and it is never a fallback for a failed or empty request.
// Every record is labelled SAMPLE, uses neutral names and a fixed old date so nothing here
// can be mistaken for something the Grid produced.

import type { GridProposal, GridSignalRow } from './gridSignals';

const SAMPLE_TIME = '2000-01-01T00:00:00.000Z';

export const SAMPLE_SIGNALS: GridSignalRow[] = [
  { id: 'sample-1', location: 'Sample site A', symptoms: ['sample indicator'], odu: null, verdict: 'Sample', timestamp: SAMPLE_TIME },
  { id: 'sample-2', location: 'Sample site B', symptoms: ['sample indicator'], odu: null, verdict: 'Sample', timestamp: SAMPLE_TIME },
  { id: 'sample-3', location: 'Sample site C', symptoms: ['sample indicator'], odu: null, verdict: 'Sample', timestamp: SAMPLE_TIME },
];

export const SAMPLE_PROPOSALS: GridProposal[] = [
  {
    status: 'SAMPLE',
    layer: 'Sample',
    location: 'Sample site A',
    root_cause: 'Sample text. Not produced by the Grid.',
    odu: 0,
    confidence: 0,
    recommended_action: 'Sample text. No action is proposed.',
    policy: 'SAMPLE',
    assessor_hash: 'SAMPLE',
    decision_hash: 'SAMPLE',
    assessor_timestamp: SAMPLE_TIME,
    decision_timestamp: SAMPLE_TIME,
    orchestrated_at: 'SAMPLE',
  },
  {
    status: 'SAMPLE',
    layer: 'Sample',
    location: 'Sample site B',
    root_cause: 'Sample text. Not produced by the Grid.',
    odu: 0,
    confidence: 0,
    recommended_action: 'Sample text. No action is proposed.',
    policy: 'SAMPLE',
    assessor_hash: 'SAMPLE',
    decision_hash: 'SAMPLE',
    assessor_timestamp: SAMPLE_TIME,
    decision_timestamp: SAMPLE_TIME,
    orchestrated_at: 'SAMPLE',
  },
];
