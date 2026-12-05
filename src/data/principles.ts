// src/data/principles.ts
//
// Governed operational principle papers for MoStar Intelligent Systems Ltd (RC 9753604).
// Enforces validation rules at module evaluation time.

export interface ReferenceItem {
  number: number;
  citationKey: string;
  text: string;
}

export interface PrinciplePaper {
  id: string;
  slug: string;
  title: string;
  claim: string;
  type: string;
  version: string;
  status: 'Built' | 'Building';
  review: string;
  last_verified?: string;
  publisher: string;
  approved_by?: string;
  abstract: string;
  definedTerms: { term: string; definition: string }[];
  guarantees: { guarantee: string; nonGuarantee: string }[];
  howToCheck: string[];
  limitations: string[];
  versionHistory: { version: string; date: string; note: string }[];
  references: ReferenceItem[];
  markdownBody: string;
}

export const PRINCIPLES: PrinciplePaper[] = [
  {
    id: "principle-01",
    slug: "answer-from-what-we-hold",
    title: "We answer from what we hold",
    claim: "The system is designed so that every factual statement in an answer links to at least one stored source. When a check finds no relevant record, it reports absence and does not generate an answer. This is a claim about behaviour. It is not a claim about truth, completeness or currency.",
    type: "Principle paper",
    version: "0.1",
    status: "Building",
    review: "Self-published. Not peer reviewed.",
    last_verified: undefined,
    publisher: "MoStar Intelligent Systems Ltd",
    approved_by: undefined,
    abstract:
      "MoStar answers questions only from records in its own store. Each answer names the records it used. When the store holds nothing relevant, the system says so and shows the check it ran. This paper defines the terms, states exactly what the principle guarantees and what it does not, and explains how to check it.",
    definedTerms: [
      {
        term: "Store",
        definition:
          "The set of records the system can read at the time of a query."
      },
      {
        term: "Answer",
        definition:
          "A response composed from retrieved records."
      },
      {
        term: "Source",
        definition:
          "A stored record, identified by an id, that contributes to an answer. The idea echoes the entity and derivation concepts in PROV-DM [3]. MoStar does not claim conformance to that model."
      },
      {
        term: "Check",
        definition:
          "A bounded, read-only query that tests whether a record exists."
      },
      {
        term: "Absence",
        definition:
          "The result of a check that returns no matching record."
      }
    ],
    guarantees: [
      {
        guarantee: "Answers cite stored records",
        nonGuarantee: "That the stored records are correct"
      },
      {
        guarantee: "Absence is reported, with the query used",
        nonGuarantee: "That absence from the store means absence in the world"
      },
      {
        guarantee: "Checks are read-only",
        nonGuarantee: "That entity matching never fails"
      }
    ],
    howToCheck: [
      "Appendix A gives a sanitised example: a question, the check and the result. It is illustrative and is not live output.",
      "The example shows that the system reports absence and states the query. It does not show how complete the store is, or how the system behaves at scale."
    ],
    limitations: [
      "The store is incomplete and uneven. Some topics are well covered and others are not.",
      "Entity resolution can miss records that use different spellings, languages or identifiers, which produces false absence.",
      "Records can be wrong. Corrections are kept beside the original and never replace it (see Principle paper 02).",
      "Retrieval quality may differ across languages. Coverage of African languages is still being built."
    ],
    versionHistory: [
      {
        version: "0.1",
        date: "2026-09-20",
        note: "Draft."
      }
    ],
    references: [
      {
        number: 1,
        citationKey: "Reiter1978",
        text: "Reiter, R. (1978). On closed world data bases. In H. Gallaire & J. Minker (Eds.), Logic and Data Bases (pp. 55–76). Plenum Press."
      },
      {
        number: 2,
        citationKey: "Clark1978",
        text: "Clark, K. L. (1978). Negation as failure. In H. Gallaire & J. Minker (Eds.), Logic and Data Bases (pp. 293–322). Plenum Press."
      },
      {
        number: 3,
        citationKey: "Moreau2013",
        text: "Moreau, L., & Missier, P. (Eds.). (2013). PROV-DM: The PROV Data Model. W3C Recommendation, 30 April 2013."
      }
    ],
    markdownBody: `# We answer from what we hold

**Principle paper 01 · Version 0.1 (draft) · Self-published, not peer reviewed**

*Disclosure: this paper is published by the company that builds the system it describes.*

> **Read this as a specification, not as evidence.** This paper describes intended behaviour and is still being verified against the running system.

## Abstract

MoStar answers questions only from records in its own store. Each answer names the records it used. When the store holds nothing relevant, the system says so and shows the check it ran. This paper defines the terms, states exactly what the principle guarantees and what it does not, and explains how to check it.

## 1. Scope and definitions

- **Store.** The set of records the system can read at the time of a query.
- **Answer.** A response composed from retrieved records.
- **Source.** A stored record, identified by an id, that contributes to an answer. The idea echoes the entity and derivation concepts in PROV-DM [3]. MoStar does not claim conformance to that model.
- **Check.** A bounded, read-only query that tests whether a record exists.
- **Absence.** The result of a check that returns no matching record.

## 2. The claim

The system is designed so that every factual statement in an answer links to at least one stored source. When a check finds no relevant record, it reports absence and does not generate an answer.

This is a claim about behaviour. It is not a claim about truth, completeness or currency.

## 3. Design

1. The question is resolved to entities the store knows.
2. A bounded, read-only query retrieves candidate records.
3. The answer is composed from those records, each carrying its source id.
4. If the query returns nothing, the system reports absence and includes the query it used.

Implementation details are not published in this paper.

## 4. Guarantees and non-guarantees

| Intended at query time | Not guaranteed |
|---|---|
| Answers cite stored records | That the stored records are correct |
| Absence is reported, with the query used | That absence from the store means absence in the world |
| Checks are read-only | That entity matching never fails |

*Table 1. Scope of the principle.*

**On the meaning of absence.** In a closed-world reading of a database, a fact that cannot be found is treated as false [1]. Negation as failure formalises that move [2]. MoStar does not adopt it. A check shows only that no matching record exists in the store at the time of the query. It does not show that the fact is false.

## 5. How to check

Appendix A gives a sanitised example: a question, the check and the result. It is illustrative and is not live output.

The example shows that the system reports absence and states the query. It does not show how complete the store is, or how the system behaves at scale.

## 6. Limitations

- The store is incomplete and uneven. Some topics are well covered and others are not.
- Entity resolution can miss records that use different spellings, languages or identifiers, which produces false absence.
- Records can be wrong. Corrections are kept beside the original and never replace it (see Principle paper 02).
- Retrieval quality may differ across languages. Coverage of African languages is still being built.

## 7. Status and version history

| Version | Date | Change |
|---|---|---|
| 0.1 | 2026-09-20 | Draft. |

*Table 2. Version history. Entries are added, never edited. A correction is a new entry.*

## 8. References

1. Reiter, R. (1978). On closed world data bases. In H. Gallaire & J. Minker (Eds.), *Logic and Data Bases* (pp. 55–76). Plenum Press.
2. Clark, K. L. (1978). Negation as failure. In H. Gallaire & J. Minker (Eds.), *Logic and Data Bases* (pp. 293–322). Plenum Press.
3. Moreau, L., & Missier, P. (Eds.). (2013). *PROV-DM: The PROV Data Model*. W3C Recommendation, 30 April 2013.

*Check every citation against the source before publishing. Cite a work only if the paper uses it.*

## 9. Cite this page

MoStar Intelligent Systems Ltd. (2026). *We answer from what we hold* (Principle paper 01, version 0.1). [permanent URL]. Accessed [date].

Found an error? See [corrections and updates](/updates). Corrections are added to the record and never replace the original.

## Appendix A. Sanitised example

\`\`\`
ask     Are there active disputes recorded for <entity>?
check   Entity-bound query, read-only.
found   0 active. 1 retracted, kept on the record.
answer  None active. The query is shown with the answer.
\`\`\`

*Illustrative. Not live output.*
`
  },
  {
    id: "P-02",
    slug: "keep-the-record-straight",
    title: "We keep the record straight.",
    claim: "Mistakes are corrected in the open. The error and its correction both stay on the record.",
    type: "Principle paper",
    version: "v0.1",
    status: "Built",
    review: "Not peer reviewed",
    last_verified: "2025-08-31",
    publisher: "MoStar Intelligent Systems Ltd (RC 9753604)",
    approved_by: "MoStar Technical Steering",
    abstract:
      "Corrections within MoStar Intelligent Systems are recorded without erasing prior erroneous assertions. An append-only ledger preserves both the original entry and the superseding correction, maintaining chronological continuity.",
    definedTerms: [
      {
        term: "Append-Only File",
        definition:
          "A sequential log storage structure where new entries may only be appended to the terminus of the log, preserving historical entries against in-place overwrites [1]."
      },
      {
        term: "Superseding Correction",
        definition:
          "A record entry explicitly referencing a prior record identifier that establishes an amendment or erratum while retaining the original entry intact."
      },
      {
        term: "Dual Retention",
        definition:
          "Preservation of both the erroneous assertion and the corrective assertion within the accessible query interface."
      }
    ],
    guarantees: [
      {
        guarantee: "Historical assertions remain immutable; corrections are committed as distinct subsequent entries.",
        nonGuarantee:
          "Hash-chaining and cryptographic Merkle root proofs are currently pending implementation; the current ledger operates as an append-only file."
      },
      {
        guarantee: "Public audit queries return both the erratum and the corrective entry.",
        nonGuarantee:
          "Does not prevent errors from being initially recorded if validly submitted by authorized sources."
      },
      {
        guarantee: "Every correction maintains an explicit pointer to the identifier of the superseded record.",
        nonGuarantee:
          "Does not implement decentralized Byzantine consensus; authority resides under MoStar operational logs."
      }
    ],
    howToCheck: [
      "Review an updated or disputed assertion in the governance ledger.",
      "Verify that previous historical statements are never deleted or rewritten from storage files.",
      "Verify the pointer link connecting the prior erroneous record with its superseding correction entry."
    ],
    limitations: [
      "Storage overhead grows monotonically with every amended record.",
      "Cryptographic hash chaining remains pending implementation.",
      "Audit trail parsing requires clients to respect chronological revision pointers."
    ],
    versionHistory: [
      {
        version: "v0.1",
        date: "2025-08-31",
        note: "Initial specification of append-only correction logs."
      }
    ],
    references: [
      {
        number: 1,
        citationKey: "Lamport1978",
        text: "Lamport, L. (1978). Time, clocks, and the ordering of events in a distributed system. Communications of the ACM, 21(7), 558–565."
      }
    ],
    markdownBody: `## 1. Abstract

Corrections within MoStar Intelligent Systems are recorded without erasing prior erroneous assertions. An append-only ledger preserves both the original entry and the superseding correction, maintaining chronological continuity.

## 2. Defined Terms

- **Append-Only File**: A sequential log storage structure where new entries may only be appended to the terminus of the log, preserving historical entries against in-place overwrites [1].
- **Superseding Correction**: A record entry explicitly referencing a prior record identifier that establishes an amendment or erratum while retaining the original entry intact.
- **Dual Retention**: Preservation of both the erroneous assertion and the corrective assertion within the accessible query interface.

## 3. The Claim

> Mistakes are corrected in the open. The error and its correction both stay on the record.

When an error in stored knowledge or telemetry is identified, the entry is not modified or deleted. Instead, a corrective record is appended with an explicit pointer to the superseded identifier. Both records remain queryable.

| Guarantees | Non-Guarantees |
| :--- | :--- |
| Historical assertions remain immutable; corrections are committed as distinct subsequent entries. | Hash-chaining and cryptographic Merkle root proofs are currently pending implementation; the current ledger operates as an append-only file. |
| Public audit queries return both the erratum and the corrective entry. | Does not prevent errors from being initially recorded if validly submitted by authorized sources. |
| Every correction maintains an explicit pointer to the identifier of the superseded record. | Does not implement decentralized Byzantine consensus; authority resides under MoStar operational logs. |

*Table 1: Guarantees and Non-Guarantees for Principle 02.*

## 4. How to Check

1. Query an entity or telemetry item that has undergone formal revision.
2. Confirm that the response exposes both the timestamped prior statement and the superseding statement.
3. Confirm that the storage file index maintains strict monotonic sequential order without deletion gaps.

## 5. Limitations

- The ledger is currently structured as an append-only sequential file; automated cryptographic hash-chaining verification across nodes is pending deployment.
- Consumers of raw queries must process superseding pointers to resolve current effective state.

## 6. Version History

| Version | Date | Summary of Changes |
| :--- | :--- | :--- |
| v0.1 | 2025-08-31 | Initial specification of dual-retention append-only audit protocol. |

## 7. References

1. Lamport, L. (1978). Time, clocks, and the ordering of events in a distributed system. *Communications of the ACM*, 21(7), 558–565.

## 8. Disclosure & Review Status

This document is published by MoStar Intelligent Systems Ltd (RC 9753604). It describes the current append-only file implementation. This document has not been submitted to independent peer review.`
  },
  {
    id: "P-03",
    slug: "keep-people-in-charge",
    title: "We keep people in charge.",
    claim: "The system proposes. Consequential actions wait for a person.",
    type: "Principle paper",
    version: "v0.1",
    status: "Building",
    review: "Not peer reviewed",
    last_verified: "2025-08-31",
    publisher: "MoStar Intelligent Systems Ltd (RC 9753604)",
    approved_by: "MoStar Technical Steering",
    abstract:
      "Automated models within MoStar propose operational recommendations, while consequential state transitions remain halted until authenticated human authorization is granted through an execution seal.",
    definedTerms: [
      {
        term: "System Proposal",
        definition:
          "A non-executing recommendation generated by analytical or predictive models with transparent rationale."
      },
      {
        term: "Consequential Action",
        definition:
          "An operational change, resource allocation, or state modification that impacts real-world logistics, participants, or clinical routing."
      },
      {
        term: "Execution Seal",
        definition:
          "A mechanical control requiring explicit human approval before a staged proposal can transition to execution [1]."
      }
    ],
    guarantees: [
      {
        guarantee: "The system halts before consequential execution, remaining in a staged proposal state.",
        nonGuarantee:
          "The adjudication store and API decision routes are currently in active development and do not yet verify operator identity and cryptographic role attributes at all endpoints."
      },
      {
        guarantee: "Risk bounds and decision rationale are published to the operator before the seal is unlocked.",
        nonGuarantee:
          "The system does not guarantee that a human decision-maker will always make optimal choices."
      },
      {
        guarantee: "Autonomous execution of gated actions is structurally prevented at the seal layer.",
        nonGuarantee:
          "Non-consequential informational lookups are not gated behind human approval."
      }
    ],
    howToCheck: [
      "Initiate a high-impact action or policy transition proposal in the system.",
      "Confirm that the system enters a staged proposal state, publishing rationale and risk bounds.",
      "Verify that execution remains blocked until human authorization with signed identity is received."
    ],
    limitations: [
      "Requires available, qualified human operators to review staged proposals.",
      "Identity verification of approvers across all downstream API routes is currently under construction.",
      "Staged proposals may experience queue latency during off-peak operator hours."
    ],
    versionHistory: [
      {
        version: "v0.1",
        date: "2025-08-31",
        note: "Initial publication documenting the human-in-the-loop execution seal architecture."
      }
    ],
    references: [
      {
        number: 1,
        citationKey: "Mitchell2019",
        text: "Mitchell, M., Wu, S., Zaldivar, A., Barnes, P., Vasserman, L., Hutchinson, B., ... & Gebru, T. (2019). Model cards for model reporting. Proceedings of the Conference on Fairness, Accountability, and Transparency, 220–229."
      }
    ],
    markdownBody: `## 1. Abstract

Automated models within MoStar propose operational recommendations, while consequential state transitions remain halted until authenticated human authorization is granted through an execution seal.

## 2. Defined Terms

- **System Proposal**: A non-executing recommendation generated by analytical or predictive models with transparent rationale.
- **Consequential Action**: An operational change, resource allocation, or state modification that impacts real-world logistics, participants, or clinical routing.
- **Execution Seal**: A mechanical control requiring explicit human approval before a staged proposal can transition to execution [1].

## 3. The Claim

> The system proposes. Consequential actions wait for a person.

No autonomous model in the MoStar architecture possesses the authority to dispatch physical shipments, alter clinical guidance, or execute irreversible database state changes without an affirmative human operator decision.

| Guarantees | Non-Guarantees |
| :--- | :--- |
| The system halts before consequential execution, remaining in a staged proposal state. | The adjudication store and API decision routes are currently in active development and do not yet verify operator identity and cryptographic role attributes at all endpoints. |
| Risk bounds and decision rationale are published to the operator before the seal is unlocked. | The system does not guarantee that a human decision-maker will always make optimal choices. |
| Autonomous execution of gated actions is structurally prevented at the seal layer. | Non-consequential informational lookups are not gated behind human approval. |

*Table 1: Guarantees and Non-Guarantees for Principle 03.*

## 4. How to Check

1. Submit a dispatch or state-altering command into the pipeline.
2. Confirm that the system creates a proposal record and stops at the Execution Seal boundary.
3. Observe that without affirmative operator submission, no downstream webhook or transactional write occurs.

## 5. Limitations

- While the execution seal physically awaits human interaction, the complete adjudication store and API decision routes that formally verify who is approving are currently undergoing active build.
- Workflow throughput depends upon human availability and response speed.

## 6. Version History

| Version | Date | Summary of Changes |
| :--- | :--- | :--- |
| v0.1 | 2025-08-31 | Publication of execution seal specifications and building status disclosure. |

## 7. References

1. Mitchell, M., Wu, S., Zaldivar, A., Barnes, P., Vasserman, L., Hutchinson, B., ... & Gebru, T. (2019). Model cards for model reporting. *Proceedings of the Conference on Fairness, Accountability, and Transparency*, 220–229.

## 8. Disclosure & Review Status

This document is published by MoStar Intelligent Systems Ltd (RC 9753604). It accurately discloses the building status of end-to-end approver verification. This document has not been submitted to independent peer review.`
  },
  {
    id: "P-04",
    slug: "hold-knowledge-with-consent",
    title: "We hold knowledge with consent.",
    claim: "Our language and testimony work is designed around named sources, consent and the right to withdraw. Pilot design.",
    type: "Principle paper",
    version: "v0.1",
    status: "Building",
    review: "Not peer reviewed",
    last_verified: "2025-08-31",
    publisher: "MoStar Intelligent Systems Ltd (RC 9753604)",
    approved_by: "MoStar Technical Steering",
    abstract:
      "Language, traditional knowledge, and contextual testimony are managed under explicit provenance attribution, revocable contributor consent, and the right to withdraw knowledge artifacts from the retrieval substrate.",
    definedTerms: [
      {
        term: "Named Attribution",
        definition:
          "Associating knowledge fragments with explicit source entities rather than anonymous mass corpus extraction [1]."
      },
      {
        term: "Revocable Consent",
        definition:
          "Explicit contributor authorization that can be rescinded at any point in the data lifecycle."
      },
      {
        term: "Quarantine on Withdrawal",
        definition:
          "Immediate isolation of affected knowledge records from indexing and downstream retrieval pipelines upon receipt of a withdrawal request [2]."
      }
    ],
    guarantees: [
      {
        guarantee: "Contributor consent records are stored alongside registered knowledge items.",
        nonGuarantee:
          "This architecture is currently in pilot design and undergoing field testing."
      },
      {
        guarantee: "Withdrawal requests initiate immediate quarantine from query retrieval indices.",
        nonGuarantee:
          "Automated model weight unlearning for historical fine-tuning checkpoints is an active area of development and not guaranteed."
      },
      {
        guarantee: "Contributors are cited by their chosen attribution identity.",
        nonGuarantee:
          "The system does not claim jurisdiction over third-party corpora outside MoStar repositories."
      }
    ],
    howToCheck: [
      "Examine the pilot schema for contributor attribution, consent certificates, and provenance records.",
      "Test revocation flow: simulate contributor withdrawal request and confirm that associated retrieval records are quarantined.",
      "Verify pilot roadmap benchmarks against community data sovereignty frameworks."
    ],
    limitations: [
      "Currently operating in pilot design phase.",
      "Does not yet support instantaneous automated neural parameter unlearning for offline model checkpoints.",
      "Community data governance processes require structured manual oversight."
    ],
    versionHistory: [
      {
        version: "v0.1",
        date: "2025-08-31",
        note: "Initial pilot design specification for consent-grounded knowledge management."
      }
    ],
    references: [
      {
        number: 1,
        citationKey: "Carroll2020",
        text: "Carroll, S. R., Garba, I., Figueroa-Alfaro, R., Martinez, A., Hudson, M., & Lovett, R. (2020). The CARE Principles for Indigenous Data Governance. Data Science Journal, 19(1), 43."
      },
      {
        number: 2,
        citationKey: "Wilkinson2016",
        text: "Wilkinson, M. D., Dumontier, M., Aalbersberg, I. J., Appleton, G., Axton, M., Baak, A., ... & Mons, B. (2016). The FAIR Guiding Principles for scientific data management and stewardship. Scientific Data, 3, 160018."
      }
    ],
    markdownBody: `## 1. Abstract

Language, traditional knowledge, and contextual testimony are managed under explicit provenance attribution, revocable contributor consent, and the right to withdraw knowledge artifacts from the retrieval substrate.

## 2. Defined Terms

- **Named Attribution**: Associating knowledge fragments with explicit source entities rather than anonymous mass corpus extraction [1].
- **Revocable Consent**: Explicit contributor authorization that can be rescinded at any point in the data lifecycle.
- **Quarantine on Withdrawal**: Immediate isolation of affected knowledge records from indexing and downstream retrieval pipelines upon receipt of a withdrawal request [2].

## 3. The Claim

> Our language and testimony work is designed around named sources, consent and the right to withdraw. Pilot design.

MoStar rejects unconsented data scraping. All language assets, oral histories, and contextual testimonies must be registered under verified contributor agreements that protect contributor ownership and grant revocable access licenses.

| Guarantees | Non-Guarantees |
| :--- | :--- |
| Contributor consent records are stored alongside registered knowledge items. | This architecture is currently in pilot design and undergoing field testing. |
| Withdrawal requests initiate immediate quarantine from query retrieval indices. | Automated model weight unlearning for historical fine-tuning checkpoints is an active area of development and not guaranteed. |
| Contributors are cited by their chosen attribution identity. | The system does not claim jurisdiction over third-party corpora outside MoStar repositories. |

*Table 1: Guarantees and Non-Guarantees for Principle 04 (Pilot Design).*

## 4. How to Check

1. Inspect the pilot consent registry schema: ensure each record carries contributor identification, license terms, and revocation handlers.
2. Trigger a simulated withdrawal action: confirm that the lookup index immediately ceases returning the specified testimony node.
3. Confirm that the node's audit history documents the date and nature of the quarantine.

## 5. Limitations

- This system is in active pilot design; federated community consent workflows are being tested in selected research deployments.
- Removing an item from live retrieval indexes does not retroactively rewrite frozen offline base-model parameter weights.

## 6. Version History

| Version | Date | Summary of Changes |
| :--- | :--- | :--- |
| v0.1 | 2025-08-31 | Initial publication of pilot design specifications for consent and withdrawal. |

## 7. References

1. Carroll, S. R., Garba, I., Figueroa-Alfaro, R., Martinez, A., Hudson, M., & Lovett, R. (2020). The CARE Principles for Indigenous Data Governance. *Data Science Journal*, 19(1), 43.
2. Wilkinson, M. D., Dumontier, M., Aalbersberg, I. J., Appleton, G., Axton, M., Baak, A., ... & Mons, B. (2016). The FAIR Guiding Principles for scientific data management and stewardship. *Scientific Data*, 3, 160018.

## 8. Disclosure & Review Status

This document is published by MoStar Intelligent Systems Ltd (RC 9753604). It describes pilot design specifications. This document has not been submitted to independent peer review.`
  },
  {
    id: "P-05",
    slug: "say-what-we-do-not-know",
    title: "We say what we do not know.",
    claim: "When an inquiry finds no verifiable record, the system reports explicit absence. It does not hallucinate, guess, or extrapolate beyond its stored evidence.",
    type: "Principle paper",
    version: "0.1",
    status: "Building",
    review: "Self-published. Not peer reviewed.",
    last_verified: undefined,
    publisher: "MoStar Intelligent Systems Ltd",
    approved_by: undefined,
    abstract:
      "MoStar enforces strict epistemic humility. Absence of evidence is stated clearly with the exact query executed, preventing speculative or fabricated assertions.",
    definedTerms: [
      {
        term: "Epistemic Humility",
        definition: "The architectural constraint preventing unsupported speculative synthesis."
      },
      {
        term: "Explicit Absence",
        definition: "A deterministic response identifying that no relevant record exists in the store."
      }
    ],
    guarantees: [
      {
        guarantee: "System acknowledges lack of evidence",
        nonGuarantee: "That absence in store equals non-existence in reality"
      }
    ],
    howToCheck: [
      "Submit an inquiry on an unindexed domain; observe the explicit absence report."
    ],
    limitations: [
      "Retrieval queries depend on index terminology and coverage completeness."
    ],
    versionHistory: [
      { version: "v0.1", date: "2026-09-20", note: "Initial draft specification for epistemic humility." }
    ],
    references: [],
    markdownBody: `# Principle Paper 05: We say what we do not know.

## 1. Abstract
MoStar enforces strict epistemic humility. When an inquiry finds no verifiable record in the store, the system reports explicit absence rather than synthesizing speculative text.

## 2. The Core Claim
When an inquiry finds no verifiable record, the system reports explicit absence. It does not hallucinate, guess, or extrapolate beyond its stored evidence.

## 3. Operational Guarantees
- Systems declare absence with the search parameters used.
- Silence or speculative extrapolation is treated as a governance violation.

## 4. Disclosure & Review Status
Published by MoStar Intelligent Systems Ltd (RC 9753604). Pilot specification.`
  },
  {
    id: "P-06",
    slug: "build-for-reciprocity",
    title: "We build for reciprocity.",
    claim: "Knowledge and intelligence systems operate on the principle of Ubuntu: collective custodianship, non-extractive cooperation, and shared flourishing.",
    type: "Principle paper",
    version: "0.1",
    status: "Building",
    review: "Self-published. Not peer reviewed.",
    last_verified: undefined,
    publisher: "MoStar Intelligent Systems Ltd",
    approved_by: undefined,
    abstract:
      "MoStar intelligence operates under communal custodianship. Models exist to serve communities, protect regional autonomy, and prevent extractive exploitation.",
    definedTerms: [
      {
        term: "Ubuntu",
        definition: "I am because we are; interconnected human flourishing through collective technology."
      },
      {
        term: "Non-Extractive",
        definition: "Data and knowledge systems that enrich originators rather than monopolizing value."
      }
    ],
    guarantees: [
      {
        guarantee: "Governance prioritizes community benefit and transparent agency",
        nonGuarantee: "Universal resolution of regional conflicts"
      }
    ],
    howToCheck: [
      "Review governance logs and open community contribution channels."
    ],
    limitations: [
      "Reciprocity frameworks require ongoing community dialogue and participation."
    ],
    versionHistory: [
      { version: "v0.1", date: "2026-09-20", note: "Initial draft specification for Ubuntu reciprocity." }
    ],
    references: [],
    markdownBody: `# Principle Paper 06: We build for reciprocity.

## 1. Abstract
MoStar intelligence operates under communal custodianship. Technology is built to uplift communities rather than monopolize knowledge.

## 2. The Core Claim
Knowledge and intelligence systems operate on the principle of Ubuntu: collective custodianship, non-extractive cooperation, and shared flourishing.

## 3. Operational Guarantees
- Transparent value flows and attribution to indigenous knowledge sources.
- Decentralized accessibility across regional partner institutions.

## 4. Disclosure & Review Status
Published by MoStar Intelligent Systems Ltd (RC 9753604). Pilot specification.`
  }
];

// Build validation logic enforcing user's exact criteria:
// - Built needs approved_by and last_verified
// - No "[CONFIRM]" marker may remain
// - Every reference must be cited in the text and every citation must resolve
export function validatePrinciples(papers: PrinciplePaper[]): void {
  for (const paper of papers) {
    // 1. Built status verification: Built needs approved_by, last_verified, and no [CONFIRM] markers
    if (paper.status === 'Built') {
      if (!paper.approved_by || paper.approved_by.trim().length === 0) {
        throw new Error(`Principle ${paper.id} is marked 'Built' but lacks required 'approved_by'.`);
      }
      if (!paper.last_verified || paper.last_verified.trim().length === 0) {
        throw new Error(`Principle ${paper.id} is marked 'Built' but lacks required 'last_verified'.`);
      }
      const fullText = JSON.stringify(paper);
      if (fullText.includes('[CONFIRM]')) {
        throw new Error(`Principle ${paper.id} is marked 'Built' but contains unresolved [CONFIRM] marker.`);
      }
    }

    // 3. Every reference must be cited in the text
    for (const ref of paper.references) {
      const citationPattern = new RegExp(`\\[${ref.number}\\]`);
      if (!citationPattern.test(paper.markdownBody)) {
        throw new Error(
          `Principle ${paper.id} reference [${ref.number}] (${ref.citationKey}) is not cited in text.`
        );
      }
    }

    // 4. Every citation in the text must resolve to a reference
    const citedMatches = paper.markdownBody.matchAll(/\[(\d+)\]/g);
    const existingRefNumbers = new Set(paper.references.map((r) => r.number));
    for (const match of citedMatches) {
      const citedNum = parseInt(match[1], 10);
      if (!existingRefNumbers.has(citedNum)) {
        throw new Error(
          `Principle ${paper.id} cites [${citedNum}] in text, but reference [${citedNum}] does not exist.`
        );
      }
    }
  }
}

// Run validation immediately on module load to guarantee build and runtime conformance
validatePrinciples(PRINCIPLES);

export function getPrincipleBySlug(slug: string): PrinciplePaper | undefined {
  return PRINCIPLES.find((p) => p.slug === slug);
}
