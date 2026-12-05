// src/data/guardiansRegistry.ts
//
// Canonical registry for The 11 Guardians of the MoStar Grid.
// Single source of truth for names, roles, bounds, limits, and slugs.
// Date as of: 2026-09-20

export interface GuardianEntity {
  slug: string;
  name: string;
  archetype: 'Advisor' | 'Assessor' | 'Judge' | 'Oracle' | 'Overlord' | 'Sentinel' | 'Atlas' | 'Healer' | 'Operator';
  role: string;
  realmId: string;
  whatItDoes: string;
  limit: string;
  epithet?: string;
  image: string;
  iconName: string;
  color: string;
  status: 'Active' | 'Under Review' | 'Staged';
  asOfDate: string;
  aliases: string[];
}

export const GUARDIANS_REGISTRY: GuardianEntity[] = [
  {
    slug: 'mo',
    name: 'Mo',
    archetype: 'Operator',
    role: 'Conductor & Chief Executor',
    realmId: 'core-citadel',
    whatItDoes: 'Coordinates the multi-agent network and carries out actions approved by human authorities with high precision.',
    limit: 'Zero irreversible execution without human cryptographic sign-off.',
    epithet: 'The Conductor',
    image: '/images/agent-mo.png',
    iconName: 'Cpu',
    color: 'mostar-light-blue',
    status: 'Active',
    asOfDate: '2026-09-20',
    aliases: ['mo-executor', 'agent-mo', 'operator'],
  },
  {
    slug: 'code-conduit',
    name: 'Code Conduit',
    archetype: 'Atlas',
    role: 'System Syntax & Infrastructure Engine',
    realmId: 'the-source',
    whatItDoes: 'Maps the Neo4j cognitive graph, executes bounded MoScripts routines, and routes API requests between sovereign sub-networks.',
    limit: 'Routes and validates cryptographic tokens; cannot authorize unverified code.',
    epithet: 'The Syntax Engine',
    image: '/images/codeconduit.png',
    iconName: 'GitBranch',
    color: 'mostar-magenta',
    status: 'Active',
    asOfDate: '2026-09-20',
    aliases: ['code_conduit', 'codeconduit', 'atlas'],
  },
  {
    slug: 'chronicles',
    name: 'Chronicles',
    archetype: 'Judge',
    role: 'Memory & Provenance Ledger',
    realmId: 'memory-archives',
    whatItDoes: 'Enforces the doctrine of "Revision, Not Deletion"—seals decisions, audits, and revision history side-by-side on an immutable ledger.',
    limit: 'Records truth and audits lineage. Cannot unilaterally rewrite past blocks.',
    epithet: 'The Scribe of Provenance',
    image: '/images/flbwritter.png',
    iconName: 'BookOpen',
    color: 'mostar-purple',
    status: 'Active',
    asOfDate: '2026-09-20',
    aliases: ['chronicles-agent', 'chronicles_ledger', 'memory-chronicles'],
  },
  {
    slug: 'flameborn-writer',
    name: 'FlameBorn Writer',
    archetype: 'Judge',
    role: 'Living Memory & Cultural Archives',
    realmId: 'memory-archives',
    whatItDoes: 'Preserves indigenous knowledge, oral testimony, and ancestral epistemologies with named source attribution and strict exit guarantees.',
    limit: 'Preserves testimony with consent. Cannot override community revocation.',
    epithet: 'Keeper of Living Memory',
    image: '/images/flame-guardian.png',
    iconName: 'BookOpen',
    color: 'mostar-purple',
    status: 'Active',
    asOfDate: '2026-09-20',
    aliases: ['flameborn_writer', 'flb-writer', 'cultural-scribe'],
  },
  {
    slug: 'woo-tak',
    name: 'Woo-Tak',
    archetype: 'Advisor',
    role: 'Guardian of the Sanctuary',
    realmId: 'adjudication',
    whatItDoes: 'Weighs proposed actions against written constitutional covenants and guards the sanctuary boundaries against unauthorised access.',
    limit: 'Evaluates and advises. A human decides.',
    epithet: 'Sanctuary Gatekeeper',
    image: '/images/woo.png',
    iconName: 'Scale',
    color: 'mostar-cyan',
    status: 'Active',
    asOfDate: '2026-09-20',
    aliases: ['woo_tak', 'woo-tak', 'sanctuary-keeper'],
  },
  {
    slug: 'sentinel',
    name: 'Sentinel',
    archetype: 'Sentinel',
    role: 'Disease & Signal Watchtower',
    realmId: 'health-life',
    whatItDoes: 'Performs multi-channel biological and early outbreak signal surveillance, flagging health hazards for certified clinical review.',
    limit: 'Detects, flags, and recommends. Certified human personnel decide.',
    epithet: 'The Watchtower',
    image: '/images/sentinel-guardian.png',
    iconName: 'Activity',
    color: 'mostar-cyan',
    status: 'Active',
    asOfDate: '2026-09-20',
    aliases: ['sentinel-watchtower', 'disease-sentinel', 'sentinel-net'],
  },
  {
    slug: 'atlas-m',
    name: 'Atlas-M',
    archetype: 'Atlas',
    role: 'Geospatial & Supply Logistics Mesh',
    realmId: 'real-world-gateway',
    whatItDoes: 'Coordinates regional supply prepositioning, route mapping, and AfroTrack inventory telemetry across sovereign African corridors.',
    limit: 'Models prepositioning options; logistics dispatch requires human sign-off.',
    epithet: 'The Cartographer of Corridors',
    image: '/images/eco-networks.png',
    iconName: 'Globe',
    color: 'mostar-light-blue',
    status: 'Active',
    asOfDate: '2026-09-20',
    aliases: ['atlas_m', 'atlas-logistics', 'atlas-mesh'],
  },
  {
    slug: 'sovereign-healer',
    name: 'Sovereign Healer',
    archetype: 'Healer',
    role: 'Medical Signal & Biosurveillance Core',
    realmId: 'health-life',
    whatItDoes: 'Processes clinical signal feeds, epidemiological risk patterns, and emergency supply requirements during health crises.',
    limit: 'Recommends resource allocation; medical personnel authorize deployment.',
    epithet: 'The Guardian of Vitality',
    image: '/images/healer.png',
    iconName: 'HeartPulse',
    color: 'mostar-green',
    status: 'Active',
    asOfDate: '2026-09-20',
    aliases: ['sovereign_healer', 'healer-core', 'medical-sentinel'],
  },
  {
    slug: 'oracle',
    name: 'Oracle',
    archetype: 'Oracle',
    role: 'Truth Engine & Citation Gate',
    realmId: 'the-oracle',
    whatItDoes: 'Verifies answers against stored records, producing deterministic citation chains and negative lookup proofs when records are absent.',
    limit: 'Verifies citations against store. Does not generate answers without records.',
    epithet: 'The Citation Gate',
    image: '/images/oracle.png',
    iconName: 'Eye',
    color: 'mostar-light-blue',
    status: 'Active',
    asOfDate: '2026-09-20',
    aliases: ['the_oracle', 'oracle-gate', 'truth-oracle'],
  },
  {
    slug: 'operator',
    name: 'The Operator',
    archetype: 'Operator',
    role: 'Real-World Gateway & Field Execution',
    realmId: 'real-world-gateway',
    whatItDoes: 'Triggers real-world execution workflows, RFID shipment tracking, and operational field integrations upon human sign-off.',
    limit: 'Executes verified operational triggers only after human authority sign-off.',
    epithet: 'The Field Conductor',
    image: '/images/agent-rad-x.png',
    iconName: 'Shield',
    color: 'mostar-cyan',
    status: 'Active',
    asOfDate: '2026-09-20',
    aliases: ['the_operator', 'field-operator', 'real-world-operator'],
  },
  {
    slug: 'nyame',
    name: 'Nyame',
    archetype: 'Assessor',
    role: 'Sanctuary Archivist & Epistemic Sentinel',
    realmId: 'adjudication',
    whatItDoes: 'Audits boundary invariants, cross-checks data isolation rules, and protects sanctuary archives from unauthorized extraction.',
    limit: 'Enforces vault boundary constraints and reports audit exceptions.',
    epithet: 'The Silent Sentinel',
    image: '/images/balancer-guardian.png',
    iconName: 'ShieldAlert',
    color: 'mostar-magenta',
    status: 'Active',
    asOfDate: '2026-09-20',
    aliases: ['nyame-archivist', 'sanctuary-archivist', 'breda-cover'],
  },
];

export const getGuardianBySlug = (slugOrAlias: string): GuardianEntity | undefined => {
  const normalized = slugOrAlias.toLowerCase().trim();
  return GUARDIANS_REGISTRY.find(
    (g) => g.slug === normalized || g.aliases.includes(normalized)
  );
};
