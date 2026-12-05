
import React from 'react';
import { Activity, Network, Shield, Brain, Terminal, Zap } from 'lucide-react';
import { toast } from 'sonner';

interface HubTabsProps {
  activeTab: string;
  handleTabChange: (tab: string) => void;
}

const HubTabs: React.FC<HubTabsProps> = ({ activeTab, handleTabChange }) => {
  // === Updated Tabs reflecting MoStar Grid subsystems ===
  const tabs = [
    { 
      id: 'overview', 
      label: 'Grid Overview', 
      description: 'Unified system view — Overlord coordination across all agents.',
      icon: <Activity className="h-4 w-4" /> 
    },
    { 
      id: 'network', 
      label: 'Network Grid', 
      description: 'Map of AI nodes, inter-agent connections, and live data bridges.',
      icon: <Network className="h-4 w-4" /> 
    },
    { 
      id: 'security', 
      label: 'Security & Justice', 
      description: 'Threat neutralization, ethical verdicts, and system integrity logs.',
      icon: <Shield className="h-4 w-4" /> 
    },
    { 
      id: 'analytics', 
      label: 'Analytics & Doctrine', 
      description: 'AI cognition metrics, data fusion insights, and Clear Flame doctrine syncs.',
      icon: <Brain className="h-4 w-4" /> 
    },
    { 
      id: 'command', 
      label: 'Command Matrix', 
      description: 'Direct control and operational dispatch — Overlord supervision protocols.',
      icon: <Terminal className="h-4 w-4" /> 
    },
  ];

  const onTabChange = (tab: string) => {
    const selectedTab = tabs.find(t => t.id === tab);
    handleTabChange(tab);

    toast(`${selectedTab?.label} activated`, {
      description: selectedTab?.description,
      icon: <Zap className="h-5 w-5 text-mostar-cyan" />,
      style: { background: 'rgba(10,14,23,0.9)', border: '1px solid rgba(0,255,255,0.2)', color: '#00ffff' },
    });
  };

  return (
    <div className="flex flex-wrap mb-6 border-b border-[#35577D]/40 pb-4">
      {tabs.map((tab) => (
        <button 
          key={tab.id}
          onClick={() => onTabChange(tab.id)} 
          className={`px-4 py-2 mr-2 mb-2 rounded-xl font-mono text-sm font-semibold transition-all cursor-pointer border ${
            activeTab === tab.id
              ? 'bg-gradient-to-r from-[#141E30] to-[#35577D] text-white border-[#38BDF8] shadow-[0_0_15px_rgba(56,189,248,0.25)]'
              : 'bg-[#0F2027]/70 text-[#93C5FD]/80 hover:text-white border-[#35577D]/40 hover:bg-[#141E30]/60'
          }`}
        >
          <span className="flex items-center gap-2">
            {tab.icon}
            {tab.label}
          </span>
        </button>
      ))}
    </div>
  );
};

export default HubTabs;
