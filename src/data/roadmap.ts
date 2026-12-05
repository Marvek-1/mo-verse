export interface RoadmapItem {
  id: string;
  horizon: 'Next' | 'Then' | 'Later' | 'Not planned';
  title: string;
  enables: string;
  dependsOn: string;
  status: 'Planned' | 'In progress' | 'Delivered';
  public: boolean;
  approvedBy?: string | null;
}

export const ROADMAP_ITEMS: RoadmapItem[] = [
  {
    id: "verified-script-registry",
    horizon: "Next",
    title: "A registry of verified scripts",
    enables: "Anyone can see which governed actions exist and how each was checked.",
    dependsOn: "A settled format for describing actions.",
    status: "Planned",
    public: true,
    approvedBy: "Founder"
  },
  {
    id: "decision-support",
    horizon: "Next",
    title: "Decision support with uncertainty shown",
    enables: "Options are ranked with their scores, uncertainty and sources visible.",
    dependsOn: "Agreed measures, written down before results are compared.",
    status: "Planned",
    public: true,
    approvedBy: "Founder"
  },
  {
    id: "offline-first",
    horizon: "Then",
    title: "Offline-first use",
    enables: "Useful in places with poor connectivity, syncing when a connection returns.",
    dependsOn: "A tested way to reconcile records after a gap.",
    status: "Planned",
    public: true,
    approvedBy: "Founder"
  },
  {
    id: "testimony-pilot-run",
    horizon: "Then",
    title: "A testimony pilot with knowledge holders",
    enables: "Knowledge held with a named source, consent and the right to withdraw.",
    dependsOn: "Agreement with the knowledge holders on terms.",
    status: "Planned",
    public: true,
    approvedBy: "Founder"
  },
  {
    id: "independent-review",
    horizon: "Later",
    title: "Independent review of disputes over knowledge",
    enables: "Disputed records are heard by someone other than the builders.",
    dependsOn: "People willing to serve, and published rules for how they act.",
    status: "Planned",
    public: true,
    approvedBy: "Founder"
  },
  {
    id: "wont-decide-for-people",
    horizon: "Not planned",
    title: "Systems that decide for people",
    enables: "",
    dependsOn: "",
    status: "Planned",
    public: true,
    approvedBy: "Founder"
  },
  {
    id: "wont-unsourced-answers",
    horizon: "Not planned",
    title: "Answers without sources",
    enables: "",
    dependsOn: "",
    status: "Planned",
    public: true,
    approvedBy: "Founder"
  },
  {
    id: "wont-silent-edits",
    horizon: "Not planned",
    title: "Silent edits to the record",
    enables: "",
    dependsOn: "",
    status: "Planned",
    public: true,
    approvedBy: "Founder"
  }
];
