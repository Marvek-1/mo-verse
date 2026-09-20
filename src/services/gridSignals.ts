// src/services/gridSignals.ts
//
// What changed, and why:
//  - REMOVED the "autonomous fallback decision". When the Grid was unreachable it invented a verdict:
//    status VERIFIED, confidence 0.98, a random Odu number, random "hashes" and made-up reasoning.
//    Now an outage returns an explicit failure. No assessment is shown unless the Grid produced one.
//  - REMOVED mock data as a silent fallback (including when the table was simply empty).
//    Sample data lives in gridSamples.ts and is reachable only with VITE_DEMO_MODE=true in a
//    non-production build. Every sample record is labelled SAMPLE.
//  - Responses are validated before use. Records that fail validation are counted, not hidden.
//  - Input is validated and trimmed before it is sent. Calls have timeouts.
//  - Removed `any`. Errors are logged by message only.
//
// Functions return a Result:
//    const res = await sendSignal(...);
//    if (!res.ok) { ... }

import { supabase } from '../integrations/supabase/client';

/* ---------- Types ---------- */

export interface Signal {
  location: string;
  symptoms: string[];
  evidence: Array<Record<string, unknown>>;
}

// What the Grid proposes. A person decides. The hash fields are opaque identifiers:
// do not label them "verified" in the UI unless the backend documents what they cover.
export interface GridProposal {
  status: string; // the backend's own status word; show it as "Backend status", not as a verdict
  layer: string;
  location: string;
  root_cause: string;
  odu: number;
  confidence: number; // 0 to 1. A measure of the backend's own scoring, not truth.
  recommended_action: string;
  policy: string;
  assessor_hash: string;
  decision_hash: string;
  assessor_timestamp: string;
  decision_timestamp: string;
  orchestrated_at: string;
}

/** @deprecated Use GridProposal. The Grid proposes; a person decides. */
export type FinalDecision = GridProposal;

export interface GridSignalRow {
  id: string;
  location: string;
  symptoms: string[];
  odu: number | null;
  verdict: string;
  timestamp: string;
}

export interface Page<T> {
  rows: T[];
  dropped: number; // records that failed validation
}

export type FailureReason = 'not_configured' | 'unavailable' | 'invalid_response' | 'invalid_input';

export type Result<T> =
  | { ok: true; data: T; source: 'live' | 'sample' }
  | { ok: false; reason: FailureReason; message: string };

/* ---------- Config ---------- */

const SUPABASE_CONFIGURED = Boolean(import.meta.env.VITE_SUPABASE_URL);
// Demo mode can never be on in a production build.
const DEMO_MODE = import.meta.env.VITE_DEMO_MODE === 'true' && !import.meta.env.PROD;

const SEND_TIMEOUT_MS = 15_000;
const FETCH_TIMEOUT_MS = 10_000;
const PAGE_SIZE = 50;

const MAX_LOCATION = 200;
const MAX_INDICATORS = 20;
const MAX_INDICATOR_LENGTH = 100;
const MAX_EVIDENCE_ITEMS = 50;

const UNAVAILABLE_MESSAGE = 'The Grid could not be reached. No assessment was made.';

/* ---------- Helpers ---------- */

const fail = (reason: FailureReason, message: string): Result<never> => ({ ok: false, reason, message });

const isRecord = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v);

const str = (v: unknown): string | null => (typeof v === 'string' ? v : null);

const errorMessage = (err: unknown): string => {
  if (err instanceof Error) return err.message;
  if (isRecord(err) && typeof err.message === 'string') return err.message;
  return 'unknown error';
};

const logFailure = (where: string, err: unknown) => {
  console.warn(`[grid] ${where} failed: ${errorMessage(err)}`);
};

function withTimeout<T>(promise: PromiseLike<T>, ms: number): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('timeout')), ms);
    Promise.resolve(promise).then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      (err) => {
        clearTimeout(timer);
        reject(err);
      }
    );
  });
}

// Minimal typed view of the client for tables missing from the generated Supabase types.
interface LooseClient {
  from(table: string): {
    select(columns: string): {
      order(
        column: string,
        options: { ascending: boolean }
      ): {
        limit(n: number): PromiseLike<{ data: unknown; error: { message: string } | null }>;
      };
    };
  };
}

/* ---------- Validation ---------- */

function validateSignal(signal: Signal): string | null {
  if (typeof signal.location !== 'string' || signal.location.trim().length === 0) {
    return 'A location is required.';
  }
  if (signal.location.length > MAX_LOCATION) return `Location must be ${MAX_LOCATION} characters or fewer.`;
  if (!Array.isArray(signal.symptoms) || !Array.isArray(signal.evidence)) {
    return 'Indicators and evidence must be lists.';
  }
  if (signal.symptoms.length === 0 && signal.evidence.length === 0) {
    return 'Add at least one indicator or one piece of evidence.';
  }
  if (signal.symptoms.length > MAX_INDICATORS) return `Use ${MAX_INDICATORS} indicators or fewer.`;
  if (signal.symptoms.some((s) => typeof s !== 'string' || s.length > MAX_INDICATOR_LENGTH)) {
    return `Each indicator must be text of ${MAX_INDICATOR_LENGTH} characters or fewer.`;
  }
  if (signal.evidence.length > MAX_EVIDENCE_ITEMS) return `Use ${MAX_EVIDENCE_ITEMS} evidence items or fewer.`;
  return null;
}

const TEXT_FIELDS = [
  'status',
  'layer',
  'location',
  'root_cause',
  'recommended_action',
  'policy',
  'assessor_hash',
  'decision_hash',
  'assessor_timestamp',
  'decision_timestamp',
  'orchestrated_at',
] as const;

export function parseProposal(raw: unknown): GridProposal | null {
  if (!isRecord(raw)) return null;
  const { odu, confidence } = raw;
  if (typeof odu !== 'number' || !Number.isInteger(odu) || odu < 0 || odu > 255) return null;
  if (typeof confidence !== 'number' || Number.isNaN(confidence) || confidence < 0 || confidence > 1) return null;

  const text = {} as Record<(typeof TEXT_FIELDS)[number], string>;
  for (const field of TEXT_FIELDS) {
    const value = str(raw[field]);
    if (!value) return null;
    text[field] = value;
  }
  return { ...text, odu, confidence };
}

export function parseSignalRow(raw: unknown): GridSignalRow | null {
  if (!isRecord(raw)) return null;
  const id = typeof raw.id === 'string' || typeof raw.id === 'number' ? String(raw.id) : null;
  const location = str(raw.location);
  const timestamp = str(raw.timestamp);
  if (id === null || !location || !timestamp) return null;

  const symptoms = Array.isArray(raw.symptoms)
    ? raw.symptoms.filter((s): s is string => typeof s === 'string')
    : [];
  const odu = typeof raw.odu === 'number' && Number.isInteger(raw.odu) ? raw.odu : null;
  return { id, location, symptoms, odu, verdict: str(raw.verdict) ?? '', timestamp };
}

/* ---------- Public API ---------- */

/**
 * Send a signal to the Grid for assessment.
 * Calls the Supabase Edge Function, which forwards to the executor service.
 * Returns a proposal for a person to review. It never invents one.
 */
export async function sendSignal(signal: Signal): Promise<Result<GridProposal>> {
  const problem = validateSignal(signal);
  if (problem) return fail('invalid_input', problem);

  if (DEMO_MODE) {
    const { SAMPLE_PROPOSALS } = await import('./gridSamples');
    const sample = SAMPLE_PROPOSALS[0];
    if (!sample) return fail('unavailable', 'No sample data is available.');
    return { ok: true, data: sample, source: 'sample' };
  }

  if (!SUPABASE_CONFIGURED) return fail('not_configured', 'The Grid connection is not configured.');

  const body: Signal = {
    location: signal.location.trim(),
    symptoms: signal.symptoms.map((s) => s.trim()).filter((s) => s.length > 0),
    evidence: signal.evidence,
  };

  try {
    const { data, error } = await withTimeout(
      supabase.functions.invoke('signal', { body }),
      SEND_TIMEOUT_MS
    );
    if (error) {
      logFailure('signal', error);
      return fail('unavailable', UNAVAILABLE_MESSAGE);
    }
    const proposal = parseProposal(data);
    if (!proposal) {
      return fail('invalid_response', 'The Grid returned a response this page could not read. No assessment is shown.');
    }
    return { ok: true, data: proposal, source: 'live' };
  } catch (err) {
    logFailure('signal', err);
    return fail('unavailable', UNAVAILABLE_MESSAGE);
  }
}

async function fetchTable<T>(
  table: string,
  parse: (raw: unknown) => T | null,
  loadSample: () => Promise<T[]>
): Promise<Result<Page<T>>> {
  if (DEMO_MODE) {
    return { ok: true, data: { rows: await loadSample(), dropped: 0 }, source: 'sample' };
  }
  if (!SUPABASE_CONFIGURED) return fail('not_configured', 'The Grid connection is not configured.');

  try {
    const { data, error } = await withTimeout(
      (supabase as unknown as LooseClient)
        .from(table)
        .select('*')
        .order('timestamp', { ascending: false })
        .limit(PAGE_SIZE),
      FETCH_TIMEOUT_MS
    );
    if (error) {
      logFailure(table, error);
      return fail('unavailable', 'Records could not be loaded right now.');
    }
    if (!Array.isArray(data)) {
      return fail('invalid_response', 'The records came back in a shape this page could not read.');
    }

    const rows: T[] = [];
    let dropped = 0;
    for (const item of data) {
      const parsed = parse(item);
      if (parsed) rows.push(parsed);
      else dropped += 1;
    }
    return { ok: true, data: { rows, dropped }, source: 'live' };
  } catch (err) {
    logFailure(table, err);
    return fail('unavailable', 'Records could not be loaded right now.');
  }
}

/** Recent signals recorded by the Grid. */
export const fetchGridSignals = () =>
  fetchTable('grid_signals', parseSignalRow, async () => (await import('./gridSamples')).SAMPLE_SIGNALS);

/** Recent proposals recorded by the Grid. */
export const fetchGridDecisions = () =>
  fetchTable('grid_decisions', parseProposal, async () => (await import('./gridSamples')).SAMPLE_PROPOSALS);
