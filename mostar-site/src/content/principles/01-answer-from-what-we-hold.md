---
slug: answer-from-what-we-hold
number: 1
id: principle-01
title: We answer from what we hold
type: Principle paper
version: "0.1"
versionDate: "2026-09-20"
status: Building
review: Self-published. Not peer reviewed.
lastVerified: null
publisher: MoStar Intelligent Systems Ltd
approvedBy: null
public: false
published: true
description: Principle paper 01 defines what it means for MoStar to answer only from stored records, states what that guarantees and what it does not, and explains how to check it.
standfirst: Every answer names the records it came from. When the store holds nothing relevant, the system says so and shows the check it ran.
claim:
  - The system is designed so that every factual statement in an answer links to at least one stored source. When a check finds no relevant record, it reports absence and does not generate an answer.
  - This is a claim about behaviour. It is not a claim about truth, completeness or currency.
---

## Abstract

MoStar answers questions only from records in its own store. Each answer names the records it used. When the store holds nothing relevant, the system says so and shows the check it ran. This paper defines the terms, states exactly what the principle guarantees and what it does not, and explains how to check it.

<p class="small">Disclosure: this paper is published by the company that builds the system it describes.</p>

## 1. Scope and definitions

<dl class="defs">
<dt id="def-store">Store</dt>
<dd>The set of records the system can read at the time of a query.</dd>
<dt id="def-answer">Answer</dt>
<dd>A response composed from retrieved records.</dd>
<dt id="def-source">Source</dt>
<dd>A stored record, identified by an id, that contributes to an answer. The idea echoes the entity and derivation concepts in PROV-DM<a class="cite" id="cite-3" href="#ref-3">[3]</a>. MoStar does not claim conformance to that model.</dd>
<dt id="def-check">Check</dt>
<dd>A bounded, read-only query that tests whether a record exists.</dd>
<dt id="def-absence">Absence</dt>
<dd>The result of a check that returns no matching record.</dd>
</dl>

## 2. The claim

For a question the system answers, every factual statement in the answer is designed to link to at least one source in the store. If a check finds no relevant record, the system is designed to report absence and not to generate an answer.

This is a claim about the system's behaviour. It is not a claim that answers are true, complete or current.

## 3. Design

1. The question is resolved to entities the store knows.
2. A bounded, read-only query retrieves candidate records.
3. The answer is composed from those records, each carrying its source id.
4. If the query returns nothing, the system reports absence and includes the query it used.

Implementation details are not published in this paper.

## 4. Guarantees and non-guarantees

<section class="table-wrap" aria-labelledby="t1-cap" tabindex="0">
<table>
<caption id="t1-cap">Table 1. Scope of the principle.</caption>
<thead><tr><th scope="col">Intended at query time</th><th scope="col">Not guaranteed</th></tr></thead>
<tbody>
<tr><td>Answers cite stored records</td><td>That the stored records are correct</td></tr>
<tr><td>Absence is reported, with the query used</td><td>That absence from the store means absence in the world</td></tr>
<tr><td>Checks are read-only</td><td>That entity matching never fails</td></tr>
</tbody>
</table>
</section>

**On the meaning of absence.** In a closed-world reading of a database, a fact that cannot be found is treated as false<a class="cite" id="cite-1" href="#ref-1">[1]</a>. Negation as failure formalises that move<a class="cite" id="cite-2" href="#ref-2">[2]</a>. MoStar does not adopt it. A check shows only that no matching record exists in the store at the time of the query. It does not show that the fact is false.

## 5. How to check

Appendix A gives a sanitised example: a question, the check and the result. It is illustrative and is not live output.

The example shows that the system reports absence and states the query. It does not show how complete the store is, or how the system behaves at scale.

## 6. Limitations

- The store is incomplete and uneven. Some topics are well covered and others are not.
- Entity resolution can miss records that use different spellings, languages or identifiers, which produces false absence.
- Records can be wrong. Corrections are kept beside the original and never replace it (see Principle paper 02).
- Retrieval quality may differ across languages. Coverage of African languages is still being built.

## 7. Status and version history

<section class="table-wrap" aria-labelledby="t2-cap" tabindex="0">
<table>
<caption id="t2-cap">Table 2. Version history. Entries are added, never edited. A correction is a new entry.</caption>
<thead><tr><th scope="col">Version</th><th scope="col">Date</th><th scope="col">Change</th></tr></thead>
<tbody><tr><td>0.1</td><td>2026-09-20</td><td>Draft.</td></tr></tbody>
</table>
</section>

## 8. References

<ol class="refs">
<li id="ref-1">Reiter, R. (1978). On closed world data bases. In H. Gallaire &amp; J. Minker (Eds.), <i>Logic and Data Bases</i> (pp. 55–76). Plenum Press.<a class="backref" href="#cite-1" aria-label="Back to citation 1">↩</a></li>
<li id="ref-2">Clark, K. L. (1978). Negation as failure. In H. Gallaire &amp; J. Minker (Eds.), <i>Logic and Data Bases</i> (pp. 293–322). Plenum Press.<a class="backref" href="#cite-2" aria-label="Back to citation 2">↩</a></li>
<li id="ref-3">Moreau, L., &amp; Missier, P. (Eds.). (2013). <i>PROV-DM: The PROV Data Model</i>. W3C Recommendation, 30 April 2013.<a class="backref" href="#cite-3" aria-label="Back to citation 3">↩</a></li>
</ol>

## 9. Cite this page

<p class="cite-block" id="cite-text">MoStar Intelligent Systems Ltd. (2026). <i>We answer from what we hold</i> (Principle paper 01, version 0.1). <span class="cite-url">[permanent URL]</span>. Accessed <span class="cite-date">[date]</span>.</p>

<p class="small">Found an error? See <a href="/updates/">corrections and updates</a>. Corrections are added to the record and never replace the original.</p>

## Appendix A. Sanitised example

<pre class="example" tabindex="0"><b>ask</b>Are there active disputes recorded for &lt;entity&gt;?
<b>check</b>Entity-bound query, read-only.
<b>found</b>0 active. 1 retracted, kept on the record.
<b>answer</b>None active. The query is shown with the answer.</pre>

<p class="small">Illustrative. Not live output.</p>
