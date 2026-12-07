import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Globe, Shield, Cpu, Compass, X, Network } from 'lucide-react';
import { Link } from 'react-router-dom';

interface TreeGroup {
  id: string;
  title: string;
  badge: string;
  color: string;
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  children: { label: string; path: string; note?: string }[];
}

const TREE_DATA: TreeGroup[] = [
  {
    id: 'realms',
    title: 'Governed Realms',
    badge: 'COSMOLOGY',
    color: '#facc15',
    icon: Globe,
    children: [
      { label: 'The Core Citadel', path: '/universe#the-core' },
      { label: 'Sovereign Pass', path: '/universe#sovereign-pass' },
      { label: 'Africa Renaissance', path: '/universe#africa-renaissance' },
      { label: 'The Adjudication Realm', path: '/universe#adjudication' },
    ],
  },
  {
    id: 'systems',
    title: 'System Architecture',
    badge: 'GRID SUBSTRATE',
    color: '#38bdf8',
    icon: Cpu,
    children: [
      { label: 'The MoStar Grid (Knowledge-Graph Memory)', path: '/technologies#mogrid' },
      { label: 'MoStar Native (In Training)', path: '/technologies#mostar-native', note: 'In Training' },
      { label: 'Sentinel Watchtower', path: '/technologies#sentinel' },
      { label: 'DeepCAL Logistics Suite', path: '/technologies#deepcal' },
      { label: 'FlameBorn (Planned)', path: '/technologies#flameborn', note: 'Planned' },
    ],
  },
  {
    id: 'governance',
    title: 'Governance & Covenant',
    badge: 'CAMA 2020',
    color: '#34d399',
    icon: Shield,
    children: [
      { label: 'CAMA Charter & P01–P06 Principles', path: '/docs' },
      { label: 'Mo & Covenant Architecture', path: '/docs#covenant', note: 'Governance' },
      { label: 'Memory Provenance (Revision, Not Deletion)', path: '/docs#memory' },
    ],
  },
];

export const RightKnowledgeTree: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [openGroupId, setOpenGroupId] = useState<string | null>(null);

  const toggleGroup = (id: string) => {
    setOpenGroupId((prev) => (prev === id ? null : id));
  };

  return (
    <>
      {/* Small floating toggle button (Entry State: Tree closed by default) */}
      <div className="fixed left-4 top-24 sm:top-28 z-40 pointer-events-auto">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#141E30]/90 border border-[#35577D]/60 hover:border-[#38BDF8]/80 text-[#CBD5E1] hover:text-white text-xs font-mono shadow-[0_4px_20px_rgba(15,32,39,0.7)] backdrop-blur-xl transition-all cursor-pointer group"
          aria-label="Toggle Knowledge Tree Panel"
        >
          <Compass className="w-3.5 h-3.5 text-yellow-400 group-hover:rotate-45 transition-transform duration-300" />
          <span className="font-bold tracking-wider">Knowledge Tree</span>
          <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-[#0c1522] border border-[#35577D]/50 text-[#38BDF8] ml-0.5">
            {isOpen ? 'Close ✕' : 'View ✦'}
          </span>
        </button>
      </div>

      {/* Drawer / Overlay Panel (Renders when user opens the toggle) */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop Scrim */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 pointer-events-auto"
            />

            {/* Tree Drawer Card */}
            <motion.div
              initial={{ opacity: 0, x: -20, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -20, scale: 0.95 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="fixed left-4 top-36 sm:top-40 z-50 w-[300px] sm:w-[340px] max-h-[75vh] flex flex-col p-4 rounded-2xl bg-[#0c1522]/98 border border-[#35577D]/70 shadow-[0_20px_60px_rgba(12,21,34,0.95)] backdrop-blur-2xl pointer-events-auto text-white overflow-hidden"
            >
              {/* Header Bar */}
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#35577D]/40 text-xs font-mono">
                <span className="text-[#38BDF8] font-bold tracking-wider flex items-center gap-2 uppercase">
                  <Network className="w-4 h-4 text-yellow-400" />
                  Grid Knowledge Tree
                </span>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1 rounded-lg bg-[#141E30] hover:bg-[#35577D]/40 text-[#CBD5E1] hover:text-white transition-colors cursor-pointer"
                  aria-label="Close Knowledge Tree"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Accordion Group List (One open at a time, collapsed by default) */}
              <div className="space-y-2 overflow-y-auto pr-1">
                {TREE_DATA.map((group) => {
                  const IconComp = group.icon;
                  const isGroupOpen = openGroupId === group.id;

                  return (
                    <div
                      key={group.id}
                      className="rounded-xl bg-[#141E30]/80 border border-[#35577D]/45 overflow-hidden transition-all"
                    >
                      <button
                        onClick={() => toggleGroup(group.id)}
                        className="w-full p-2.5 flex items-center justify-between text-left hover:bg-[#35577D]/30 transition-colors cursor-pointer"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <IconComp className="w-4 h-4 shrink-0" style={{ color: group.color }} />
                          <span className="text-xs font-display font-bold text-white tracking-wide leading-snug">
                            {group.title}
                          </span>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <span
                            className="text-[9px] font-mono px-1.5 py-0.5 rounded font-bold uppercase tracking-wider"
                            style={{
                              backgroundColor: `${group.color}18`,
                              color: group.color,
                              border: `1px solid ${group.color}40`,
                            }}
                          >
                            {group.badge}
                          </span>
                          <ChevronRight
                            className={`w-3.5 h-3.5 text-[#93C5FD] transition-transform duration-200 ${
                              isGroupOpen ? 'rotate-90' : ''
                            }`}
                          />
                        </div>
                      </button>

                      {/* Sub-items list: Clean single lines without grey description text */}
                      <AnimatePresence>
                        {isGroupOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="px-3 pb-2.5 pt-1.5 border-t border-[#35577D]/30 space-y-1 bg-[#080d1a]/80"
                          >
                            {group.children.map((child, idx) => (
                              <Link
                                key={idx}
                                to={child.path}
                                onClick={() => setIsOpen(false)}
                                className="group/item flex items-center justify-between gap-2 p-1.5 rounded-lg hover:bg-[#35577D]/40 transition-colors text-xs font-mono"
                              >
                                <div className="flex items-center gap-2 min-w-0">
                                  <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8] shrink-0 group-hover/item:scale-125 transition-transform" />
                                  <span className="text-[11px] font-medium text-slate-200 group-hover/item:text-yellow-300 transition-colors leading-snug">
                                    {child.label}
                                  </span>
                                </div>
                                {child.note && (
                                  <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-[#141E30] text-amber-300 border border-amber-400/30 shrink-0">
                                    {child.note}
                                  </span>
                                )}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>

              {/* Panel Footer */}
              <div className="pt-3 mt-3 border-t border-[#35577D]/40 flex items-center justify-between text-[10px] font-mono text-[#94A3B8]">
                <span>MoStar Knowledge Substrate</span>
                <Link
                  to="/universe"
                  onClick={() => setIsOpen(false)}
                  className="text-[#38BDF8] hover:text-white font-bold transition-colors"
                >
                  All Realms →
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default RightKnowledgeTree;
