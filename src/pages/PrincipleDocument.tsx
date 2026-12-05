// src/pages/PrincipleDocument.tsx
import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { getPrincipleBySlug, PRINCIPLES, PrinciplePaper } from '@/data/principles';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ChatBot from '@/components/ChatBot';
import BackgroundField from '@/components/BackgroundField';
import { ArrowLeft, Copy, Check, Printer, Shield, BookOpen, ExternalLink, Calendar, CheckCircle2 } from 'lucide-react';

export default function PrincipleDocument() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  const paper: PrinciplePaper | undefined = slug ? getPrincipleBySlug(slug) : undefined;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  // Section observer for sticky TOC
  useEffect(() => {
    if (!paper) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-80px 0px -60% 0px' }
    );

    const headingElements = document.querySelectorAll('main h2[id]');
    headingElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [paper]);

  if (!paper) {
    if (!slug) {
      return (
        <div className="min-h-screen bg-[#0b0f19] text-white flex flex-col justify-between">
          <Navbar />
          <BackgroundField opacity={0.12} fadeMask={false} color="#22d3ee" className="h-full w-full pointer-events-none fixed inset-0 z-0" />
          <main className="flex-grow pt-28 sm:pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative z-10 max-w-7xl mx-auto w-full">
            <div className="text-center mb-12">
              <span className="px-4 py-1.5 rounded-full bg-mostar-cyan/10 border border-mostar-cyan/30 text-mostar-cyan font-mono text-xs uppercase tracking-[2px] inline-block mb-3">
                Foundational Constitution
              </span>
              <h1 className="font-display text-4xl sm:text-5xl font-bold text-white mb-4">
                Docs & <span className="bg-blue-magenta-gradient text-gradient">Principle Papers</span>
              </h1>
              <p className="text-white/70 text-base sm:text-lg max-w-2xl mx-auto font-light leading-relaxed">
                Papers that state what each principle claims, what it does not, and how to check it.
              </p>
            </div>

            <div className="space-y-6">
              {PRINCIPLES.map((p, idx) => (
                <div
                  key={p.id}
                  className="p-6 sm:p-8 rounded-2xl glassmorphism border border-white/10 hover:border-mostar-cyan/40 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-6"
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <span className="px-2.5 py-0.5 rounded bg-white/5 border border-white/10 text-xs font-mono text-mostar-cyan">
                        Paper {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-xs font-mono text-amber-400">
                        {p.status}
                      </span>
                    </div>
                    <h2 className="font-display text-2xl font-bold text-white">
                      <Link to={`/docs/principles/${p.slug}`} className="hover:text-mostar-cyan transition-colors">
                        {p.title}
                      </Link>
                    </h2>
                    <p className="text-white/70 text-sm max-w-2xl leading-relaxed">
                      {p.abstract || p.claim}
                    </p>
                    <div className="text-xs font-mono text-white/40 pt-1">
                      v{p.version} · {p.review}
                    </div>
                  </div>

                  <Link
                    to={`/docs/principles/${p.slug}`}
                    className="shrink-0 px-5 py-2.5 rounded-xl bg-mostar-cyan/10 hover:bg-mostar-cyan/20 border border-mostar-cyan/30 text-mostar-cyan font-mono text-xs uppercase tracking-wider transition-all inline-flex items-center gap-2 self-start sm:self-center"
                  >
                    Read Paper <ArrowLeft className="w-3.5 h-3.5 rotate-180" />
                  </Link>
                </div>
              ))}
            </div>
          </main>
          <Footer />
          <ChatBot />
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-[#0b0f19] text-white flex flex-col justify-between">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center pt-32 pb-16">
          <div className="max-w-md p-8 rounded-2xl glassmorphism border border-white/10">
            <h1 className="font-display font-bold text-2xl text-white mb-3">Principle Paper Not Found</h1>
            <p className="text-white/60 mb-6 text-sm">The requested document does not exist in the MoStar public registry.</p>
            <Link
              to="/docs"
              className="button-cyber inline-flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" /> View All Papers
            </Link>
          </div>
        </div>
        <Footer />
        <ChatBot />
      </div>
    );
  }

  const tocItems = [
    { id: 'abstract', title: '1. Abstract' },
    { id: 'defined-terms', title: '2. Defined Terms' },
    { id: 'the-claim', title: '3. The Claim & Scope' },
    { id: 'how-to-check', title: '4. How to Check' },
    { id: 'limitations', title: '5. Limitations' },
    { id: 'version-history', title: '6. Version History' },
    { id: 'references', title: '7. References' },
    { id: 'citation-and-disclosure', title: '8. Citation & Disclosure' },
  ];

  const citationText = `MoStar Intelligent Systems Ltd. (2025). ${paper.title} (${paper.type} ${paper.version}). MoStar Intelligent Systems Ltd (RC 9753604). https://mostar.ai/docs/principles/${paper.slug}`;

  const bibtexText = `@techreport{mostar_${paper.id.toLowerCase().replace('-', '_')}_2025,
  title       = {${paper.title}},
  author      = {{MoStar Intelligent Systems Ltd}},
  institution = {MoStar Intelligent Systems Ltd (RC 9753604)},
  year        = {2025},
  number      = {${paper.id}},
  type        = {Principle Paper},
  version     = {${paper.version}},
  url         = {https://mostar.ai/docs/principles/${paper.slug}}
}`;

  const copyCitation = () => {
    navigator.clipboard.writeText(bibtexText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[#0a0e17] text-slate-100 flex flex-col selection:bg-cyan-500/30">
      {/* Print-specific style */}
      <style>{`
        @media print {
          header, footer, nav, aside, .no-print, button {
            display: none !important;
          }
          body, .bg-\\[\\#0a0e17\\] {
            background: #ffffff !important;
            color: #111111 !important;
          }
          .print-paper {
            max-width: 100% !important;
            margin: 0 !important;
            padding: 0 !important;
            color: #111111 !important;
          }
          .print-paper * {
            color: #111111 !important;
            border-color: #cccccc !important;
            background: transparent !important;
          }
          a {
            text-decoration: underline !important;
          }
        }
      `}</style>

      {/* Standard Header */}
      <div className="no-print">
        <BackgroundField opacity={0.09} fadeMask={false} color="#22d3ee" className="h-full w-full pointer-events-none fixed inset-0 z-0" />
        <div className="fixed inset-0 bg-cyber-grid bg-[length:32px_32px] opacity-5 pointer-events-none z-0" />
        <Navbar />
      </div>

      {/* Main Container - Document Pages have strictly NO animated background */}
      <div className="flex-grow pt-28 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 justify-center items-start">
          
          {/* Sticky Table of Contents Sidebar (Desktop) */}
          <aside className="no-print hidden lg:block w-64 sticky top-28 shrink-0">
            <div className="bg-[#0f1422] border border-white/10 rounded-xl p-5 shadow-lg">
              <div className="flex items-center gap-2 text-xs font-mono tracking-wider uppercase text-cyan-400 mb-4 pb-2 border-b border-white/10">
                <BookOpen className="w-3.5 h-3.5" />
                <span>Contents</span>
              </div>
              <nav className="space-y-1 text-sm font-sans">
                {tocItems.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className={`block py-1.5 px-2.5 rounded transition-colors text-xs ${
                      activeSection === item.id
                        ? 'bg-cyan-500/15 text-cyan-300 font-medium'
                        : 'text-slate-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {item.title}
                  </a>
                ))}
              </nav>

              <div className="mt-6 pt-4 border-t border-white/10 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded bg-white/5 hover:bg-white/10 text-xs text-slate-300 font-mono transition-colors cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Print / Save as PDF
                </button>
                <Link
                  to="/#what-we-do"
                  className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded bg-white/5 hover:bg-white/10 text-xs text-slate-400 hover:text-white font-mono transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Back to Principles
                </Link>
              </div>
            </div>
          </aside>

          {/* Document Body Column: strictly ~68ch for optimal typographic readability */}
          <main className="print-paper w-full max-w-[68ch] font-serif text-[17px] leading-[1.7] text-slate-200">
            
            {/* Breadcrumb Navigation */}
            <div className="no-print mb-6 font-sans text-xs text-slate-400 flex items-center gap-2">
              <Link to="/" className="hover:text-cyan-400 transition-colors">Home</Link>
              <span>/</span>
              <Link to="/#what-we-do" className="hover:text-cyan-400 transition-colors">Principles</Link>
              <span>/</span>
              <span className="text-slate-200">{paper.id}</span>
            </div>

            {/* Document Header & Front Matter */}
            <header className="mb-10 pb-8 border-b border-white/15">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4 font-sans">
                <span className="text-xs font-mono px-2.5 py-1 rounded bg-cyan-950/60 border border-cyan-500/40 text-cyan-300 font-medium">
                  {paper.id} · {paper.type} · {paper.version}
                </span>

                <span
                  className={`text-xs font-mono px-3 py-1 rounded-full font-medium ${
                    paper.status === 'Built'
                      ? 'bg-emerald-950/70 text-emerald-300 border border-emerald-500/40'
                      : 'bg-amber-950/70 text-amber-300 border border-amber-500/40'
                  }`}
                >
                  Status: {paper.status}
                </span>
              </div>

              <h1 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight mb-4 leading-tight">
                {paper.title}
              </h1>

              <div className="p-4 rounded-lg bg-[#111726] border border-white/10 font-sans text-sm text-slate-300 mb-6">
                <p className="font-medium text-white italic">
                  "{paper.claim}"
                </p>
              </div>

              {/* Front Matter Metadata Grid */}
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 font-sans text-xs text-slate-300 pt-2">
                <div>
                  <dt className="text-slate-400">Review Status:</dt>
                  <dd className="font-mono text-slate-200">{paper.review}</dd>
                </div>
                <div>
                  <dt className="text-slate-400">Publisher:</dt>
                  <dd className="font-mono text-slate-200">{paper.publisher}</dd>
                </div>
                <div>
                  <dt className="text-slate-400">Last Verified:</dt>
                  <dd className="font-mono text-slate-200">{paper.last_verified || 'Pending formal sign-off'}</dd>
                </div>
                <div>
                  <dt className="text-slate-400">Governance Approval:</dt>
                  <dd className="font-mono text-slate-200">{paper.approved_by || 'MoStar Technical Steering'}</dd>
                </div>
              </dl>
            </header>

            {/* Section 1: Abstract */}
            <section id="abstract" className="mb-10 scroll-mt-24">
              <h2 className="font-display font-bold text-xl text-white tracking-tight mb-4 border-b border-white/10 pb-2">
                1. Abstract
              </h2>
              <p className="text-slate-200 mb-4">
                {paper.abstract}
              </p>
            </section>

            {/* Section 2: Defined Terms */}
            <section id="defined-terms" className="mb-10 scroll-mt-24">
              <h2 className="font-display font-bold text-xl text-white tracking-tight mb-4 border-b border-white/10 pb-2">
                2. Defined Terms
              </h2>
              <ul className="space-y-3 pl-4 list-disc marker:text-cyan-400 text-slate-200">
                {paper.definedTerms.map((t, idx) => (
                  <li key={idx}>
                    <strong className="text-white font-semibold">{t.term}</strong>: {t.definition}
                  </li>
                ))}
              </ul>
            </section>

            {/* Section 3: The Claim & Guarantees Table */}
            <section id="the-claim" className="mb-10 scroll-mt-24">
              <h2 className="font-display font-bold text-xl text-white tracking-tight mb-4 border-b border-white/10 pb-2">
                3. The Claim & Scope
              </h2>
              <blockquote className="pl-4 border-l-2 border-cyan-400 my-4 text-slate-100 font-medium italic">
                "{paper.claim}"
              </blockquote>

              <p className="text-slate-200 mb-4">
                To prevent overclaiming, this document delineates explicit operational boundaries between what the system guarantees and what it explicitly does not guarantee:
              </p>

              {/* Captioned Scope Table */}
              <div className="my-6 overflow-x-auto rounded-lg border border-white/15 bg-[#0e1320]">
                <table className="w-full text-left font-sans text-sm">
                  <thead>
                    <tr className="border-b border-white/15 bg-white/5 text-xs uppercase tracking-wider font-mono text-slate-300">
                      <th className="py-3 px-4 w-1/2">Guarantees</th>
                      <th className="py-3 px-4 w-1/2">Non-Guarantees</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {paper.guarantees.map((g, idx) => (
                      <tr key={idx} className="hover:bg-white/[0.02]">
                        <td className="py-3.5 px-4 align-top text-slate-200 leading-normal">
                          <span className="text-emerald-400 font-bold mr-1.5">✓</span>
                          {g.guarantee}
                        </td>
                        <td className="py-3.5 px-4 align-top text-slate-300 leading-normal">
                          <span className="text-amber-400 font-bold mr-1.5">✕</span>
                          {g.nonGuarantee}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="font-sans text-xs text-slate-400 italic mb-6">
                Table 1: Formally bounded operational guarantees and non-guarantees for {paper.id}.
              </p>
            </section>

            {/* Section 4: How to Check */}
            <section id="how-to-check" className="mb-10 scroll-mt-24">
              <h2 className="font-display font-bold text-xl text-white tracking-tight mb-4 border-b border-white/10 pb-2">
                4. How to Check
              </h2>
              <p className="text-slate-200 mb-4">
                Any claim of governance is only as strong as its empirical reproducibility. The following steps allow an auditor or operator to inspect and verify this principle:
              </p>
              <ol className="space-y-3 pl-6 list-decimal marker:text-cyan-400 text-slate-200 font-serif">
                {paper.howToCheck.map((step, idx) => (
                  <li key={idx} className="pl-1 leading-relaxed">
                    {step}
                  </li>
                ))}
              </ol>
            </section>

            {/* Section 5: Limitations */}
            <section id="limitations" className="mb-10 scroll-mt-24">
              <h2 className="font-display font-bold text-xl text-white tracking-tight mb-4 border-b border-white/10 pb-2">
                5. Limitations
              </h2>
              <p className="text-slate-200 mb-4">
                The architecture is designed to respect domain constraints. The following operational limits apply:
              </p>
              <ul className="space-y-2 pl-6 list-disc marker:text-amber-400 text-slate-200 font-serif">
                {paper.limitations.map((limit, idx) => (
                  <li key={idx} className="pl-1">
                    {limit}
                  </li>
                ))}
              </ul>
            </section>

            {/* Section 6: Version History */}
            <section id="version-history" className="mb-10 scroll-mt-24">
              <h2 className="font-display font-bold text-xl text-white tracking-tight mb-4 border-b border-white/10 pb-2">
                6. Version History
              </h2>
              <div className="overflow-x-auto rounded-lg border border-white/15 bg-[#0e1320] my-4">
                <table className="w-full text-left font-sans text-sm">
                  <thead>
                    <tr className="border-b border-white/15 bg-white/5 text-xs uppercase tracking-wider font-mono text-slate-300">
                      <th className="py-2.5 px-4">Version</th>
                      <th className="py-2.5 px-4">Date</th>
                      <th className="py-2.5 px-4">Summary of Changes</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10 font-mono text-xs">
                    {paper.versionHistory.map((item, idx) => (
                      <tr key={idx}>
                        <td className="py-2.5 px-4 text-cyan-300 font-semibold">{item.version}</td>
                        <td className="py-2.5 px-4 text-slate-300">{item.date}</td>
                        <td className="py-2.5 px-4 font-sans text-sm text-slate-200">{item.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Section 7: Numbered References with Back-links */}
            <section id="references" className="mb-10 scroll-mt-24">
              <h2 className="font-display font-bold text-xl text-white tracking-tight mb-4 border-b border-white/10 pb-2">
                7. References
              </h2>
              <ol className="space-y-3 pl-6 list-decimal font-sans text-sm text-slate-300">
                {paper.references.map((ref) => (
                  <li id={`ref-${ref.number}`} key={ref.number} className="pl-1 leading-relaxed">
                    <span>{ref.text}</span>{' '}
                    <a
                      href="#defined-terms"
                      className="text-cyan-400 hover:underline font-mono text-xs ml-1"
                      title="Back to text citation"
                    >
                      ↩ back to text
                    </a>
                  </li>
                ))}
              </ol>
            </section>

            {/* Section 8: Cite This Page & Disclosure */}
            <section id="citation-and-disclosure" className="mb-12 scroll-mt-24">
              <h2 className="font-display font-bold text-xl text-white tracking-tight mb-4 border-b border-white/10 pb-2">
                8. Citation & Corporate Disclosure
              </h2>

              {/* Cite this page card */}
              <div className="p-5 rounded-xl bg-[#0e1320] border border-white/15 font-sans mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
                    Cite this page
                  </span>
                  <button
                    type="button"
                    onClick={copyCitation}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-white/10 hover:bg-white/20 text-xs font-mono text-white transition-colors cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied ? 'Copied BibTeX' : 'Copy BibTeX'}
                  </button>
                </div>
                <p className="text-xs text-slate-300 font-mono bg-black/40 p-3 rounded border border-white/10 leading-relaxed select-all">
                  {citationText}
                </p>
              </div>

              {/* Disclosure banner */}
              <div className="p-4 rounded-lg bg-white/[0.03] border border-white/10 font-sans text-xs text-slate-400 leading-relaxed">
                <p>
                  <strong>Disclosure:</strong> This paper is published directly by MoStar Intelligent Systems Ltd (RC 9753604) to provide an exact and falsifiable description of its own architecture. This document represents internal governance specification and has not been submitted to independent academic peer review.
                </p>
              </div>
            </section>

            {/* Document Footer Navigation */}
            <div className="no-print pt-8 border-t border-white/15 font-sans flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
              <Link
                to="/#what-we-do"
                className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" /> All Operational Principles
              </Link>
              <div className="text-xs text-slate-400 font-mono">
                MoStar Intelligent Systems Ltd (RC 9753604)
              </div>
            </div>

          </main>
        </div>
      </div>

      {/* Footer */}
      <Footer />
      <ChatBot />
    </div>
  );
}
