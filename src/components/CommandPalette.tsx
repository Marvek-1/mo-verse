import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  Globe,
  Shield,
  FileText,
  Cpu,
  Compass,
  Sparkles,
  BookOpen,
  Scale,
  Brain,
  Zap,
  Activity,
  ExternalLink,
  X,
  Layers,
  Flame,
  Satellite,
  Package,
  Navigation,
  Info,
  Users,
  Code2
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import {
  Command,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandShortcut,
} from '@/components/ui/command';
import { GUARDIANS_REGISTRY } from '@/data/guardiansRegistry';
import { PRINCIPLES } from '@/data/principles';
import { THE_GRID_REDIRECT_URL } from '@/config/navigation';

export interface CommandPaletteItem {
  id: string;
  title: string;
  description: string;
  category: 'Pages' | 'Guardians' | 'Technologies' | 'Documentation' | 'Realms';
  path: string;
  badge?: string;
  icon: React.ComponentType<{ className?: string }>;
  isExternal?: boolean;
}

const COMMAND_ITEMS: CommandPaletteItem[] = [
  // ── Pages & Navigation ──
  {
    id: 'nav-home',
    title: 'MoStar Universe Entrance',
    description: 'Central emblem, living intelligence chamber, and governed AI introduction',
    category: 'Pages',
    path: '/',
    badge: 'ENTRANCE',
    icon: Globe,
  },
  {
    id: 'nav-universe',
    title: 'The Universe & Realms',
    description: 'Celestial cosmology, sovereign realms, and architectural domains',
    category: 'Pages',
    path: '/universe',
    badge: 'COSMOLOGY',
    icon: Compass,
  },
  {
    id: 'nav-guardians',
    title: 'The Guardians Registry',
    description: 'African sovereign AI guardians roster and roles',
    category: 'Pages',
    path: '/guardians',
    badge: 'GUARDIANS',
    icon: Shield,
  },
  {
    id: 'nav-moscripts',
    title: 'MoScripts (.ms) Specification',
    description: 'Verifiable runtime language, SANKOFA seal, and bounded execution rules',
    category: 'Pages',
    path: '/moscripts',
    badge: 'RUNTIME',
    icon: Code2,
  },
  {
    id: 'nav-agents',
    title: 'MoStar Agents Roster',
    description: 'Canonical agent roles and decision governance bounds',
    category: 'Pages',
    path: '/agents',
    badge: 'AGENTS',
    icon: Brain,
  },
  {
    id: 'nav-technologies',
    title: 'Cognitive Infrastructure Vault',
    description: 'Pilot systems matrix, MoStar Native, DeepCAL, Sentinel, RAD-X-FLB, and AfroTrack',
    category: 'Pages',
    path: '/technologies',
    badge: 'VAULT',
    icon: Cpu,
  },
  {
    id: 'nav-docs',
    title: 'Docs & Principle Papers',
    description: 'CAMA statutory charter, Ubuntu gates, and P01–P06 principle papers',
    category: 'Pages',
    path: '/docs',
    badge: 'CHARTER',
    icon: FileText,
  },
  {
    id: 'nav-roadmap',
    title: 'Spatial Evolution Roadmap',
    description: 'Sequential horizons 2025 – 2026+ across the MoStar Grid',
    category: 'Pages',
    path: '/roadmap',
    badge: 'ROADMAP',
    icon: Navigation,
  },
  {
    id: 'nav-about',
    title: 'About MoStar & Covenant',
    description: 'Mission, vision, CAMA 2020 legal charter, and governance ethics',
    category: 'Pages',
    path: '/about',
    badge: 'IDENTITY',
    icon: Info,
  },
  {
    id: 'nav-join',
    title: 'Join Sovereign Circle',
    description: 'Developers, researchers, funders, and language keepers onboarding',
    category: 'Pages',
    path: '/join',
    badge: 'CIRCLE',
    icon: Users,
  },
  {
    id: 'nav-grid',
    title: 'The MoStar Grid',
    description: 'Sovereign intelligence substrate for human-governed execution',
    category: 'Pages',
    path: THE_GRID_REDIRECT_URL,
    badge: 'GRID',
    icon: Zap,
    isExternal: true,
  },

  // ── Guardians (names and roles only) ──
  ...GUARDIANS_REGISTRY.map((g) => ({
    id: `guardian-${g.slug}`,
    title: g.name,
    description: g.role,
    category: 'Guardians' as const,
    path: `/agent/${g.slug}`,
    icon: Shield,
  })),

  // ── Technologies ──
  {
    id: 'tech-mostar-native',
    title: 'MoStar Native',
    description: 'Our first foundation AI model, trained from scratch on strictly governed African-language and knowledge resources, with Ibibio as a priority language.',
    category: 'Technologies',
    path: '/technologies#mostar-native',
    badge: 'IN TRAINING',
    icon: Cpu,
  },
  {
    id: 'tech-sentinel',
    title: 'Sentinel Watchtower',
    description: 'Multi-channel disease signal intelligence & verification gates (prototype, human review)',
    category: 'Technologies',
    path: '/technologies#sentinel',
    badge: 'PILOT',
    icon: Satellite,
  },
  {
    id: 'tech-deepcal',
    title: 'DeepCAL Logistics Suite',
    description: 'Neuro-symbolic logistics engine: N-AHP, N-TOPSIS, and Grey Theory',
    category: 'Technologies',
    path: '/technologies#deepcal',
    badge: 'PILOT',
    icon: Brain,
  },
  {
    id: 'tech-afrotrack',
    title: 'AfroTrack Logistics',
    description: 'Ground-truth logistics pulse via RFID/QR code tracking designed for Africa',
    category: 'Technologies',
    path: '/technologies#afrotrack',
    badge: 'PILOT',
    icon: Package,
  },
  {
    id: 'tech-flameborn',
    title: 'FlameBorn Layer',
    description: 'Planned community health recognition and FLB layer',
    category: 'Technologies',
    path: '/technologies#flameborn',
    badge: 'PLANNED',
    icon: Flame,
  },
  {
    id: 'tech-radx',
    title: 'RAD-X-FLB',
    description: 'Root-cause disease surveillance & sensor fusion with SANKOFA protocol',
    category: 'Technologies',
    path: '/technologies#radxflb',
    badge: 'PILOT',
    icon: Activity,
  },
  {
    id: 'tech-mogrid',
    title: 'MoStar Grid Substrate',
    description: 'Knowledge-graph memory connecting signal records & Ibibio language resources',
    category: 'Technologies',
    path: '/technologies#mogrid',
    badge: 'PILOT',
    icon: Globe,
  },
  {
    id: 'tech-truthengine',
    title: 'TruthEngine 3.0',
    description: 'Multi-model synthesis verifying claims through Ubuntu validation gates',
    category: 'Technologies',
    path: '/technologies#truthengine',
    badge: 'PILOT',
    icon: Scale,
  },
  {
    id: 'tech-mntrk',
    title: 'MNTRK Vector Detection',
    description: 'Computer vision rodent surveillance with SANKOFA root-cause protocol',
    category: 'Technologies',
    path: '/technologies#mntrk',
    badge: 'PILOT',
    icon: Layers,
  },

  // ── Documentation & Principles ──
  ...PRINCIPLES.map((p) => ({
    id: `doc-${p.slug}`,
    title: p.title,
    description: p.claim || p.abstract,
    category: 'Documentation' as const,
    path: `/docs/principles/${p.slug}`,
    badge: p.version ? `v${p.version}` : 'PAPER',
    icon: FileText,
  })),

  // ── Celestial Realms ──
  {
    id: 'realm-01',
    title: 'Realm 01 · The Source',
    description: 'Uncreated Intelligence Substrate & African epistemological foundations',
    category: 'Realms',
    path: '/universe#the-source',
    badge: 'REALM 01',
    icon: Compass,
  },
  {
    id: 'realm-02',
    title: 'Realm 02 · Sovereign Pass',
    description: 'Identity & Border Protection with sovereign data boundaries',
    category: 'Realms',
    path: '/universe#sovereign-pass',
    badge: 'REALM 02',
    icon: Shield,
  },
  {
    id: 'realm-03',
    title: 'Realm 03 · Core Citadel',
    description: 'Mo & Covenant Decision Core enforcing Ubuntu coherence',
    category: 'Realms',
    path: '/universe#core-citadel',
    badge: 'REALM 03',
    icon: Brain,
  },
  {
    id: 'realm-04',
    title: 'Realm 04 · Africa Renaissance',
    description: 'Native Epistemologies & Ibibio language layer integration',
    category: 'Realms',
    path: '/universe#africa-renaissance',
    badge: 'REALM 04',
    icon: Globe,
  },
  {
    id: 'realm-05',
    title: 'Realm 05 · The Oracle',
    description: 'Truth & Verification Engine with source-linked citation lookups',
    category: 'Realms',
    path: '/universe#the-oracle',
    badge: 'REALM 05',
    icon: Sparkles,
  },
  {
    id: 'realm-06',
    title: 'Realm 06 · The Adjudication Realm',
    description: 'Forensic Audit & Memory ensuring every decision and revision is recorded',
    category: 'Realms',
    path: '/universe#adjudication',
    badge: 'REALM 06',
    icon: Scale,
  },
  {
    id: 'realm-07',
    title: 'Realm 07 · Memory Archives',
    description: 'Append-Only Historical Ledger & provenance metadata',
    category: 'Realms',
    path: '/universe#memory-archives',
    badge: 'REALM 07',
    icon: BookOpen,
  },
  {
    id: 'realm-08',
    title: 'Realm 08 · Restoration',
    description: 'System Coherence & Alignment through human-reviewed corrections',
    category: 'Realms',
    path: '/universe#restoration',
    badge: 'REALM 08',
    icon: Activity,
  },
  {
    id: 'realm-09',
    title: 'Realm 09 · Health & Life',
    description: 'Biosurveillance & Epidemic Defense with supply chain prepositioning',
    category: 'Realms',
    path: '/universe#health-life',
    badge: 'REALM 09',
    icon: Satellite,
  },
  {
    id: 'realm-10',
    title: 'Realm 10 · People & Community',
    description: 'Human Decision Authority ensuring human sign-off across operations',
    category: 'Realms',
    path: '/universe#people-community',
    badge: 'REALM 10',
    icon: Users,
  },
  {
    id: 'realm-11',
    title: 'Realm 11 · Real World Gateway',
    description: 'Physical Asset Execution & AfroTrack RFID integration',
    category: 'Realms',
    path: '/universe#real-world-gateway',
    badge: 'REALM 11',
    icon: Zap,
  },
];

export const CommandPalette: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  // Listen for Ctrl+K / Cmd+K and custom event
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    };

    const handleCustomOpen = () => setOpen(true);

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('mostar:open-command-palette', handleCustomOpen);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('mostar:open-command-palette', handleCustomOpen);
    };
  }, []);

  const handleSelect = useCallback(
    (item: CommandPaletteItem) => {
      setOpen(false);
      setSearch('');

      if (item.isExternal) {
        window.open(item.path, '_blank', 'noopener,noreferrer');
        return;
      }

      if (item.path.includes('#')) {
        const [pagePath, hash] = item.path.split('#');
        if (window.location.pathname !== pagePath && pagePath !== '') {
          navigate(item.path);
        } else {
          const el = document.getElementById(hash);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
          } else {
            navigate(item.path);
          }
        }
      } else {
        navigate(item.path);
      }
    },
    [navigate]
  );

  const isMac = typeof window !== 'undefined' && /Mac|iPod|iPhone|iPad/.test(navigator.platform);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogHeader className="sr-only">
        <DialogTitle>MoStar Command Palette</DialogTitle>
        <DialogDescription>
          Search and navigate through pages, guardians, documentation, systems, and celestial realms.
        </DialogDescription>
      </DialogHeader>
      <DialogContent className="p-0 max-w-2xl bg-[#0c1522]/95 border border-[#35577D]/60 shadow-[0_20px_70px_rgba(12,21,34,0.9)] backdrop-blur-2xl overflow-hidden rounded-2xl text-white">
        <Command className="bg-transparent border-0 text-white font-sans">
          {/* Header Input */}
          <div className="flex items-center gap-3 border-b border-[#35577D]/40 px-4 py-3 bg-[#141E30]/70">
            <Search className="h-5 w-5 text-[#38BDF8] shrink-0" />
            <CommandInput
              value={search}
              onValueChange={setSearch}
              placeholder="Search MoStar universe, guardians, docs, systems..."
              className="bg-transparent text-sm text-white placeholder:text-[#94A3B8] focus:outline-none w-full border-0 h-9 font-sans"
            />
            {search ? (
              <button
                onClick={() => setSearch('')}
                className="text-[#94A3B8] hover:text-white transition-colors p-1"
                aria-label="Clear search query"
              >
                <X className="h-4 w-4" />
              </button>
            ) : (
              <kbd className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-mono bg-[#141E30] text-[#CBD5E1] border border-[#35577D]/50 rounded-md shadow-xs">
                {isMac ? '⌘' : 'Ctrl'} K
              </kbd>
            )}
          </div>

          {/* Results List */}
          <CommandList className="max-h-[380px] overflow-y-auto p-2 space-y-2">
            <CommandEmpty className="py-10 text-center text-xs font-mono text-[#94A3B8]">
              No MoStar resources found for &quot;<span className="text-amber-300">{search}</span>&quot;.
            </CommandEmpty>

            {/* Category Groups */}
            {(['Pages', 'Guardians', 'Technologies', 'Documentation', 'Realms'] as const).map(
              (cat) => {
                const groupItems = COMMAND_ITEMS.filter((item) => item.category === cat);
                if (groupItems.length === 0) return null;

                return (
                  <CommandGroup
                    key={cat}
                    heading={cat.toUpperCase()}
                    className="[&_[cmdk-group-heading]]:text-[#38BDF8] [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:font-bold [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-widest [&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-1.5"
                  >
                    {groupItems.map((item) => {
                      const IconComp = item.icon;

                      return (
                        <CommandItem
                          key={item.id}
                          value={`${item.title} ${item.description} ${item.category} ${item.badge || ''}`}
                          onSelect={() => handleSelect(item)}
                          className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl cursor-pointer text-xs transition-colors data-[selected=true]:bg-[#35577D]/35 data-[selected=true]:text-white hover:bg-[#35577D]/30 border border-transparent data-[selected=true]:border-[#35577D]/60"
                        >
                          <div className="flex items-center gap-3 min-w-0 flex-1">
                            <div className="p-2 rounded-lg bg-[#141E30] border border-[#35577D]/45 text-[#38BDF8] shrink-0 flex items-center justify-center">
                              <IconComp className="h-4 w-4" />
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="font-display font-semibold text-white text-sm truncate flex items-center gap-2">
                                <span>{item.title}</span>
                                {item.isExternal && (
                                  <ExternalLink className="h-3 w-3 text-[#94A3B8] shrink-0" />
                                )}
                              </div>
                              <div className="text-[11px] text-[#94A3B8] font-sans truncate">
                                {item.description}
                              </div>
                            </div>
                          </div>

                          {item.badge && (
                            <span className="shrink-0 text-[9px] font-mono px-2 py-0.5 rounded-md bg-[#141E30] border border-[#35577D]/50 text-[#CBD5E1] uppercase font-bold tracking-wider">
                              {item.badge}
                            </span>
                          )}
                        </CommandItem>
                      );
                    })}
                  </CommandGroup>
                );
              }
            )}
          </CommandList>

          {/* Footer Controls */}
          <div className="px-4 py-2.5 border-t border-[#35577D]/40 bg-[#141E30]/90 flex items-center justify-between text-[10px] font-mono text-[#94A3B8]">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1">
                <kbd className="px-1.5 py-0.5 rounded bg-[#0c1522] border border-[#35577D]/40 text-[#CBD5E1]">
                  ↑
                </kbd>
                <kbd className="px-1.5 py-0.5 rounded bg-[#0c1522] border border-[#35577D]/40 text-[#CBD5E1]">
                  ↓
                </kbd>
                <span className="ml-1">Navigate</span>
              </span>
              <span className="flex items-center gap-1">
                <kbd className="px-1.5 py-0.5 rounded bg-[#0c1522] border border-[#35577D]/40 text-[#CBD5E1]">
                  ↵
                </kbd>
                <span className="ml-1">Select</span>
              </span>
            </div>

            <div className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded bg-[#0c1522] border border-[#35577D]/40 text-[#CBD5E1]">
                ESC
              </kbd>
              <span className="ml-1">Close</span>
            </div>
          </div>
        </Command>
      </DialogContent>
    </Dialog>
  );
};

export default CommandPalette;
