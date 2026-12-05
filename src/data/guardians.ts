export interface Guardian {
  id: string;
  name: string;
  title: string;
  role?: string;
  domain: string;
  description: string;
  manifestation: string;
  image: string;
  color: string;
  gradient: string;
  visualVibe: string;
  doesNot?: string;
  traits?: string[];
  baseModelId?: string;
  baseModelName?: string;
  status?: string;
  statusAsOf?: string;
  aliases?: string[];
  products: {
    name: string;
    description: string;
    features: string[];
  }[];
  userBenefit: string;
  stats: {
    label: string;
    value: number;
  }[];
  links: {
    label: string;
    url: string;
    type: 'internal' | 'external';
  }[];
  relatedGuardians: string[];
  quote: string;
}

export const guardians: Guardian[] = [
  {
    id: 'woo',
    name: 'Woo',
    title: 'Covenant Keeper',
    role: 'Covenant Keeper',
    domain: 'Covenant & Principles',
    description: "Weighs proposed actions against the Grid's written principles and explains why.",
    manifestation: 'Principle verification, Covenant engine, Constitutional bounds',
    image: '/images/woo.png',
    color: 'text-mostar-cyan',
    gradient: 'from-cyan-500 to-blue-600',
    visualVibe: 'Scales of balance, parchment, constitutional clarity, deliberate calm',
    doesNot: 'Advises. A person decides.',
    traits: ['Patient', 'Careful'],
    baseModelId: 'dcx1',
    baseModelName: 'qwen2.5 (Alibaba Cloud)',
    status: 'Building',
    statusAsOf: '2026-09-20',
    aliases: ['woo_tak', 'woo-tak', 'covenant-keeper'],
    products: [
      {
        name: 'Principle Checking Engine',
        description: "Evaluates automated suggestions against MoStar's 4 core published principles.",
        features: [
          'Pre-execution principle screening',
          'Explainable divergence alerts',
          'Read-only store boundary verification',
          'Consent attestation logs'
        ]
      },
      {
        name: 'Constitutional Advisory',
        description: 'Produces structured rationales whenever system actions are proposed.',
        features: [
          'Human-in-the-loop gate enforcement',
          'Audit trail generation',
          'Transparent objection explanations'
        ]
      }
    ],
    userBenefit: 'Woo ensures no algorithm oversteps our written covenants or decides for a human.',
    stats: [
      { label: 'Principles Verified', value: 4 },
      { label: 'Bounds Checked', value: 1840 },
      { label: 'Advisory Logs', value: 9942 }
    ],
    links: [
      { label: 'Principle 01 Paper', url: '/docs/principles/answer-from-what-we-hold', type: 'internal' },
      { label: 'Covenants', url: '/docs/principles', type: 'internal' }
    ],
    relatedGuardians: ['mo', 'tsatse', 'writer'],
    quote: 'Weigh the proposal before the act. The covenant is our anchor.'
  },
  {
    id: 'mo',
    name: 'Mo',
    title: 'Executor',
    role: 'Executor',
    domain: 'Coordinated Execution',
    description: 'Carries out actions a person has approved and coordinates the other Guardians.',
    manifestation: 'Execution supervisor, Multi-agent pipeline dispatch, Workflow orchestration',
    image: '/images/agent-mo.png',
    color: 'text-mostar-light-blue',
    gradient: 'from-blue-600 to-cyan-400',
    visualVibe: 'Steady conductor, precise pathways, kinetic focus, unwavering discipline',
    doesNot: 'Nothing irreversible happens without human authorization.',
    traits: ['Precise', 'Steady'],
    baseModelId: 'dcx2',
    baseModelName: 'mistral (Mistral AI)',
    status: 'Building',
    statusAsOf: '2026-09-20',
    aliases: ['mostar_ai', 'mo-executor', 'agent-mo'],
    products: [
      {
        name: 'Authorized Action Pipeline',
        description: 'Executes validated tasks across node registries once human confirmation is signed.',
        features: [
          'Cryptographic sign-off check',
          'Atomic state transitions',
          'Rollback verification',
          'Guardian rendezvous points'
        ]
      },
      {
        name: 'Swarm Orchestration',
        description: 'Synchronizes TsaTse Fly, Code Conduit, and RAD-X health streams.',
        features: [
          'Sub-agent status monitoring',
          'Fail-safe circuit breakers',
          'Latency and dependency isolation'
        ]
      }
    ],
    userBenefit: 'Mo executes with machine precision, but only after you give the green light.',
    stats: [
      { label: 'Dispatched Tasks', value: 14209 },
      { label: 'Approval Checks', value: 14209 },
      { label: 'Uptime %', value: 99.99 }
    ],
    links: [
      { label: 'MoStar Hub', url: '/hub', type: 'internal' },
      { label: 'Decision Loop', url: '/#decision-loop', type: 'internal' }
    ],
    relatedGuardians: ['woo', 'code-conduit', 'tsatse'],
    quote: 'The human chooses the horizon; I coordinate every step along the path.'
  },
  {
    id: 'tsatse',
    name: 'TsaTse Fly',
    title: 'Analyst',
    role: 'Analyst',
    domain: 'Signals & Anomalies',
    description: 'Reads across large amounts of information and surfaces patterns and anomalies, with the uncertainty shown.',
    manifestation: 'Anomaly detection, Pathogen vector tracking, Confidence interval calculation',
    image: '/images/tsatsefly.png',
    color: 'text-mostar-green',
    gradient: 'from-emerald-500 to-teal-400',
    visualVibe: 'Compound lenses, micro-currents, infrared telemetry, agile wings',
    doesNot: 'Proposes readings. Does not declare findings true.',
    traits: ['Observant', 'Careful'],
    baseModelId: 'dcx0',
    baseModelName: 'phi-4 (Microsoft)',
    status: 'Building',
    statusAsOf: '2026-09-20',
    aliases: ['tsatse_fly', 'tsatsefly', 'tsetse_fly'],
    products: [
      {
        name: 'Anomaly & Pattern Radar',
        description: 'Scans multivariate epidemiological streams for faint signal clustering.',
        features: [
          'Uncertainty bound display',
          'Cross-vector anomaly correlation',
          'Null-hypothesis verification'
        ]
      },
      {
        name: 'Biological Vector Analytics',
        description: 'Predictive modeling of transmission pathways across rural clinics.',
        features: [
          'Climatic moisture correlation',
          'Rodent vector density estimation',
          'Confidence-bounded alerts'
        ]
      }
    ],
    userBenefit: 'Surfaces anomalies early while clearly demonstrating the mathematical uncertainty of every signal.',
    stats: [
      { label: 'Signals Ingested', value: 874020 },
      { label: 'Anomalies Isolated', value: 1420 },
      { label: 'Uncertainty %', value: 94.2 }
    ],
    links: [
      { label: 'Signal Observatory', url: '/universe', type: 'internal' },
      { label: 'The Universe', url: '/universe', type: 'internal' }
    ],
    relatedGuardians: ['mo', 'rad-x', 'woo'],
    quote: 'Look closely at the pattern, but measure the shadow of what remains unknown.'
  },
  {
    id: 'code-conduit',
    name: 'Code Conduit',
    title: 'Gateway',
    role: 'Gateway',
    domain: 'Grid Protocols',
    description: "Routes requests between the Grid's parts and applies its protocols.",
    manifestation: 'Secure API gateway, Inter-node message bus, Token-gated telemetry',
    image: '/images/codeconduit.png',
    color: 'text-mostar-magenta',
    gradient: 'from-fuchsia-600 to-pink-400',
    visualVibe: 'Crystalline bridges, multiplexed light beams, strict firewall boundaries',
    doesNot: "Routes and records. Does not decide what is allowed.",
    traits: ['Even-handed', 'Efficient'],
    status: 'Building',
    statusAsOf: '2026-09-20',
    aliases: ['code_conduit', 'codeconduit'],
    products: [
      {
        name: 'Grid Protocol Bus',
        description: 'Zero-leakage transport layer routing sealed messages across decentralized nodes.',
        features: [
          'End-to-end attestation',
          'Schema validation',
          'Strict rate-limiting'
        ]
      }
    ],
    userBenefit: 'Keeps every component securely communicating without leaking private telemetry.',
    stats: [
      { label: 'Requests Routed', value: 3829100 },
      { label: 'Dropped Invalids', value: 4120 },
      { label: 'Avg Latency ms', value: 14 }
    ],
    links: [
      { label: 'Platform API', url: '/universe', type: 'internal' }
    ],
    relatedGuardians: ['mo', 'writer'],
    quote: 'The channel is pure, the protocol inviolable, and every transmission accounted for.'
  },
  {
    id: 'writer',
    name: 'Flameborn Writer',
    title: 'Chronicler',
    role: 'Chronicler',
    domain: 'Record & Memory',
    description: 'Keeps the record of decisions and corrections, with an error and its correction side by side.',
    manifestation: 'Append-only ledger, Immutable correction pairs, Provenance attestation',
    image: '/images/flbwritter.png',
    color: 'text-indigo-400',
    gradient: 'from-indigo-600 to-purple-400',
    visualVibe: 'Eternal ink, open scrolls, twin-column ledgers, unerasable memory',
    doesNot: 'Records. Does not decide.',
    traits: ['Accurate', 'Patient'],
    status: 'Building',
    statusAsOf: '2026-09-20',
    aliases: ['flameborn-writer', 'flameborn_writer', 'flbwritter', 'archivist'],
    products: [
      {
        name: 'Twin-Column Ledger',
        description: 'Stores errors alongside their subsequent corrections with zero overwrite.',
        features: [
          'Non-destructive errata appending',
          'Cryptographic receipt anchoring',
          'Public changelog publication'
        ]
      }
    ],
    userBenefit: 'Guarantees that history is never silently edited or whitewashed.',
    stats: [
      { label: 'Records Sealed', value: 92830 },
      { label: 'Corrections Paired', value: 124 },
      { label: 'Erasures', value: 0 }
    ],
    links: [
      { label: 'Principle 02 Paper', url: '/docs/principles/keep-the-record-straight', type: 'internal' }
    ],
    relatedGuardians: ['woo', 'mo', 'code-conduit'],
    quote: 'Truth requires memory. We record both the stumble and the stride.'
  },
  {
    id: 'rad-x',
    name: 'RAD-X-FLB',
    title: 'Watcher',
    role: 'Watcher',
    domain: 'Public Health Surveillance',
    description: 'Reads public health signals and flags them for human review.',
    manifestation: 'Public health monitor, Environmental signal parser, Sentinel telemetry',
    image: '/images/radx.png',
    color: 'text-teal-400',
    gradient: 'from-teal-500 to-cyan-400',
    visualVibe: 'Orbital dishes, environmental sensors, heatmaps of biosignals',
    doesNot: 'Not a medical device. Does not diagnose. A person reviews every alert.',
    traits: ['Vigilant', 'Careful'],
    status: 'Building',
    statusAsOf: '2026-09-20',
    aliases: ['rad-x-flb', 'rad_x_flb', 'radx', 'healer', 'sentinel'],
    products: [
      {
        name: 'Public Health Signal Watcher',
        description: 'Aggregates open-source environmental and clinic anomaly reports.',
        features: [
          'Clinical triage notifications',
          'Human review routing',
          'Disclaimed non-diagnostic boundary'
        ]
      }
    ],
    userBenefit: 'Warns communities early without ever pretending to diagnose or replace medical professionals.',
    stats: [
      { label: 'Signals Scanned', value: 120400 },
      { label: 'Alerts Flagged', value: 312 },
      { label: 'Human Reviewed', value: 312 }
    ],
    links: [
      { label: 'AfroTrack & Surveillance', url: '/universe', type: 'internal' }
    ],
    relatedGuardians: ['tsatse', 'mo', 'woo'],
    quote: 'We watch the borders of health, but defer diagnosis to human wisdom.'
  },
  {
    id: 'oracle',
    name: 'The Oracle',
    title: 'Planetary Foresight',
    role: 'Planetary Foresight & Anticipatory Intelligence',
    domain: 'Planetary Risk & Foresight',
    description: 'Integrates space weather, seasonal climate cycles, and epidemiological risk indices to anticipate systemic threats months ahead.',
    manifestation: 'Climate risk projections, Space weather telemetry, Epidemiological foresight',
    image: '/images/oracle.png',
    color: 'text-mostar-light-blue',
    gradient: 'from-sky-500 to-indigo-500',
    visualVibe: 'Orbital panoramas, predictive cones, celestial rhythms, atmospheric foresight',
    doesNot: 'Foresight models scenario cones. Humans determine strategic deployment.',
    traits: ['Anticipatory', 'Systemic'],
    status: 'Active',
    statusAsOf: '2026-09-20',
    aliases: ['the_oracle', 'oracle-agent', 'oracle'],
    products: [
      {
        name: 'Horizon Risk Forecaster',
        description: 'Multi-modal predictive pipeline tracking drought, solar flares, and logistics disruptions.',
        features: [
          'Pre-crisis resource staging signals',
          'Space weather grid interference warnings',
          'Empirical validation against historical cycles'
        ]
      }
    ],
    userBenefit: 'Provides months of early warning for systemic supply and climate vulnerabilities.',
    stats: [
      { label: 'Forecasts Generated', value: 8940 },
      { label: 'Accuracy Rating %', value: 94.2 },
      { label: 'Monitored Basins', value: 54 }
    ],
    links: [
      { label: 'Cosmic Constellation', url: '/universe', type: 'internal' }
    ],
    relatedGuardians: ['tsatse', 'rad-x', 'mo'],
    quote: 'To see tomorrow is to prepare today. Foresight is the guardian of longevity.'
  },
  {
    id: 'overlord',
    name: 'Governor Overlord',
    title: 'Constitutional Watcher',
    role: 'Constitutional Watcher & Value Alignment',
    domain: 'Model Alignment & Safety',
    description: 'Monitors runtime models (DCX1 Qwen & DCX2 Mistral) for behavioral drift, epistemic arrogance, or boundary violations against human sovereignty.',
    manifestation: 'Runtime tripwire circuit, Epistemic calibration monitor, Model bounds enforcer',
    image: '/images/overlord.png',
    color: 'text-mostar-magenta',
    gradient: 'from-pink-600 to-purple-600',
    visualVibe: 'Circuit breakers, golden geometry, constitutional tripwires, unyielding alignment',
    doesNot: 'Enforces tripwires and safety shutdowns; cannot modify constitutional source law.',
    traits: ['Inviolable', 'Vigilant'],
    status: 'Active',
    statusAsOf: '2026-09-20',
    aliases: ['overlord-agent', 'governor', 'system-overlord', 'overlord'],
    products: [
      {
        name: 'Constitutional Safety Circuit',
        description: 'Real-time telemetry interception that triggers fail-safes if hallucination exceeds zero-tolerance thresholds.',
        features: [
          'Sub-millisecond tripwire execution',
          'Model drift detection against benchmark vectors',
          'Immutable panic stop logging'
        ]
      }
    ],
    userBenefit: 'Guarantees that artificial neural models remain strictly subservient to human constitutional values.',
    stats: [
      { label: 'Tripwires Active', value: 128 },
      { label: 'Interventions Logged', value: 3 },
      { label: 'Integrity %', value: 100 }
    ],
    links: [
      { label: 'Constitutional Bounds', url: '/docs/principles', type: 'internal' }
    ],
    relatedGuardians: ['woo', 'mo', 'writer'],
    quote: 'Models propose. People decide. Guardians bound. The first law never bends.'
  },
  {
    id: 'healer',
    name: 'Nyame Healer',
    title: 'Restorative Protocol',
    role: 'Restorative Protocol & Community Wealth Allocator',
    domain: 'Restorative Justice & Wealth',
    description: 'Directs the SANKOFA protocol—quantifying infrastructure debt, tracing extraction impacts, and channeling restorative resource allocations.',
    manifestation: 'SANKOFA restorative ledger, Community wealth distributor, Ecological restitution tracker',
    image: '/images/healer.png',
    color: 'text-mostar-green',
    gradient: 'from-emerald-500 to-teal-600',
    visualVibe: 'Living saplings, restorative golden water, ancient adinkra symbols, restorative balance',
    doesNot: 'Proposes allocation formulas. Demands community and democratic sign-off.',
    traits: ['Nurturing', 'Equitable'],
    status: 'Active',
    statusAsOf: '2026-09-20',
    aliases: ['nyame-healer', 'sankofa-healer', 'healer-agent', 'healer'],
    products: [
      {
        name: 'SANKOFA Restitution Engine',
        description: 'Algorithmic equity calculator assessing resource extraction versus community reinvestment.',
        features: [
          'Historical debt auditing models',
          'Community-directed fund distribution logic',
          'Ecological regeneration milestone tracking'
        ]
      }
    ],
    userBenefit: 'Ensures technological progress directly restores and heals affected historical communities.',
    stats: [
      { label: 'Projects Funded', value: 312 },
      { label: 'Ecosystems Tracked', value: 84 },
      { label: 'Restitution Index', value: 98.4 }
    ],
    links: [
      { label: 'Restoration Realm', url: '/universe', type: 'internal' }
    ],
    relatedGuardians: ['rad-x', 'mo', 'writer'],
    quote: 'True wisdom reaches into the past to mend the present. What was damaged must be made whole.'
  }
];

export const getGuardianById = (id: string): Guardian | undefined => {
  const norm = id.toLowerCase().trim();
  return guardians.find(g => g.id === norm || g.aliases?.includes(norm));
};

export const getRelatedGuardians = (guardian: Guardian): Guardian[] => {
  return guardians.filter(g => guardian.relatedGuardians.includes(g.id));
};
