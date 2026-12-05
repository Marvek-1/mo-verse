import React, { useState, useEffect, useRef } from 'react';
import { 
  Menu, 
  X, 
  LogOut, 
  User, 
  ExternalLink,
  Home,
  FileText,
  Shield,
  Globe,
  Navigation,
  Info,
  Users,
  Cpu,
  LogIn,
  ChevronDown,
  Compass,
  Zap,
  Network,
  Layers,
  Search,
  Code2
} from 'lucide-react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { toast } from 'sonner';
import { useAuth } from '@/contexts/AuthContext';
import BranchedMenu, { MenuItem } from './BranchedMenu';
import {
  Ms1Hexagon,
  Ms2TriangleUp,
  Ms3TriangleDown,
  G12MonadGold,
  G14TriangleBlack,
  Ms5LinkedSquares,
  Ms6MonadWhite,
  Ms7CosmicStar,
} from './NavIcons';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { THE_GRID_REDIRECT_URL } from '@/config/navigation';
import { translations, Locale } from '../data/i18n';

interface UniverseSubItem {
  label: string;
  sublabel: string;
  path: string;
  icon: React.ElementType;
  isExternal?: boolean;
}

const universeItems: UniverseSubItem[] = [
  {
    label: 'The Universe & 11 Realms',
    sublabel: 'Celestial Cosmology & Architecture',
    path: '/universe',
    icon: Globe,
  },
  {
    label: 'The 11 Guardians',
    sublabel: 'African Sovereign AI Guardians',
    path: '/guardians',
    icon: Shield,
  },
  {
    label: 'MoScripts (.ms) Specification',
    sublabel: 'Bounded Runtime & SANKOFA Seal',
    path: '/moscripts',
    icon: Code2,
  },
  {
    label: 'Docs & Principles',
    sublabel: 'CAMA Charter & P01–P06 Principle Papers',
    path: '/docs',
    icon: FileText,
  },
  {
    label: 'The Grid',
    sublabel: 'Decentralized Multi-Model Mesh Terminal',
    path: THE_GRID_REDIRECT_URL,
    icon: Cpu,
    isExternal: true,
  },
];

const Navbar: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUniverseOpen, setIsUniverseOpen] = useState(false);
  const [isMobileUniverseOpen, setIsMobileUniverseOpen] = useState(true);
  const universeRef = useRef<HTMLDivElement>(null);
  
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [locale, setLocale] = useState<Locale>(() => {
    try {
      const saved = localStorage.getItem('mostar.locale');
      if (saved === 'en' || saved === 'sw' || saved === 'ibb') return saved;
    } catch {
      /* localStorage not available */
    }
    return 'ibb';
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

  // Close universe dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (universeRef.current && !universeRef.current.contains(event.target as Node)) {
        setIsUniverseOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsUniverseOpen(false);
  }, [location.pathname]);

  const handleSignOut = async () => {
    await signOut();
    toast.success('Signed out successfully');
    navigate('/');
  };

  const isUniverseActive = ['/universe', '/guardians', '/docs', '/technologies', '/moscripts'].includes(location.pathname);

  const branchedMenuItems: MenuItem[] = [
    {
      label: 'Sovereign Universe',
      children: [
        { value: '/universe', label: '11 Realms & Cosmology', icon: Globe },
        { value: '/guardians', label: 'The 11 Guardians', icon: Shield },
        { value: '/moscripts', label: 'MoScripts (.ms) Spec', icon: Code2, badge: 'Spec' },
        { value: '/docs', label: 'Docs & Principles', icon: FileText },
      ],
    },
    {
      label: 'Architecture & Mesh',
      children: [
        { value: '/technologies', label: 'MoStar Technologies', icon: Cpu },
        { value: '/#grid-architecture', label: 'Grid Architecture', icon: Network },
        { value: THE_GRID_REDIRECT_URL, label: 'Multi-Model Mesh', icon: Zap, isExternal: true },
      ],
    },
    {
      label: 'Circle & Governance',
      children: [
        { value: '/roadmap', label: 'Roadmap & Next', icon: Navigation },
        { value: '/about', label: 'Mission & Vision', icon: Info },
        { value: '/join', label: 'Join Circle', icon: Users },
      ],
    },
  ];

  const handleSelectBranchedMenu = (value: string, item: MenuItem) => {
    setIsUniverseOpen(false);
    setIsMobileMenuOpen(false);
    if (item.isExternal) {
      window.open(value, '_blank');
    } else if (value.includes('#')) {
      const [path, hash] = value.split('#');
      if (location.pathname !== path && path !== '') {
        navigate(value);
      } else {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        } else {
          navigate(value);
        }
      }
    } else {
      navigate(value);
    }
  };

  // Transparent custom nav icon button styling (no background container box)
  const iconBtn = "p-1.5 flex items-center justify-center transition-all duration-200 cursor-pointer opacity-45 hover:opacity-100 hover:scale-110 active:scale-95 bg-transparent border-0 rounded-none shadow-none hover:drop-shadow-[0_0_8px_rgba(56,189,248,0.5)]";
  const iconBtnActive = "p-1.5 flex items-center justify-center transition-all duration-200 cursor-pointer opacity-100 scale-110 active:scale-95 bg-transparent border-0 rounded-none shadow-none filter drop-shadow-[0_0_12px_rgba(250,204,21,0.85)]";

  // Mobile drawer button styling
  const mobilePill = "inline-flex items-center gap-2.5 px-4 py-2 rounded-full font-mono text-xs uppercase tracking-wider font-bold transition-colors bg-[#141E30]/75 hover:bg-[#141E30]/90 text-[#CBD5E1] hover:text-white border border-[#35577D]/45 backdrop-blur-xl";
  const mobilePillActive = "inline-flex items-center gap-2.5 px-4 py-2 rounded-full font-mono text-xs uppercase tracking-wider font-bold transition-colors bg-gradient-to-r from-[#141E30] to-[#35577D] text-white border border-[#35577D] backdrop-blur-xl shadow-[0_4px_20px_rgba(53,87,125,0.45)]";

  return (
    <header className="fixed top-0 left-0 w-full z-50 transition-all duration-300 py-3 sm:py-4 pointer-events-auto bg-transparent">
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
        {/* Left: Brand Emblem / Tag Badge & Language Switcher */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <Link to="/" className="flex items-center group">
            <span className="inline-block px-3.5 py-1.5 rounded-full font-mono font-bold text-[10px] sm:text-[11px] tracking-[2px] uppercase bg-[#141E30]/75 text-[#CBD5E1] group-hover:text-white border border-[#35577D]/45 group-hover:border-[#35577D]/85 shadow-[0_2px_8px_rgba(15,32,39,0.5)] backdrop-blur-xl transition-all">
              {t.hero.tag}
            </span>
          </Link>

          {/* Language Switcher */}
          <div className="flex items-center gap-1 bg-[#141E30]/85 backdrop-blur-xl border border-[#35577D]/45 rounded-full px-1.5 sm:px-2 py-1 text-xs font-mono shadow-[0_4px_16px_rgba(15,32,39,0.5)]">
            {(['ibb', 'en', 'sw'] as Locale[]).map((lang) => (
              <button
                key={lang}
                onClick={() => handleLocaleChange(lang)}
                className={`px-2 py-0.5 rounded-full transition-all uppercase text-[10px] sm:text-[11px] font-mono font-bold cursor-pointer ${
                  locale === lang
                    ? 'bg-gradient-to-r from-[#141E30] to-[#35577D] text-white border border-[#35577D]/80 shadow-sm'
                    : 'text-[#94A3B8] hover:text-white'
                }`}
                aria-label={`Switch to ${lang.toUpperCase()}`}
              >
                {lang === 'ibb' ? 'IBB' : lang.toUpperCase()}
              </button>
            ))}
          </div>

          {/* Global Search Command Palette Trigger Button */}
          <button
            onClick={() => window.dispatchEvent(new CustomEvent('mostar:open-command-palette'))}
            className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#141E30]/85 hover:bg-[#141E30] text-[#CBD5E1] hover:text-white border border-[#35577D]/45 hover:border-[#38BDF8]/60 text-xs font-mono backdrop-blur-xl shadow-[0_4px_16px_rgba(15,32,39,0.5)] transition-all cursor-pointer group"
            aria-label="Open Global Search Command Palette (Ctrl+K)"
          >
            <Search className="w-3.5 h-3.5 text-[#38BDF8] group-hover:scale-110 transition-transform" />
            <span className="hidden sm:inline text-[11px] font-bold">Search</span>
            <kbd className="px-1.5 py-0.2 rounded text-[9px] bg-[#0c1522] border border-[#35577D]/50 text-[#CBD5E1] font-mono ml-0.5">
              ⌘K
            </kbd>
          </button>
        </div>

        {/* Desktop Navigation: 4 Clean Labeled Links */}
        <nav className="hidden lg:flex items-center justify-end space-x-2 xl:space-x-3 ml-auto">
          {/* 1. Universe (with BranchedMenu dropdown) */}
          <div className="relative" ref={universeRef}>
            <button
              onClick={() => setIsUniverseOpen(!isUniverseOpen)}
              onMouseEnter={() => setIsUniverseOpen(true)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full font-mono text-xs font-semibold transition-all cursor-pointer ${
                isUniverseActive || isUniverseOpen
                  ? 'bg-[#35577D]/50 text-white border border-[#38BDF8]/60 shadow-[0_0_12px_rgba(56,189,248,0.4)]'
                  : 'text-[#CBD5E1] hover:text-white hover:bg-[#141E30]/60'
              }`}
              aria-label="Universe Menu"
            >
              <G12MonadGold size={18} />
              <span>Universe</span>
              <ChevronDown className={`w-3 h-3 transition-transform ${isUniverseOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* Floating Branch Lines under Universe button */}
            {isUniverseOpen && (
              <div 
                onMouseLeave={() => setIsUniverseOpen(false)}
                className="absolute top-full right-0 mt-1.5 w-[270px] z-50 animate-in fade-in slide-in-from-top-1 duration-200 pointer-events-auto"
              >
                <BranchedMenu
                  items={branchedMenuItems}
                  defaultOpen={[0, 1]}
                  defaultActive={location.pathname}
                  onSelect={handleSelectBranchedMenu}
                  color="#f1f5f9"
                  accentColor="#38bdf8"
                  lineColor="#38bdf8"
                  width={265}
                  rowHeight={32}
                  indent={32}
                  trunk={18}
                  radius={10}
                  lineWidth={1.75}
                  fontSize={12}
                  drawDuration={350}
                  foldDuration={250}
                />
              </div>
            )}
          </div>

          {/* 2. Roadmap */}
          <Link
            to="/roadmap"
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full font-mono text-xs font-semibold transition-all ${
              location.pathname === '/roadmap' || location.pathname === '/next'
                ? 'bg-[#35577D]/50 text-white border border-[#38BDF8]/60 shadow-[0_0_12px_rgba(56,189,248,0.4)]'
                : 'text-[#CBD5E1] hover:text-white hover:bg-[#141E30]/60'
            }`}
          >
            <Ms3TriangleDown size={18} />
            <span>Roadmap</span>
          </Link>

          {/* 3. About */}
          <Link
            to="/about"
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full font-mono text-xs font-semibold transition-all ${
              location.pathname === '/about'
                ? 'bg-[#35577D]/50 text-white border border-[#38BDF8]/60 shadow-[0_0_12px_rgba(56,189,248,0.4)]'
                : 'text-[#CBD5E1] hover:text-white hover:bg-[#141E30]/60'
            }`}
          >
            <G14TriangleBlack size={18} />
            <span>About</span>
          </Link>

          {/* 4. Join Circle */}
          <Link
            to="/join"
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full font-mono text-xs font-semibold transition-all ${
              location.pathname === '/join'
                ? 'bg-[#35577D]/50 text-white border border-[#38BDF8]/60 shadow-[0_0_12px_rgba(56,189,248,0.4)]'
                : 'text-[#CBD5E1] hover:text-white hover:bg-[#141E30]/60'
            }`}
          >
            <Ms5LinkedSquares size={18} />
            <span>Join Circle</span>
          </Link>

          {/* Auth State Control */}
          <div className="flex items-center pl-1">
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full font-mono text-xs font-semibold text-[#CBD5E1] hover:text-white hover:bg-[#141E30]/60 transition-all cursor-pointer"
                    aria-label="Account Menu"
                  >
                    <Ms6MonadWhite size={18} />
                    <span className="truncate max-w-[100px]">{user.email?.split('@')[0]}</span>
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="bg-[#0F2027]/95 backdrop-blur-2xl border border-[#35577D]/50">
                  <div className="px-3 py-1.5 text-[11px] font-mono text-[#94A3B8] border-b border-[#35577D]/30 truncate max-w-[200px]">
                    {user.email}
                  </div>
                  <DropdownMenuItem onClick={handleSignOut} className="text-[#CBD5E1] hover:text-white hover:bg-[#141E30] cursor-pointer font-mono text-xs">
                    <LogOut className="h-3.5 w-3.5 mr-2" />
                    Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link
                to="/auth"
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full font-mono text-xs font-semibold transition-all ${
                  location.pathname === '/auth'
                    ? 'bg-gradient-to-r from-[#141E30] to-[#35577D] text-white border border-[#35577D]'
                    : 'text-[#CBD5E1] hover:text-white hover:bg-[#141E30]/60'
                }`}
              >
                <Ms6MonadWhite size={18} />
                <span>Sign In</span>
              </Link>
            )}
          </div>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="lg:hidden p-2 rounded-full bg-[#141E30]/85 backdrop-blur-xl border border-[#35577D]/45 text-[#CBD5E1] hover:bg-[#203A43] hover:text-white transition-colors shadow-lg cursor-pointer"
          aria-label="Toggle mobile menu"
        >
          {isMobileMenuOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden absolute top-full left-0 w-full bg-[#0F2027]/96 backdrop-blur-2xl border-b border-[#35577D]/35 shadow-2xl transition-all duration-300 ease-in-out ${
          isMobileMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none'
        }`}
      >
        <div className="py-5 px-4 flex flex-col space-y-2 max-h-[85vh] overflow-y-auto">
          {/* Search Command Palette Trigger */}
          <button
            onClick={() => {
              setIsMobileMenuOpen(false);
              window.dispatchEvent(new CustomEvent('mostar:open-command-palette'));
            }}
            className={mobilePill}
            aria-label="Open Search Command Palette"
          >
            <Search className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span>Search Palette (Ctrl+K)</span>
          </button>

          {/* Home */}
          <Link
            to="/"
            className={location.pathname === '/' ? mobilePillActive : mobilePill}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <Home className="w-3.5 h-3.5 text-[#93C5FD]" />
            <span>Home</span>
          </Link>

          {/* Grouped MoStar Universe (Accordion) */}
          <div className="rounded-2xl bg-[#141E30]/70 border border-[#35577D]/40 p-3 backdrop-blur-xl">
            <button
              onClick={() => setIsMobileUniverseOpen(!isMobileUniverseOpen)}
              className="w-full flex items-center justify-between text-xs font-mono font-bold uppercase tracking-wider text-[#93C5FD] py-1 cursor-pointer"
            >
              <span className="flex items-center gap-2">
                <Globe className="w-3.5 h-3.5" />
                MoStar Universe
              </span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isMobileUniverseOpen ? 'rotate-180' : ''}`} />
            </button>

            {isMobileUniverseOpen && (
              <div className="mt-2 pt-2 border-t border-[#35577D]/30 overflow-x-auto">
                <BranchedMenu
                  items={branchedMenuItems}
                  defaultOpen={[0, 1]}
                  defaultActive={location.pathname}
                  onSelect={handleSelectBranchedMenu}
                  color="#cbd5e1"
                  accentColor="#38bdf8"
                  lineColor="#35577D"
                  width="100%"
                  rowHeight={36}
                  indent={32}
                  trunk={12}
                  radius={8}
                  lineWidth={1.5}
                  fontSize={12}
                  drawDuration={300}
                  foldDuration={200}
                />
              </div>
            )}
          </div>

          {/* Mission & Vision */}
          <Link
            to="/about#mission"
            className={mobilePill}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <Compass className="w-3.5 h-3.5 text-[#93C5FD]" />
            <span>Mission & Vision</span>
          </Link>

          {/* Roadmap */}
          <Link
            to="/roadmap"
            className={location.pathname === '/roadmap' || location.pathname === '/next' ? mobilePillActive : mobilePill}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <Navigation className="w-3.5 h-3.5 text-[#93C5FD]" />
            <span>Roadmap</span>
          </Link>

          {/* About */}
          <Link
            to="/about"
            className={location.pathname === '/about' ? mobilePillActive : mobilePill}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <Info className="w-3.5 h-3.5 text-[#93C5FD]" />
            <span>About</span>
          </Link>

          {/* Join */}
          <Link
            to="/join"
            className={location.pathname === '/join' ? mobilePillActive : mobilePill}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <Users className="w-3.5 h-3.5 text-[#93C5FD]" />
            <span>Join Circle</span>
          </Link>

          {/* Auth */}
          {user ? (
            <div className="pt-2 flex items-center justify-between">
              <div className="text-white font-mono text-xs flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#141E30]/90 border border-[#35577D]/45">
                <User className="h-3.5 w-3.5 text-[#93C5FD]" />
                {user.email?.split('@')[0]}
              </div>
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  handleSignOut();
                }}
                className="text-[#CBD5E1] hover:text-white px-3 py-1.5 rounded-full font-mono text-xs border border-[#35577D]/40 transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
                Sign Out
              </button>
            </div>
          ) : (
            <Link
              to="/auth"
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#141E30] to-[#35577D] text-white border border-[#35577D] font-mono text-xs uppercase tracking-wider font-bold shadow-lg"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <LogIn className="w-3.5 h-3.5" />
              Sign In
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
