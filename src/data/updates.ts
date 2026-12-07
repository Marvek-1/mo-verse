export interface SystemUpdate {
  id: string;
  date: string;
  kind: 'Principle release' | 'System notice' | 'Correction' | 'Upgrade' | 'Governance';
  component: string;
  summary: string;
  evidenceUrl?: string;
  public: boolean;
  approvedBy?: string | null;
}

export const SYSTEM_UPDATES: SystemUpdate[] = [
  {
    id: "update-2026-09-20-p01",
    date: "2026-09-20",
    kind: "Principle release",
    component: "Principle 01",
    summary: "Published Principle paper 01: 'We answer from what we hold' (version 0.1 draft) defining store bounds, absence reporting, and non-guarantees.",
    evidenceUrl: "/docs/principles/answer-from-what-we-hold",
    public: true,
    approvedBy: "Founder"
  },
  {
    id: "update-2026-09-20-base-models",
    date: "2026-09-20",
    kind: "System notice",
    component: "Reasoning Substrate",
    summary: "Published capability architecture integrating neural and symbolic reasoning, knowledge-graph memory, and multi-model synthesis, reiterating that underlying models remain replaceable while the Grid holds continuity.",
    evidenceUrl: "/guardians",
    public: true,
    approvedBy: "Founder"
  },
  {
    id: "update-2026-09-20-universe-init",
    date: "2026-09-20",
    kind: "Governance",
    component: "MoStar Universe",
    summary: "Formalized boundaries ('What this is not') across all Universe systems to prevent unverified medical and algorithmic overreach.",
    evidenceUrl: "/universe",
    public: true,
    approvedBy: "Founder"
  }
];
