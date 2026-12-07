import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  Globe,
  FileText,
  BookOpen,
  Zap,
  ExternalLink,
  X,
  Layers,
  Info,
  Users,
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
} from '@/components/ui/command';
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
  // ── Pages & Sections ──
  {
    id: 'nav-home',
    title: 'MoStar Home',
    description: 'Governed network of intelligence systems rooted in African knowledge',
    category: 'Pages',
    path: '/',
    badge: 'HOME',
    icon: Globe,
  },
  {
    id: 'nav-layers',
    title: '5 Core Intelligence Layers',
    description: 'Reasoning Core, Geospatial Intelligence, Truth Engine 3.0, Knowledge Substrate, Agents',
    category: 'Technologies',
    path: '/#layers',
    badge: 'LAYERS',
    icon: Layers,
  },
  {
    id: 'nav-mission',
    title: 'The Mission',
    description: 'A Resilient Africa. A Smarter World.',
    category: 'Pages',
    path: '/#mission',
    badge: 'ABOUT',
    icon: Info,
  },
  {
    id: 'nav-built-for',
    title: 'Who We Build For',
    description: 'Institutional, scientific, community, and sovereign entities across Africa',
    category: 'Pages',
    path: '/#who-we-build-for',
    badge: 'AUDIENCE',
    icon: Users,
  },
  {
    id: 'nav-principles',
    title: 'All Principle Papers',
    description: 'Operational boundaries, verifiable claims, guarantees, and audit checks',
    category: 'Documentation',
    path: '/docs/principles',
    badge: 'PAPERS',
    icon: BookOpen,
  },
  {
    id: 'nav-grid',
    title: 'Enter the Grid',
    description: 'Open the sovereign MoStar Grid workspace',
    category: 'Pages',
    path: THE_GRID_REDIRECT_URL,
    badge: 'EXTERNAL',
    icon: Zap,
    isExternal: true,
  },

  // ── Principle Papers (/docs/principles/:slug) ──
  ...PRINCIPLES.map((p) => ({
    id: `doc-${p.slug}`,
    title: p.title,
    description: p.claim || p.abstract,
    category: 'Documentation' as const,
    path: `/docs/principles/${p.slug}`,
    badge: `${p.id} · v${p.version}`,
    icon: FileText,
  })),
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
