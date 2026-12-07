export interface BaseModel {
  id: string;
  internalCode?: string;
  name: string;
  maker: string;
  usedFor: string;
  guardianId?: string;
  guardianName?: string;
  license?: string;
  licenseUrl?: string;
  verifiedOn?: string;
  approvedBy?: string;
  public: boolean;
}

export const baseModels: BaseModel[] = [
  {
    id: 'mostar-native',
    name: 'MoStar Native',
    maker: 'MoStar Intelligent Systems Ltd',
    usedFor: 'Our first foundation AI model, trained from scratch on strictly governed African-language and knowledge resources, with Ibibio as a priority language',
    license: 'Governed Sovereign Corpus',
    verifiedOn: 'IN TRAINING',
    approvedBy: 'Founder',
    public: true,
  },
  {
    id: 'neural-symbolic',
    name: 'Neural & Symbolic Reasoning',
    maker: 'MoStar Grid Substrate',
    usedFor: 'Analysis & pattern anomaly reading with uncertainty bounds',
    guardianId: 'tsatse',
    guardianName: 'TsaTse Fly',
    license: 'Governed Substrate',
    verifiedOn: 'PILOT',
    approvedBy: 'Founder',
    public: true,
  },
  {
    id: 'covenant-eval',
    name: 'Covenant Evaluation Layer',
    maker: 'MoStar Grid Substrate',
    usedFor: 'Judgement support, source verification, and constitutional evaluation',
    guardianId: 'woo-tak',
    guardianName: 'Woo-Tak',
    license: 'Governed Substrate',
    verifiedOn: 'PILOT',
    approvedBy: 'Founder',
    public: true,
  },
  {
    id: 'workflow-synthesis',
    name: 'Multi-Model Synthesis',
    maker: 'MoStar Grid Substrate',
    usedFor: 'Execution support & human-approved task sequencing',
    guardianId: 'mo',
    guardianName: 'Mo',
    license: 'Governed Substrate',
    verifiedOn: 'PILOT',
    approvedBy: 'Founder',
    public: true,
  },
  {
    id: 'knowledge-graph-memory',
    name: 'Knowledge-Graph Memory',
    maker: 'MoStar Grid Substrate',
    usedFor: 'Structured entity lineage, provenance linking, and append-only audit records',
    license: 'Governed Substrate',
    verifiedOn: 'PILOT',
    approvedBy: 'Founder',
    public: true,
  },
];
