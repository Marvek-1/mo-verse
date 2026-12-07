// src/pages/PrincipleDocument.tsx
import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getPrincipleBySlug, PRINCIPLES, PrinciplePaper } from '@/data/principles';
import { ArrowLeft, Copy, Check, Printer, BookOpen, ChevronDown } from 'lucide-react';
import { AnimatedSection } from '@/components/AnimatedSection';
import { useSmoothScroll } from '@/contexts/SmoothScrollContext';

export default function PrincipleDocument() {
  const { slug } = useParams<{ slug: string }>();
  const { scrollToTarget } = useSmoothScroll();
  const [copied, setCopied] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('abstract');
  const [isMobileTocOpen, setIsMobileTocOpen] = useState(false);

  const paper: PrinciplePaper | undefined = slug ? getPrincipleBySlug(slug) : undefined;

  // Section observer for sticky TOC
  useEffect(() => {
    if (!paper) return;
    setActiveSection('abstract');
    setIsMobileTocOpen(false);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-96px 0px -60% 0px' }
    );

    const headingElements = document.querySelectorAll('article section[id]');
    headingElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [paper]);

  if (!paper) {
    if (!slug) {
      return (
        <div className="flex-1 flex flex-col pt-28 sm:pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative z-10 max-w-5xl mx-auto w-full bg-[#0a0e17]">
          <AnimatedSection animation="fadeUp" className="text-center mb-12">
            <span className="px-4 py-1.5 rounded-full bg-mostar-cyan/10 border border-mostar-cyan/30 text-mostar-cyan font-mono text-xs uppercase tracking-[2px] inline-block mb-3">
              Foundational Constitution
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-white mb-4">
              Docs & <span className="bg-blue-magenta-gradient text-gradient">Principle Papers</span>
            </h1>
            <p className="text-slate-200 text-base sm:text-lg max-w-2xl mx-auto font-light leading-relaxed">
              Papers that state what each principle claims, what it does not, and how to check it.
            </p>
          </AnimatedSection>

          <div className="space-y-6">
            {PRINCIPLES.map((p) => (
              <div
                key={p.id}
                className="p-6 sm:p-8 rounded-2xl bg-[#0f1624] border border-[#35577D]/45 hover:border-mostar-cyan/50 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-xl"
              >
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded bg-white/5 border border-white/15 text-xs font-mono text-mostar-cyan">
                      {p.id}
                    </span>
                    <span className="px-2.5 py-0.5 rounded bg-white/5 border border-white/15 text-xs font-mono text-slate-200">
                      v{p.version}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-mono border ${
                        p.status === 'Built'
                          ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-300'
                          : 'bg-amber-500/15 border-amber-500/35 text-amber-300'
                      }`}
                    >
                      {p.status}
                    </span>
                  </div>
                  <h2 className="font-display text-2xl font-bold text-white">
                    <Link to={`/docs/principles/${p.slug}`} className="hover:text-mostar-cyan transition-colors">
                      {p.title}
                    </Link>
                  </h2>
                  <p className="text-slate-200 text-sm max-w-2xl leading-relaxed">
                    {p.abstract || p.claim}
                  </p>
                  <div className="text-xs font-mono text-slate-400 pt-1">
                    {p.publisher} · {p.review}
                  </div>
                </div>

                <Link
                  to={`/docs/principles/${p.slug}`}
                  className="shrink-0 px-5 py-2.5 rounded-xl bg-mostar-cyan/15 hover:bg-mostar-cyan/25 border border-mostar-cyan/40 text-mostar-cyan font-mono text-xs uppercase tracking-wider transition-all inline-flex items-center gap-2 self-start sm:self-center"
                >
                  Read Paper <ArrowLeft className="w-3.5 h-3.5 rotate-180" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      );
    }

    return (
      <div className="flex-1 flex flex-col items-center justify-center p-6 text-center pt-32 pb-16 bg-[#0a0e17]">
        <div className="max-w-md p-8 rounded-2xl bg-[#0f1624] border border-[#35577D]/50 shadow-2xl">
          <h1 className="font-display font-bold text-2xl text-white mb-3">Principle Paper Not Found</h1>
          <p className="text-slate-300 mb-6 text-sm">The requested document does not exist in the MoStar public registry.</p>
          <Link
            to="/docs"
            className="button-cyber inline-flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" /> View All Papers
          </Link>
        </div>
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

  const activeTocTitle = tocItems.find((item) => item.id === activeSection)?.title || tocItems[0].title;
  const canonicalUrl = `https://mostarsystems.com/docs/principles/${paper.slug}`;
  const citationText = `MoStar Intelligent Systems Ltd. (2026). ${paper.title} (${paper.type}, ${paper.id}, v${paper.version}). MoStar Intelligent Systems Ltd (RC 9753604). ${canonicalUrl}`;

  const bibtexText = `@techreport{mostar_${paper.id.toLowerCase().replace('-', '_')}_2026,
  title       = {${paper.title}},
  author      = {{MoStar Intelligent Systems Ltd}},
  institution = {MoStar Intelligent Systems Ltd (RC 9753604)},
  year        = {2026},
  number      = {${paper.id}},
  type        = {Principle Paper},
  version     = {${paper.version}},
  url         = {${canonicalUrl}}
}`;

  const copyCitation = () => {
    navigator.clipboard.writeText(bibtexText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleJump = (sectionId: string) => {
    setActiveSection(sectionId);
    setIsMobileTocOpen(false);
    scrollToTarget(sectionId, -96);
  };

  return (
    <div className="flex-1 flex flex-col w-full bg-[#0a0e17] text-slate-100 selection:bg-cyan-500/30">
      {/* Clean White Print Stylesheet */}
      <style>{`
        @media print {
          header, footer, nav, aside, .no-print, button, [data-scene-backdrop], canvas {
            display: none !important;
          }
          html, body {
            background: #ffffff !important;
            color: #111111 !important;
          }
          .print-paper {
            max-width: 100% !important;
            margin: 0 !important;
            padding: 0 !important;
            border: none !important;
            box-shadow: none !important;
            background: #ffffff !important;
            color: #111111 !important;
          }
          .print-paper * {
            color: #111111 !important;
            border-color: #cccccc !important;
            background: transparent !important;
            box-shadow: none !important;
          }
          .print-claim-box {
            border-left: 3px solid #111111 !important;
            background: #f8fafc !important;
            padding: 12px 16px !important;
          }
          a {
            text-decoration: underline !important;
          }
        }
      `}</style>

      {/* Main Container */}
      <div className="flex-1 pt-28 sm:pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-10 justify-center items-start">
          {/* Sticky Table of Contents Sidebar (Desktop) */}
          <aside className="no-print hidden lg:block w-64 sticky top-28 shrink-0">
            <div className="bg-[#0f1624] border border-[#35577D]/45 rounded-xl p-5 shadow-lg">
              <div className="flex items-center gap-2 text-xs font-mono tracking-wider uppercase text-cyan-400 mb-4 pb-2 border-b border-white/10">
                <BookOpen className="w-3.5 h-3.5" />
                <span>Contents</span>
              </div>
              <nav className="space-y-1 text-sm font-sans" aria-label="Document sections">
                {tocItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleJump(item.id)}
                    className={`w-full text-left block py-1.5 px-2.5 rounded transition-colors text-xs cursor-pointer ${
                      activeSection === item.id
                        ? 'bg-cyan-500/20 text-cyan-200 font-semibold border-l-2 border-cyan-400'
                        : 'text-slate-300 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {item.title}
                  </button>
                ))}
              </nav>

              <div className="mt-6 pt-4 border-t border-white/10 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-200 font-mono transition-colors cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Print / Save as PDF
                </button>
                <Link
                  to="/#what-we-do"
                  className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 hover:text-white font-mono transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Back to Principles
                </Link>
              </div>
            </div>
          </aside>

          {/* Document Body Column (~68ch measure, 17-18px sans, 1.7 line height) */}
          <div className="w-full max-w-[68ch] flex flex-col gap-4">
            {/* Collapsed Mobile TOC Dropdown */}
            <div className="no-print lg:hidden bg-[#0f1624] border border-[#35577D]/50 rounded-xl overflow-hidden shadow-md">
              <button
                type="button"
                onClick={() => setIsMobileTocOpen((prev) => !prev)}
                aria-expanded={isMobileTocOpen}
                className="w-full flex items-center justify-between px-4 py-3 text-left font-sans text-sm text-slate-100 hover:bg-white/5 transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <BookOpen className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span className="text-xs font-mono uppercase tracking-wider text-cyan-300 shrink-0">Contents:</span>
                  <span className="truncate font-medium text-white">{activeTocTitle}</span>
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-slate-300 shrink-0 transition-transform duration-200 ${
                    isMobileTocOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {isMobileTocOpen && (
                <div className="border-t border-white/10 px-3 py-3 space-y-1 bg-[#0b111e]">
                  {tocItems.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleJump(item.id)}
                      className={`w-full text-left block py-2 px-3 rounded text-xs font-sans transition-colors cursor-pointer ${
                        activeSection === item.id
                          ? 'bg-cyan-500/20 text-cyan-200 font-semibold'
                          : 'text-slate-300 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {item.title}
                    </button>
                  ))}
                  <div className="pt-2 mt-2 border-t border-white/10 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={handlePrint}
                      className="flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded bg-white/5 border border-white/10 text-xs text-slate-200 font-mono cursor-pointer"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      Print / PDF
                    </button>
                    <Link
                      to="/#what-we-do"
                      className="flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded bg-white/5 border border-white/10 text-xs text-slate-200 font-mono"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      All Principles
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <article className="print-paper w-full max-w-[68ch] font-sans text-[17px] sm:text-[18px] leading-[1.7] text-slate-200 bg-[#0f1624] border border-[#35577D]/45 rounded-2xl p-6 sm:p-10 shadow-2xl">
              {/* Breadcrumb Navigation */}
              <div className="no-print mb-6 font-sans text-xs text-slate-400 flex items-center gap-2">
                <Link to="/" className="hover:text-cyan-400 transition-colors">Home</Link>
                <span>/</span>
                <Link to="/#what-we-do" className="hover:text-cyan-400 transition-colors">Principles</Link>
                <span>/</span>
                <span className="text-slate-200">{paper.id}</span>
              </div>

              {/* Document Front Matter: 1. Title -> 2. One Row of Chips -> 3. Claim Box -> 4. Metadata Strip */}
              <header className="mb-10 pb-8 border-b border-white/15">
                {/* 1. Title */}
                <h1 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight mb-4 leading-tight">
                  {paper.title}
                </h1>

                {/* 2. Single row of status/version chips */}
                <div className="flex flex-wrap items-center gap-2 mb-6 font-mono text-xs">
                  <span className="px-2.5 py-1 rounded bg-cyan-950/80 border border-cyan-500/40 text-cyan-200 font-medium">
                    {paper.id}
                  </span>
                  <span className="px-2.5 py-1 rounded bg-white/5 border border-white/15 text-slate-200">
                    v{paper.version}
                  </span>
                  <span
                    className={`px-2.5 py-1 rounded border font-medium ${
                      paper.status === 'Built'
                        ? 'bg-emerald-950/80 text-emerald-300 border-emerald-500/40'
                        : 'bg-amber-950/80 text-amber-300 border-amber-500/40'
                    }`}
                  >
                    {paper.status}
                  </span>
                  <span className="px-2.5 py-1 rounded bg-white/5 border border-white/15 text-slate-300">
                    Self-published
                  </span>
                  <span className="px-2.5 py-1 rounded bg-white/5 border border-white/15 text-slate-300">
                    Not peer reviewed
                  </span>
                </div>

                {/* 3. Single Highlighted Claim Box */}
                <div className="print-claim-box p-5 rounded-xl bg-[#141e33] border-l-4 border-cyan-400 border-y border-r border-y-white/10 border-r-white/10 mb-6">
                  <div className="text-[11px] font-mono uppercase tracking-widest text-cyan-300 mb-1.5">
                    Core Claim
                  </div>
                  <p className="font-sans text-[17px] leading-relaxed font-medium text-white">
                    "{paper.claim}"
                  </p>
                </div>

                {/* 4. Compact Metadata Strip */}
                <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 px-4 py-3 rounded-lg bg-[#0b111e] border border-white/10 font-sans text-xs text-slate-300">
                  <div>
                    <dt className="text-slate-400 uppercase tracking-wider font-mono text-[10px] mb-0.5">Publisher</dt>
                    <dd className="text-slate-100 font-medium">{paper.publisher}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-400 uppercase tracking-wider font-mono text-[10px] mb-0.5">Last reviewed</dt>
                    <dd className="font-mono text-slate-100">{paper.last_verified || 'Pending sign-off'}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-400 uppercase tracking-wider font-mono text-[10px] mb-0.5">Governance</dt>
                    <dd className="text-slate-100 font-medium">{paper.approved_by || 'MoStar Technical Steering'}</dd>
                  </div>
                </dl>
              </header>

              {/* Section 1: Abstract */}
              <section id="abstract" className="mb-10 scroll-mt-24">
                <h2 className="font-display font-bold text-xl text-white tracking-tight mb-4 border-b border-white/10 pb-2">
                  1. Abstract
                </h2>
                <p className="text-slate-200">
                  {paper.abstract}
                </p>
              </section>

              {/* Section 2: Defined Terms */}
              <section id="defined-terms" className="mb-10 scroll-mt-24">
                <h2 className="font-display font-bold text-xl text-white tracking-tight mb-4 border-b border-white/10 pb-2">
                  2. Defined Terms
                </h2>
                <ul className="space-y-3 pl-5 list-disc marker:text-cyan-400 text-slate-200">
                  {paper.definedTerms.map((t, idx) => (
                    <li key={idx}>
                      <strong className="text-white font-semibold">{t.term}</strong>: {t.definition}
                    </li>
                  ))}
                </ul>
              </section>

              {/* Section 3: The Claim & Guarantees Table (duplicate Claim blockquote & filler intro removed) */}
              <section id="the-claim" className="mb-10 scroll-mt-24">
                <h2 className="font-display font-bold text-xl text-white tracking-tight mb-4 border-b border-white/10 pb-2">
                  3. Operational Guarantees & Non-Guarantees
                </h2>

                {/* Full-width Scope Table with generous row height */}
                <div className="my-4 w-full overflow-x-auto rounded-lg border border-white/15 bg-[#0b111e]">
                  <table className="w-full text-left font-sans text-sm sm:text-base">
                    <thead>
                      <tr className="border-b border-white/15 bg-white/5 text-xs uppercase tracking-wider font-mono text-slate-200">
                        <th className="py-4 px-5 w-1/2">Guarantees</th>
                        <th className="py-4 px-5 w-1/2">Non-Guarantees</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10">
                      {paper.guarantees.map((g, idx) => (
                        <tr key={idx} className="hover:bg-white/[0.02]">
                          <td className="py-5 px-5 align-top text-slate-100 leading-relaxed">
                            <span className="text-emerald-400 font-bold mr-2">✓</span>
                            {g.guarantee}
                          </td>
                          <td className="py-5 px-5 align-top text-slate-200 leading-relaxed">
                            <span className="text-amber-400 font-bold mr-2">✕</span>
                            {g.nonGuarantee}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="font-sans text-xs text-slate-400 italic">
                  Table 1: Operational guarantees and non-guarantees for {paper.id}.
                </p>
              </section>

              {/* Section 4: How to Check (filler intro removed, sans font) */}
              <section id="how-to-check" className="mb-10 scroll-mt-24">
                <h2 className="font-display font-bold text-xl text-white tracking-tight mb-4 border-b border-white/10 pb-2">
                  4. How to Check
                </h2>
                <ol className="space-y-3 pl-6 list-decimal marker:text-cyan-400 text-slate-200 font-sans">
                  {paper.howToCheck.map((step, idx) => (
                    <li key={idx} className="pl-1">
                      {step}
                    </li>
                  ))}
                </ol>
              </section>

              {/* Section 5: Limitations (filler intro removed, sans font) */}
              <section id="limitations" className="mb-10 scroll-mt-24">
                <h2 className="font-display font-bold text-xl text-white tracking-tight mb-4 border-b border-white/10 pb-2">
                  5. Limitations
                </h2>
                <ul className="space-y-2.5 pl-6 list-disc marker:text-amber-400 text-slate-200 font-sans">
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
                <div className="overflow-x-auto rounded-lg border border-white/15 bg-[#0b111e] my-4">
                  <table className="w-full text-left font-sans text-sm">
                    <thead>
                      <tr className="border-b border-white/15 bg-white/5 text-xs uppercase tracking-wider font-mono text-slate-200">
                        <th className="py-3 px-4">Version</th>
                        <th className="py-3 px-4">Date</th>
                        <th className="py-3 px-4">Summary of Changes</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10 font-mono text-xs">
                      {paper.versionHistory.map((item, idx) => (
                        <tr key={idx}>
                          <td className="py-3 px-4 text-cyan-300 font-semibold">v{item.version.replace(/^v/, '')}</td>
                          <td className="py-3 px-4 text-slate-200">{item.date}</td>
                          <td className="py-3 px-4 font-sans text-sm text-slate-200">{item.note}</td>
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
                {paper.references.length > 0 ? (
                  <ol className="space-y-3 pl-6 list-decimal font-sans text-sm text-slate-200">
                    {paper.references.map((ref) => (
                      <li id={`ref-${ref.number}`} key={ref.number} className="pl-1 leading-relaxed">
                        <span>{ref.text}</span>{' '}
                        <button
                          type="button"
                          onClick={() => scrollToTarget('defined-terms', -96)}
                          className="no-print text-cyan-400 hover:underline font-mono text-xs ml-1 cursor-pointer"
                          title="Back to text citation"
                        >
                          ↩ back to text
                        </button>
                      </li>
                    ))}
                  </ol>
                ) : (
                  <p className="text-sm text-slate-400 font-mono">No external bibliographic references cited in this specification.</p>
                )}
              </section>

              {/* Section 8: Cite This Page & Disclosure */}
              <section id="citation-and-disclosure" className="mb-12 scroll-mt-24">
                <h2 className="font-display font-bold text-xl text-white tracking-tight mb-4 border-b border-white/10 pb-2">
                  8. Citation & Corporate Disclosure
                </h2>

                {/* Cite this page card */}
                <div className="p-5 rounded-xl bg-[#0b111e] border border-white/15 font-sans mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono uppercase tracking-wider text-slate-300">
                      Cite this page
                    </span>
                    <button
                      type="button"
                      onClick={copyCitation}
                      className="no-print inline-flex items-center gap-1.5 px-3 py-1 rounded bg-white/10 hover:bg-white/20 text-xs font-mono text-white transition-colors cursor-pointer"
                    >
                      {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      {copied ? 'Copied BibTeX' : 'Copy BibTeX'}
                    </button>
                  </div>
                  <p className="text-xs text-slate-200 font-mono bg-black/40 p-3 rounded border border-white/10 leading-relaxed select-all break-words">
                    {citationText}
                  </p>
                </div>

                {/* Disclosure banner */}
                <div className="p-4 rounded-lg bg-[#0b111e] border border-white/10 font-sans text-xs text-slate-300 leading-relaxed">
                  <p>
                    <strong className="text-white">Disclosure:</strong> This paper is published directly by MoStar Intelligent Systems Ltd (RC 9753604) to provide an exact and falsifiable description of its own architecture. This document represents internal governance specification and has not been submitted to independent academic peer review.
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
            </article>
          </div>
        </div>
      </div>
    </div>
  );
}
