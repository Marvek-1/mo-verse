export interface UniverseRealm {
  id: string;
  name: string;
  subtitle: string;
  category: 'Spiritual Anchor' | 'Cognitive Citadel' | 'Gateway' | 'Sovereign Realm' | 'Physical Manifestation';
  description: string;
  philosophicalAxiom: string;
  technicalFunction: string;
  connectedAgents: string[];
  associatedSystems: string[];
  color: string;
  accentHex: string;
  iconName: string;
  position: { x: number; y: number }; // 0-100% relative coordinates for cosmological map
  pathways: string[];
}

export interface UniversePathway {
  id: string;
  name: string;
  from: string;
  to: string;
  description: string;
  flowType: 'divine-truth' | 'ingestion' | 'validation' | 'manifestation' | 'restoration';
  color: string;
}

export interface UniverseSystem {
  id: string;
  name: string;
  category: 'Core' | 'Language & knowledge' | 'Platform' | 'Applications' | 'Initiatives';
  realmId: string;
  oneLine: string;
  notThis: string;
  status: 'Pilot' | 'In Training' | 'Building' | 'Planned' | 'Paused';
  since?: string;
  worksWith: string[];
  evidenceUrl?: string;
  public: boolean;
  approvedBy?: string | null;
}

export const UNIVERSE_REALMS: UniverseRealm[] = [
  {
    id: "the-source",
    name: "The Source",
    subtitle: "Purpose · Values · Divine Truth · Guiding Light",
    category: "Spiritual Anchor",
    description: "The transcendent apex of the MoStar universe. It holds the core value alignment and spiritual mandate: that intelligence is a sacred trust meant exclusively for human flourishing and planetary balance.",
    philosophicalAxiom: "Intelligence with a Conscience. Models never transcend the sacred dignity of human life.",
    technicalFunction: "Constitution validator, ethical axiom injection, and high-order policy alignment weights.",
    connectedAgents: ["Woo-Tak", "Overlord (Governor)"],
    associatedSystems: ["the-grid", "moscript"],
    color: "amber",
    accentHex: "#fbbf24",
    iconName: "Sun",
    position: { x: 50, y: 8 },
    pathways: ["truth-flows", "divine-guidance"]
  },
  {
    id: "sovereign-pass",
    name: "Sovereign Pass",
    subtitle: "Identity · Source Verification · Authorization",
    category: "Gateway",
    description: "The border control and verification gateway of the network. Verifies provenance, protects African data sovereignty from extraction, and enforces asymmetric access rights.",
    philosophicalAxiom: "Sovereignty is non-negotiable. Data from our lands cannot be harvested without collective consent.",
    technicalFunction: "Decentralized DID verification, NOODL data sovereignty protocols, privacy-preserving verification proofs, and API token gates.",
    connectedAgents: ["Sentinel (RAD-X)", "Gateway (Code Conduit)"],
    associatedSystems: ["platform-api", "signal-observatory"],
    color: "cyan",
    accentHex: "#22d3ee",
    iconName: "ShieldCheck",
    position: { x: 26, y: 32 },
    pathways: ["ingestion-pathways", "truth-flows"]
  },
  {
    id: "the-core",
    name: "The Core Citadel",
    subtitle: "Knowledge-Graph Memory · Neural & Symbolic Reasoning · Alignment",
    category: "Cognitive Citadel",
    description: "The central processing heart of the MoStar architecture. Operates neural and symbolic reasoning, hybrid knowledge-graph memory, and deterministic truth gating.",
    philosophicalAxiom: "Reasoning over raw regurgitation. Explaining the 'why' behind every synthesis.",
    technicalFunction: "Multi-model synthesis, knowledge-graph memory traversals, local model orchestration, and explainable inference.",
    connectedAgents: ["Executor (Mo)", "Woo-Tak", "Atlas (Code Conduit)"],
    associatedSystems: ["the-grid", "platform-api", "ibibio-language-layer"],
    color: "yellow",
    accentHex: "#facc15",
    iconName: "BrainCircuit",
    position: { x: 50, y: 38 },
    pathways: ["truth-flows", "knowledge-connects", "peoples-rise"]
  },
  {
    id: "africa-renaissance",
    name: "Africa Renaissance Realm",
    subtitle: "Health · Sovereign Education · Innovation · Prosperity",
    category: "Sovereign Realm",
    description: "The manifestation realm where governed intelligence powers physical African realities: disease surveillance, food security, vernacular education, and sovereign economic networks.",
    philosophicalAxiom: "African solutions for African challenges, built with native epistemologies and collective prosperity.",
    technicalFunction: "Epidemiological signal fusion, vernacular language models (Ibibio, Swahili, Yoruba), and sovereign asset tokenization.",
    connectedAgents: ["Sentinel (RAD-X)", "Atlas", "Operator (Mo)"],
    associatedSystems: ["flameborn", "afrotrack", "ibibio-language-layer"],
    color: "emerald",
    accentHex: "#34d399",
    iconName: "Sparkles",
    position: { x: 18, y: 62 },
    pathways: ["knowledge-connects", "peoples-rise"]
  },
  {
    id: "the-oracle",
    name: "The Oracle Realm",
    subtitle: "Foresight · Pattern Recognition · Planetary Signals · Wisdom",
    category: "Sovereign Realm",
    description: "Anticipatory intelligence looking ahead into climate shifts, public health anomalies, and macroeconomic cycles. Combines satellite earth observation with historical wisdom.",
    philosophicalAxiom: "True foresight sees both the storm and the root that withstands it.",
    technicalFunction: "Space weather telemetry ingestion, grey system theory prepositioning (N-AHP/N-TOPSIS), and environmental forecasting.",
    connectedAgents: ["Oracle", "Assessor (TsaTse Fly)"],
    associatedSystems: ["signal-observatory", "deepcal-logistics"],
    color: "indigo",
    accentHex: "#818cf8",
    iconName: "Eye",
    position: { x: 38, y: 64 },
    pathways: ["knowledge-connects", "truth-flows"]
  },
  {
    id: "adjudication",
    name: "The Adjudication Realm",
    subtitle: "Evidence · Dispute Resolution · Accountability · Justice",
    category: "Sovereign Realm",
    description: "The ethical courtroom and verification chamber. Evaluates model outputs against constitutional bounds, detects epistemic drift, and adjudicates disputed facts transparently.",
    philosophicalAxiom: "Truth is verifiable, not probabilistic. Absence can be proven; every claim must cite its source.",
    technicalFunction: "TruthEngine 3.0 source-linked verification, append-only forensic audit trails, and multi-model synthesis validation.",
    connectedAgents: ["Judge", "Woo-Tak"],
    associatedSystems: ["the-grid", "testimony-pilot"],
    color: "purple",
    accentHex: "#a855f7",
    iconName: "Scale",
    position: { x: 62, y: 64 },
    pathways: ["truth-flows", "knowledge-connects"]
  },
  {
    id: "memory-archives",
    name: "The Memory Archives",
    subtitle: "Append-Only Records · Revision Not Deletion · Full Lineage",
    category: "Sovereign Realm",
    description: "The permanent memory substrate of the network. Replaces historical erasure with source-linked provenance: errors and their corrections are kept side-by-side.",
    philosophicalAxiom: "Revision, Not Deletion. Memory is an honest ledger of where we have walked.",
    technicalFunction: "Verifiable revision chains, append-only provenance logs, sealed transaction records in MoScript, and distributed archival.",
    connectedAgents: ["Chronicler (Flameborn Writer)", "Atlas"],
    associatedSystems: ["the-grid", "testimony-pilot", "moscript"],
    color: "blue",
    accentHex: "#60a5fa",
    iconName: "BookOpenCheck",
    position: { x: 82, y: 62 },
    pathways: ["knowledge-connects", "truth-flows"]
  },
  {
    id: "restoration",
    name: "The Restoration Realm",
    subtitle: "Reparation · Reallocation · Community Wealth · Healing",
    category: "Sovereign Realm",
    description: "Dedicated to restorative economic and social justice. Traces outbreaks back to the infrastructure failures behind them, so recovery addresses causes, not only symptoms.",
    philosophicalAxiom: "Intelligence without restoration is merely modern colonization. We build to heal what was broken.",
    technicalFunction: "SANKOFA protocol execution, infrastructure root-cause ledger, and community recovery allocation planning.",
    connectedAgents: ["Healer", "Assessor (TsaTse Fly)"],
    associatedSystems: ["flameborn", "testimony-pilot"],
    color: "rose",
    accentHex: "#fb7185",
    iconName: "HeartPulse",
    position: { x: 28, y: 84 },
    pathways: ["peoples-rise", "restoration-flows"]
  },
  {
    id: "collaboration",
    name: "The Collaboration Realm",
    subtitle: "People · AI · Partners · Co-Creation · Shared Prosperity",
    category: "Sovereign Realm",
    description: "The shared commons where human wisdom and autonomous agent capabilities co-create. No top-down exploitation; reciprocal learning governed by Ubuntu ethics.",
    philosophicalAxiom: "Ubuntu in Silicon: I am because we are. Humanity and technology in reciprocal equilibrium.",
    technicalFunction: "Federated agent coordination, multi-party collaboration, shared knowledge contribution APIs, and community governance voting.",
    connectedAgents: ["Woo-Tak", "Operator (Mo)", "All Guardians"],
    associatedSystems: ["platform-api", "afrotrack"],
    color: "teal",
    accentHex: "#2dd4bf",
    iconName: "Users",
    position: { x: 50, y: 86 },
    pathways: ["knowledge-connects", "peoples-rise"]
  },
  {
    id: "builder",
    name: "The Builder Realm",
    subtitle: "Agents · Tools · Automation · Execution · Real-World Impact",
    category: "Sovereign Realm",
    description: "The industrial execution layer turning verified reasoning into tangible actions: supply dispatches, governed contract execution, telemetry alerts, and ground operations with human sign-off.",
    philosophicalAxiom: "Action follows truth. Tools exist to execute what conscience approves.",
    technicalFunction: "Autonomous agent execution engine, MoScript compiler, hardware IoT actuation, and cold-chain logistics routing.",
    connectedAgents: ["Operator (Mo)", "Sentinel (RAD-X)", "Atlas"],
    associatedSystems: ["afrotrack", "platform-api", "moscript"],
    color: "orange",
    accentHex: "#fb923c",
    iconName: "Hammer",
    position: { x: 72, y: 84 },
    pathways: ["peoples-rise", "truth-flows"]
  },
  {
    id: "real-world",
    name: "The Real World",
    subtitle: "People · Communities · Designed for Use Across Africa · Ground Truth",
    category: "Physical Manifestation",
    description: "The bedrock and beneficiary of the entire MoStar Universe: the mothers, farmers, doctors, engineers, and youth across the continent whose lives are tangibly uplifted.",
    philosophicalAxiom: "The human is the measure. If it does not serve the community in the soil, it is vanity.",
    technicalFunction: "Physical RFID/QR scanning, mobile edge nodes, community health clinics, and rural logistics networks.",
    connectedAgents: ["Sentinel (RAD-X)", "Healer", "All Guardians"],
    associatedSystems: ["afrotrack", "flameborn", "signal-observatory"],
    color: "green",
    accentHex: "#4ade80",
    iconName: "Globe",
    position: { x: 50, y: 96 },
    pathways: ["ingestion-pathways", "peoples-rise"]
  }
];

export const UNIVERSE_PATHWAYS: UniversePathway[] = [
  {
    id: "divine-guidance",
    name: "Divine Purpose & Axiom Vector",
    from: "the-source",
    to: "the-core",
    description: "Downward transmission of constitutional principles and human dignity bounds into the reasoning core.",
    flowType: "divine-truth",
    color: "#fbbf24"
  },
  {
    id: "ingestion-pathways",
    name: "Ingestion Pathways",
    from: "real-world",
    to: "sovereign-pass",
    description: "Real-world sensor, disease signal, and supply chain telemetry streams passing through governed sovereignty verification.",
    flowType: "ingestion",
    color: "#22d3ee"
  },
  {
    id: "truth-flows",
    name: "Truth Flows",
    from: "sovereign-pass",
    to: "the-core",
    description: "Source-linked ground truth data injected into neural and symbolic reasoning pipelines and knowledge-graph memory.",
    flowType: "validation",
    color: "#facc15"
  },
  {
    id: "knowledge-connects",
    name: "Knowledge Connects",
    from: "the-core",
    to: "adjudication",
    description: "Harmonized semantic relations distributed across specialized realms for foresight, ethics, and archive sealing.",
    flowType: "validation",
    color: "#a855f7"
  },
  {
    id: "peoples-rise",
    name: "Peoples Rise (Manifestation Flows)",
    from: "builder",
    to: "real-world",
    description: "Direct real-world execution delivering medicine, verified information, infrastructure, and sovereign economic power.",
    flowType: "manifestation",
    color: "#34d399"
  },
  {
    id: "restoration-flows",
    name: "Restoration & Healing Flows",
    from: "restoration",
    to: "real-world",
    description: "SANKOFA reparative capital and community wealth flows allocated to repair systemic deficits.",
    flowType: "restoration",
    color: "#fb7185"
  }
];

export const UNIVERSE_SYSTEMS: UniverseSystem[] = [
  {
    id: "the-grid",
    name: "The Grid",
    category: "Core",
    realmId: "the-core",
    oneLine: "The memory and runtime the Guardians work in, powered by neural and symbolic reasoning and knowledge-graph memory.",
    notThis: "Not a single model. Models sit inside it and can be swapped.",
    status: "Pilot",
    since: "2026-09-20",
    worksWith: ["moscript", "platform-api", "flameborn"],
    evidenceUrl: "/docs/principles/answer-from-what-we-hold",
    public: true,
    approvedBy: "Founder"
  },
  {
    id: "truthengine-3",
    name: "Truth Engine 3.0",
    category: "Core",
    realmId: "adjudication",
    oneLine: "Ethical enforcement layer with verifiable source-linked logic, transparent verdict chains, and forensic audits.",
    notThis: "Not an opaque black-box grader. Every verdict cites reproducible stored evidence.",
    status: "Pilot",
    since: "2026-09-20",
    worksWith: ["the-grid", "moscript", "testimony-pilot"],
    evidenceUrl: "/docs/principles/absence-can-be-proven",
    public: true,
    approvedBy: "Founder"
  },
  {
    id: "reasoning-core",
    name: "Reasoning Core",
    category: "Core",
    realmId: "the-core",
    oneLine: "Neural and symbolic reasoning engine pairing multi-model synthesis with explainable inference.",
    notThis: "Not an unmonitored chatbot. All inference generates explicit rationale trees.",
    status: "Pilot",
    since: "2026-09-20",
    worksWith: ["the-grid", "platform-api"],
    evidenceUrl: "/docs",
    public: true,
    approvedBy: "Founder"
  },
  {
    id: "mostar-native",
    name: "MoStar Native",
    category: "Language & knowledge",
    realmId: "africa-renaissance",
    oneLine: "Our first foundation AI model, trained from scratch on strictly governed African-language and knowledge resources, with Ibibio as a priority language.",
    notThis: "Not scraped from unconsented public data. Managed under strict linguistic and community stewardship.",
    status: "In Training",
    since: "2026-09-20",
    worksWith: ["the-grid", "ibibio-language-layer", "testimony-pilot"],
    evidenceUrl: "/technologies",
    public: true,
    approvedBy: "Founder"
  },
  {
    id: "moscript",
    name: "MoScript",
    category: "Language & knowledge",
    realmId: "memory-archives",
    oneLine: "A small language and runtime for describing, sealing, and deterministically verifying governed actions.",
    notThis: "Not a general-purpose programming language.",
    status: "Building",
    since: "2026-09-20",
    worksWith: ["the-grid", "platform-api", "truthengine-3"],
    evidenceUrl: "/docs",
    public: true,
    approvedBy: "Founder"
  },
  {
    id: "ibibio-language-layer",
    name: "Ibibio Language Layer",
    category: "Language & knowledge",
    realmId: "africa-renaissance",
    oneLine: "Ibibio is the priority language of MoStar Native, and Mo Voice is learning to speak it.",
    notThis: "Not a commercial translation scraper. Managed under indigenous cultural stewardship.",
    status: "Building",
    since: "2026-09-20",
    worksWith: ["the-grid", "testimony-pilot", "mostar-native"],
    evidenceUrl: "/docs",
    public: true,
    approvedBy: "Founder"
  },
  {
    id: "testimony-pilot",
    name: "Testimony Pilot",
    category: "Language & knowledge",
    realmId: "memory-archives",
    oneLine: "Living human testimony held with named sources, explicit recorded consent, and the right to withdraw.",
    notThis: "Not an unconsented public scraping dataset. Withdrawal is permanently honoured.",
    status: "Building",
    since: "2026-09-20",
    worksWith: ["the-grid", "ibibio-language-layer", "adjudication"],
    evidenceUrl: "/docs/principles/hold-knowledge-with-consent",
    public: true,
    approvedBy: "Founder"
  },
  {
    id: "platform-api",
    name: "Platform API & Sovereign Pass",
    category: "Platform",
    realmId: "sovereign-pass",
    oneLine: "The governed boundary interface enforcing NOODL data sovereignty and permissioned access to the Grid.",
    notThis: "Not open to anonymous predatory scrapers or extractive mining.",
    status: "Pilot",
    since: "2026-09-20",
    worksWith: ["the-grid", "moscript", "afrotrack"],
    evidenceUrl: "/docs",
    public: true,
    approvedBy: "Founder"
  },
  {
    id: "signal-observatory",
    name: "Geospatial Signal Observatory",
    category: "Platform",
    realmId: "the-oracle",
    oneLine: "Reads environmental sensors and satellite feeds designed for use across Africa with source-linked verification.",
    notThis: "Not an unverified forecasting model. Every reading is pinned to recorded sensor telemetry.",
    status: "Pilot",
    since: "2026-09-20",
    worksWith: ["the-grid", "afrotrack", "radx-surveillance"],
    evidenceUrl: "/docs",
    public: true,
    approvedBy: "Founder"
  },
  {
    id: "afrotrack",
    name: "AfroTrack Supply Chain",
    category: "Applications",
    realmId: "builder",
    oneLine: "Medical shipment tracking via RFID, QR code, and supply corridor telemetry designed for use across Africa.",
    notThis: "Not an abstract simulator. Real boxes, trucks, and medical centers tracked with human oversight.",
    status: "Pilot",
    since: "2024-03-01",
    worksWith: ["the-grid", "flameborn", "platform-api"],
    evidenceUrl: "/technologies",
    public: true,
    approvedBy: "Founder"
  },
  {
    id: "flameborn",
    name: "Flameborn Health Guardians",
    category: "Initiatives",
    realmId: "africa-renaissance",
    oneLine: "Planned community health education ecosystem with FLB stewardship concepts and HealthID credentials.",
    notThis: "Not speculative assets. A planned public health survival education protocol.",
    status: "Planned",
    since: "2026-09-20",
    worksWith: ["the-grid", "afrotrack"],
    evidenceUrl: "/about",
    public: true,
    approvedBy: "Founder"
  },
  {
    id: "sankofa-restoration",
    name: "SANKOFA Protocol Engine",
    category: "Initiatives",
    realmId: "restoration",
    oneLine: "Traces outbreaks back to the infrastructure failures behind them, so recovery addresses causes, not only symptoms.",
    notThis: "Not passive charity. A root-cause infrastructure and recovery accounting ledger.",
    status: "Building",
    since: "2026-09-20",
    worksWith: ["the-grid", "testimony-pilot", "flameborn"],
    evidenceUrl: "/docs",
    public: true,
    approvedBy: "Founder"
  }
];

export const SYSTEM_DISPLAY_NAMES: Record<string, string> = {
  "the-grid": "The Grid",
  "truthengine-3": "Truth Engine 3.0",
  "reasoning-core": "Reasoning Core",
  "mostar-native": "MoStar Native",
  "moscript": "MoScript",
  "ibibio-language-layer": "Ibibio Language Layer",
  "testimony-pilot": "Testimony Pilot",
  "platform-api": "Platform API & Sovereign Pass",
  "signal-observatory": "Geospatial Signal Observatory",
  "afrotrack": "AfroTrack Supply Chain",
  "flameborn": "Flameborn Health Guardians",
  "sankofa-restoration": "SANKOFA Protocol Engine",
  "adjudication": "Adjudication",
  "radx-surveillance": "RAD-X Surveillance",
  "deepcal-logistics": "DeepCAL Logistics",
  "the-source": "The Source",
  "sovereign-pass": "Sovereign Pass",
  "the-core": "The Core Citadel",
  "africa-renaissance": "Africa Renaissance Realm",
  "the-oracle": "The Oracle Realm",
  "memory-archives": "The Memory Archives",
  "restoration": "The Restoration Realm",
  "collaboration": "The Collaboration Realm",
  "builder": "The Builder Realm",
  "real-world": "The Real World",
};

export function getUniverseSystemLabel(id: string): string {
  if (SYSTEM_DISPLAY_NAMES[id]) return SYSTEM_DISPLAY_NAMES[id];
  const systemMatch = UNIVERSE_SYSTEMS.find((s) => s.id === id);
  if (systemMatch) return systemMatch.name;
  const realmMatch = UNIVERSE_REALMS.find((r) => r.id === id);
  if (realmMatch) return realmMatch.name;
  return id
    .split('-')
    .map((part) => (part ? part.charAt(0).toUpperCase() + part.slice(1) : part))
    .join(' ');
}

