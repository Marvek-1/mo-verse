import React, { useState, useEffect } from 'react';
import {
  Menu,
  X,
  FileText,
  Info,
  Mail,
  ArrowRight,
  Search,
} from 'lucide-react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { THE_GRID_REDIRECT_URL, PUBLIC_CONTACT_EMAIL } from '@/config/navigation';
import { translations, Locale } from '../data/i18n';
import { useSmoothScroll } from '@/contexts/SmoothScrollContext';

const Navbar: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const { scrollToTarget } = useSmoothScroll();

  const [locale, setLocale] = useState<Locale>(() => {
    try {
      const saved = localStorage.getItem('mostar.locale');
      if (saved === 'en' || saved === 'sw' || saved === 'ibb') return saved;
    } catch {
      /* localStorage not available */
    }
    return 'en';
  });

  const handleLocaleChange = (newLocale: Locale) => {
    setLocale(newLocale);
    try {
      localStorage.setItem('mostar.locale', newLocale);
      window.dispatchEvent(new CustomEvent('mostarLocaleChange', { detail: newLocale }));
    } catch {
      /* ignore */
    }
  };

  const t = translations[locale];

  // Close mobile menu on Escape key or route change
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMobileMenuOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname, location.hash]);

  const handleAboutClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    if (location.pathname === '/') {
      const el = document.getElementById('mission');
      if (el) {
        scrollToTarget('mission', -88);
      } else {
        navigate('/#mission');
      }
    } else {
      navigate('/#mission');
    }
  };

  const isPrinciplesActive = location.pathname.startsWith('/docs/principles');

  const navLinkClass =
    'flex items-center gap-1.5 px-3 py-1.5 font-mono text-xs font-semibold text-[#F5C518] hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0';
  const mobileLinkClass =
    'flex items-center gap-2.5 px-4 py-3 rounded-xl font-mono text-xs uppercase tracking-wider font-semibold transition-colors bg-[#0d1424]/95 hover:bg-[#141E30] text-[#F5C518] hover:text-white border border-[#F5C518]/20 hover:border-white/30';

  return (
    <header className="fixed top-0 left-0 w-full z-50 transition-all duration-300 py-3 sm:py-3.5 pointer-events-auto bg-[#070b14]/95 backdrop-blur-xl border-b border-[#F5C518]/25 shadow-[0_8px_32px_rgba(4,7,14,0.8)]">
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand Emblem + Language/Search */}
        <div className="flex items-center gap-2.5 shrink-0 min-w-0">
          <Link to="/" className="flex items-center group shrink-0">
            <span className="font-mono font-bold text-[11px] sm:text-xs tracking-[2px] uppercase text-[#F5C518] group-hover:text-white transition-colors whitespace-nowrap shrink-0">
              {t.hero.tag}
            </span>
          </Link>

          {/* Language Switcher */}
          <div className="hidden sm:flex items-center gap-0.5 bg-[#0d1424]/95 border border-[#F5C518]/25 rounded-full px-1.5 py-1 text-xs font-mono">
            {(['ibb', 'en', 'sw'] as Locale[]).map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => handleLocaleChange(lang)}
                className={`px-2 py-0.5 rounded-full transition-colors uppercase text-[10px] sm:text-[11px] font-mono font-bold cursor-pointer whitespace-nowrap shrink-0 ${
                  locale === lang
                    ? 'bg-[#F5C518]/15 text-white border border-[#F5C518]/50'
                    : 'text-[#F5C518] hover:text-white'
                }`}
                aria-label={`Switch to ${lang.toUpperCase()}`}
              >
                {lang === 'ibb' ? 'IBB' : lang.toUpperCase()}
              </button>
            ))}
          </div>

          {/* Search Command Palette Trigger */}
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent('mostar:open-command-palette'))}
            className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0d1424]/95 hover:bg-[#141E30] text-[#F5C518] hover:text-white border border-[#F5C518]/25 hover:border-white/35 text-xs font-mono transition-colors cursor-pointer whitespace-nowrap shrink-0"
            aria-label="Open Search Command Palette (Ctrl+K)"
          >
            <Search className="w-3.5 h-3.5" />
            <span className="text-[11px] font-bold">Search</span>
            <kbd className="px-1.5 py-0.2 rounded text-[9px] bg-[#070b14] border border-[#F5C518]/25 font-mono">
              ⌘K
            </kbd>
          </button>
        </div>

        {/* Zone 2: Desktop Public Navigation (Gold #F5C518 links, white hover) */}
        <nav className="hidden lg:flex items-center justify-center gap-5 xl:gap-7" aria-label="Primary Navigation">
          <a
            href="/#mission"
            onClick={handleAboutClick}
            className={navLinkClass}
          >
            <span>About</span>
          </a>

          <Link
            to="/docs/principles"
            className={`${navLinkClass} ${isPrinciplesActive ? 'underline decoration-[#F5C518] underline-offset-8 text-white' : ''}`}
          >
            <span>Principle Papers</span>
          </Link>

          <a
            href={`mailto:${PUBLIC_CONTACT_EMAIL}`}
            className={navLinkClass}
          >
            <span>Contact</span>
          </a>
        </nav>

        {/* Zone 3: Primary CTA + Mobile Drawer Button */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href={THE_GRID_REDIRECT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F5C518] hover:bg-white text-[#070b14] font-mono text-xs font-bold uppercase tracking-wider shadow-[0_0_20px_rgba(245,197,24,0.3)] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Enter the Grid</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-[#0d1424]/95 border border-[#F5C518]/30 text-[#F5C518] hover:text-white hover:border-white/40 transition-colors shadow-lg cursor-pointer shrink-0"
            aria-label="Toggle mobile menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Panel (Opaque Blurred Panel + Gold #F5C518 links with white hover) */}
      <div
        className={`lg:hidden absolute top-full left-0 w-full bg-[#070b14]/98 backdrop-blur-xl border-b border-[#F5C518]/25 shadow-2xl transition-all duration-300 ease-in-out ${
          isMobileMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-3 pointer-events-none'
        }`}
      >
        <div className="py-5 px-4 flex flex-col space-y-2.5 max-h-[80vh] overflow-y-auto">
          {/* Mobile Language Switcher */}
          <div className="flex items-center justify-between px-3 py-2.5 rounded-xl bg-[#0d1424]/95 border border-[#F5C518]/20 sm:hidden">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#F5C518]">Language</span>
            <div className="flex items-center gap-1">
              {(['ibb', 'en', 'sw'] as Locale[]).map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => handleLocaleChange(lang)}
                  className={`px-2.5 py-1 rounded-full uppercase text-[11px] font-mono font-bold cursor-pointer transition-colors ${
                    locale === lang
                      ? 'bg-[#F5C518]/20 text-white border border-[#F5C518]/50'
                      : 'text-[#F5C518] hover:text-white'
                  }`}
                >
                  {lang === 'ibb' ? 'IBB' : lang.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          <a
            href="/#mission"
            onClick={handleAboutClick}
            className={mobileLinkClass}
          >
            <Info className="w-4 h-4 shrink-0" />
            <span>About</span>
          </a>

          <Link
            to="/docs/principles"
            className={`${mobileLinkClass} ${isPrinciplesActive ? 'text-white border-[#F5C518]/60 bg-[#141E30]' : ''}`}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <FileText className="w-4 h-4 shrink-0" />
            <span>Principle Papers</span>
          </Link>

          <a
            href={`mailto:${PUBLIC_CONTACT_EMAIL}`}
            onClick={() => setIsMobileMenuOpen(false)}
            className={mobileLinkClass}
          >
            <Mail className="w-4 h-4 shrink-0" />
            <span>Contact ({PUBLIC_CONTACT_EMAIL})</span>
          </a>

          <a
            href={THE_GRID_REDIRECT_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsMobileMenuOpen(false)}
            className="flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl bg-[#F5C518] hover:bg-white text-[#070b14] font-mono text-xs font-bold uppercase tracking-wider transition-colors shadow-[0_0_20px_rgba(245,197,24,0.3)]"
          >
            <span>Enter the Grid</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
