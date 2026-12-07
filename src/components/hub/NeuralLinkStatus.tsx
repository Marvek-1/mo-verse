import React from 'react';
import { Activity, Zap, Radio } from 'lucide-react';

interface NeuralLink {
  id: string;
  source: string;
  target: string;
  bandwidth: number;
  latency: number;
  status: 'active' | 'degraded' | 'offline';
}

const NeuralLinkStatus: React.FC = () => {
  const links: NeuralLink[] = [
    { id: '1', source: 'Mo', target: 'Code Conduit', bandwidth: 0, latency: 0, status: 'active' },
    { id: '2', source: 'Code Conduit', target: 'Chronicles', bandwidth: 0, latency: 0, status: 'active' },
    { id: '3', source: 'Oracle', target: 'Human Sign-Off', bandwidth: 0, latency: 0, status: 'active' },
    { id: '4', source: 'Woo-Tak', target: 'Advisory Gate', bandwidth: 0, latency: 0, status: 'active' },
  ];

  return (
    <div className="bg-black/40 backdrop-blur-sm rounded-lg border border-cyan-500/30 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-cyan-400 flex items-center gap-2">
          <Radio className="w-5 h-5" />
          Governance Link Overview
        </h3>
        <span className="text-xs font-mono text-gray-300 uppercase">Pilot</span>
      </div>

      <div className="space-y-3">
        {links.map((link) => (
          <div
            key={link.id}
            className="bg-black/60 rounded-lg p-4 border border-cyan-500/20 hover:border-cyan-500/40 transition-all"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-cyan-400" />
                <span className="text-white font-medium">
                  {link.source} → {link.target}
                </span>
              </div>
              <span className="text-xs font-mono uppercase text-cyan-400">
                PILOT
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-4 border-t border-cyan-500/20 flex items-center justify-between text-xs text-gray-400 font-mono">
        <span className="flex items-center gap-1.5">
          <Activity className="w-3.5 h-3.5 text-cyan-400" />
          Answers show their sources
        </span>
        <span>Human sign-off required</span>
      </div>
    </div>
  );
};

export default NeuralLinkStatus;
