// src/components/MostarAI.tsx
//
// What changed from the previous version, and why:
//  - Removed the scripted boot log. It printed status claims ("AWAKENED", "Coherence 0.9904",
//    "Soul Layer: ONLINE") that nothing was measuring. It is now a clearly labelled, illustrative
//    sample that shows real behaviour (checked absence, correction kept, a person decides).
//  - Removed hard-coded live-looking statuses. Status now comes from the data, with an "as of" date.
//  - Removed the "Evidence Machine APIs" block: those four endpoints are not part of the API.
//    Replaced by "How to check" links that appear only when a Guardian has an evidenceUrl.
//  - Cards render only if the record has public === true AND approvedBy set (founder only).
//  - Added role, epithet, limit, character traits and the base model ("Runs on"), all from data.
//  - Fixed: missing-agent crash risk, lost keys, off-by-one typing effect, observer never
//    disconnecting, contrast (text-white/40 and /50), 10px text, no reduced-motion handling.
//  - Attribution is the company, with no location.

import { useEffect, useRef, useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Activity, ArrowRight, Eye, FileText, Network, Search, Shield } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { agents } from '../data/agents';
import { baseModels } from '../data/baseModels';
import type { BaseModel } from '../data/baseModels';

/* ---------- Types ---------- */

type PublicStatus = 'Built' | 'Building' | 'Planned' | 'Paused';

// Existing fields are kept. Everything new is optional so the current data file still compiles.
interface AgentRecord {
  id: string;
  name: string;
  essence?: string; // existing
  cardBg?: string; // existing
  gradient?: string; // existing (a Tailwind gradient class string)
  role?: string; // e.g. "Covenant Keeper"
  epithet?: string; // e.g. "Keeper of Covenants"
  summary?: string; // one plain line: what it does
  doesNot?: string; // one plain line: its limit
  traits?: string[]; // up to three words describing its character
  status?: PublicStatus;
  statusAsOf?: string; // ISO date of the last check
  baseModelId?: string; // key into baseModels; leave empty if not model-backed
  evidenceUrl?: string; // "how to check" link
  public?: boolean;
  approvedBy?: string; // set by the founder only
}

/* ---------- Constants and helpers ---------- */

const ICONS: Record<string, LucideIcon> = {
  woo: Shield,
  tsatse: Search,
  'code-conduit': Network,
  mo: Activity,
  writer: FileText,
  'rad-x': Eye,
};

const DISPLAY_ORDER = ['woo', 'tsatse', 'code-conduit', 'mo', 'writer', 'rad-x'];

// Set to false to hide the sample panel. Replace the lines with a real, sanitised capture when you have one.
const SHOW_SAMPLE_SESSION = true;
const SAMPLE_SESSION = [
  { tag: 'ask', text: 'Are there active disputes recorded for <entity>?' },
  { tag: 'check', text: 'Entity-bound query, read-only.' },
  { tag: 'found', text: '0 active. 1 retracted, kept on the record.' },
  { tag: 'answer', text: 'None active. The query is shown with the answer.' },
  { tag: 'decide', text: 'Consequential actions wait for a person.' },
];

const orderOf = (id: string) => {
  const i = DISPLAY_ORDER.indexOf(id);
  return i === -1 ? DISPLAY_ORDER.length : i;
};

const formatDate = (iso?: string) => {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }).format(d);
};

const isPublishableAgent = (a: AgentRecord) => a.public === true && Boolean(a.approvedBy);
const isPublishableModel = (m: BaseModel) => m.public && Boolean(m.verifiedOn) && Boolean(m.approvedBy);

const guardians: AgentRecord[] = (agents as unknown as AgentRecord[])
  .filter(isPublishableAgent)
  .sort((a, b) => orderOf(a.id) - orderOf(b.id));

const shownModels: BaseModel[] = baseModels.filter(isPublishableModel);
const modelById = new Map(shownModels.map((m) => [m.id, m] as const));

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return reduced;
}

/* ---------- Component ---------- */

const MostarAI = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [isVisible, setIsVisible] = useState(false);
  const [shownLines, setShownLines] = useState(0);

  // One reveal for the whole section, then stop observing.
  useEffect(() => {
    if (reducedMotion) {
      setIsVisible(true);
      return undefined;
    }
    const node = sectionRef.current;
    if (!node) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [reducedMotion]);

  // Sample session: reveal line by line, or all at once with reduced motion.
  useEffect(() => {
    if (!SHOW_SAMPLE_SESSION) return undefined;
    if (reducedMotion) {
      setShownLines(SAMPLE_SESSION.length);
      return undefined;
    }
    if (!isVisible) return undefined;
    let count = 0;
    const id = window.setInterval(() => {
      count += 1;
      setShownLines(count);
      if (count >= SAMPLE_SESSION.length) window.clearInterval(id);
    }, 600);
    return () => window.clearInterval(id);
  }, [isVisible, reducedMotion]);

  const checkable = guardians.filter((g) => g.evidenceUrl);

  return (
    <section ref={sectionRef} className="section-padding bg-mostar-dark-800 relative overflow-hidden">
      {/* Decorative background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 opacity-10 bg-cover bg-center bg-no-repeat pointer-events-none"
        style={{ backgroundImage: `url('/images/c2.png')` }}
      />
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none opacity-5">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="ai-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="20" cy="20" r="1.5" fill="rgba(139, 92, 246, 0.8)" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#ai-grid)" />
        </svg>
      </div>
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-mostar-yellow-600/5 rounded-full blur-[150px]"
      />

      <div
        className={`container-custom relative z-10 transition-opacity duration-700 motion-reduce:transition-none ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="ornate-divider-center w-24">
              <div className="ornate-diamond" />
            </div>
            <span className="font-cinzel text-sm tracking-[0.3em] text-mostar-yellow-400 uppercase">
              Roles in the Compound
            </span>
            <div className="ornate-divider-center w-24">
              <div className="ornate-diamond" />
            </div>
          </div>

          <h2 className="font-cinzel-decorative text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            MoStar AI
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-mostar-yellow-400 via-mostar-gold-400 to-mostar-yellow-400">
              The Guardians
            </span>
          </h2>

          <p className="text-white/75 max-w-2xl mx-auto">
            Each Guardian has a role and a limit. They read, weigh, carry out and record. People decide.
          </p>
        </div>

        {/* Sample session (illustrative, not live) */}
        {SHOW_SAMPLE_SESSION && (
          <div className="mb-16 max-w-3xl mx-auto">
            <div className="bg-black/80 border border-mostar-yellow-500/30 rounded-sm overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-2 bg-white/5 border-b border-white/10" aria-hidden="true">
                <span className="w-3 h-3 rounded-full bg-white/20" />
                <span className="w-3 h-3 rounded-full bg-white/20" />
                <span className="w-3 h-3 rounded-full bg-white/20" />
                <span className="ml-4 font-mono text-xs text-white/70">
                  Sample session. Illustrative, not live output.
                </span>
              </div>
              <div className="p-4 font-mono text-sm min-h-[9.5rem]" aria-hidden="true">
                {SAMPLE_SESSION.slice(0, shownLines).map((line) => (
                  <div key={line.tag} className="flex gap-3 text-white/85">
                    <span className="w-16 shrink-0 text-mostar-yellow-400">{line.tag}</span>
                    <span>{line.text}</span>
                  </div>
                ))}
              </div>
              <p className="sr-only">
                Illustrative sample, not live output. {SAMPLE_SESSION.map((l) => `${l.tag}: ${l.text}`).join(' ')}
              </p>
            </div>
          </div>
        )}

        {/* Guardians */}
        {guardians.length === 0 ? (
          <p className="text-center text-white/75">No Guardians are approved for display yet.</p>
        ) : (
          <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 list-none p-0">
            {guardians.map((agent) => {
              const Icon = ICONS[agent.id] ?? Shield;
              const model = agent.baseModelId ? modelById.get(agent.baseModelId) : undefined;
              const asOf = formatDate(agent.statusAsOf);
              return (
                <li key={agent.id}>
                  <RouterLink
                    to={`/agent/${agent.id}`}
                    className="group relative block h-full p-8 bg-mostar-dark-800 border-2 border-white/10 border-t-mostar-yellow-500/60 rounded-sm hover:border-mostar-yellow-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mostar-yellow-400 transition-colors duration-300 motion-reduce:transition-none card-hover overflow-hidden"
                  >
                    {agent.cardBg && (
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 z-0 opacity-30 group-hover:opacity-50 transition-opacity duration-700 motion-reduce:transition-none bg-cover bg-center pointer-events-none"
                        style={{ backgroundImage: `url(${agent.cardBg})` }}
                      />
                    )}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 z-0 bg-gradient-to-t from-mostar-dark-900 via-mostar-dark-900/60 to-transparent"
                    />

                    <div className="relative z-10 flex h-full flex-col">
                      <div className="flex justify-between items-start mb-8">
                        <div
                          className={`w-16 h-16 rounded-full bg-gradient-to-br ${
                            agent.gradient ?? 'from-mostar-yellow-500 to-mostar-gold-400'
                          } flex items-center justify-center border border-white/20`}
                        >
                          <Icon className="w-8 h-8 text-white" aria-hidden="true" />
                        </div>
                        {agent.status && (
                          <span className="px-3 py-1 bg-black/50 border border-white/15 rounded-full font-cinzel text-xs tracking-wide text-mostar-yellow-400">
                            {agent.status}
                            {asOf ? `, ${asOf}` : ''}
                          </span>
                        )}
                      </div>

                      <div className="mb-4">
                        {agent.role && (
                          <span className="font-cinzel text-xs tracking-[0.15em] text-white/70 block mb-1">
                            {agent.role}
                          </span>
                        )}
                        <h3 className="font-cinzel-decorative text-2xl font-bold text-white group-hover:text-mostar-yellow-300 transition-colors motion-reduce:transition-none">
                          {agent.name}
                        </h3>
                        {agent.epithet && <p className="text-sm text-white/70 italic mt-1">{agent.epithet}</p>}
                      </div>

                      <p className="text-sm text-white/85 mb-4 leading-relaxed line-clamp-3">
                        {agent.summary ?? agent.essence}
                      </p>

                      {agent.doesNot && (
                        <p className="text-sm text-white/70 mb-4">
                          <span className="text-white/90">Limit: </span>
                          {agent.doesNot}
                        </p>
                      )}

                      {agent.traits && agent.traits.length > 0 && (
                        <ul className="flex flex-wrap gap-2 mb-4 list-none p-0">
                          {agent.traits.slice(0, 3).map((t) => (
                            <li
                              key={t}
                              className="px-2 py-0.5 text-xs text-white/80 border border-white/15 rounded-full"
                            >
                              {t}
                            </li>
                          ))}
                        </ul>
                      )}

                      <div className="mt-auto pt-4 border-t border-white/10 flex items-center justify-between gap-4">
                        <span className="text-xs text-white/70">
                          {model ? `Base model: ${model.name}` : 'Read the profile'}
                        </span>
                        <ArrowRight className="w-4 h-4 text-mostar-yellow-500" aria-hidden="true" />
                      </div>
                    </div>

                    <div
                      aria-hidden="true"
                      className="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-mostar-yellow-500/0 group-hover:border-mostar-yellow-500 transition-colors duration-500 motion-reduce:transition-none rounded-tr-sm"
                    />
                  </RouterLink>
                </li>
              );
            })}
          </ul>
        )}

        {/* Base models: appears only when a model is public, verified and approved */}
        {shownModels.length > 0 && (
          <section aria-labelledby="base-models-heading" className="mt-16">
            <div className="text-center mb-8">
              <h3 id="base-models-heading" className="font-cinzel text-2xl font-semibold text-white mb-2">
                Base models
              </h3>
              <p className="text-white/75 max-w-2xl mx-auto">
                Guardians run on base models that can be swapped. The model is replaceable. The Grid is the mind.
              </p>
            </div>
            <ul className="grid md:grid-cols-3 gap-4 list-none p-0">
              {shownModels.map((m) => (
                <li key={m.id} className="p-4 bg-black/50 border border-white/10 rounded-sm">
                  <p className="text-white font-semibold">{m.name}</p>
                  <p className="text-sm text-white/70">{m.maker}</p>
                  <p className="text-sm text-white/80 mt-2">Used for {m.usedFor.toLowerCase()}</p>
                  {m.license && (
                    <p className="text-xs text-white/70 mt-2">
                      Licence:{' '}
                      {m.licenseUrl ? (
                        <a className="underline text-mostar-yellow-300" href={m.licenseUrl} rel="noopener noreferrer">
                          {m.license}
                        </a>
                      ) : (
                        m.license
                      )}
                    </p>
                  )}
                  <p className="text-xs text-white/70 mt-1">Checked {formatDate(m.verifiedOn)}</p>
                </li>
              ))}
            </ul>
            <p className="text-xs text-white/70 text-center mt-4">Model names and licences belong to their makers.</p>
          </section>
        )}

        {/* How to check: appears only when a Guardian has an evidence link */}
        {checkable.length > 0 && (
          <section aria-labelledby="how-to-check-heading" className="mt-16">
            <h3 id="how-to-check-heading" className="font-cinzel text-2xl font-semibold text-white mb-6 text-center">
              How to check
            </h3>
            <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 list-none p-0">
              {checkable.map((g) => (
                <li key={g.id}>
                  <a
                    href={g.evidenceUrl}
                    className="block p-4 bg-black/50 border border-white/10 rounded-sm text-white/85 hover:border-mostar-yellow-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mostar-yellow-400"
                  >
                    See how to check {g.name}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Closing line */}
        <figure className="mt-16 text-center">
          <blockquote className="font-cinzel text-xl text-white/85 italic max-w-2xl mx-auto">
            Tools from African intelligence.
          </blockquote>
          <figcaption className="mt-4 text-mostar-yellow-400 font-cinzel text-sm">
            MoStar Intelligent Systems Ltd
          </figcaption>
        </figure>
      </div>
    </section>
  );
};

export default MostarAI;