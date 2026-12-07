import React from 'react';
import { Globe2, Server, Database, Wifi, Zap } from 'lucide-react';
import { AINode } from '../../../types/ai-hub';
import MapboxGlobe from '../MapboxGlobe';
import NeuralLinkStatus from '../NeuralLinkStatus';

interface NetworkTabProps {
  aiNodes: AINode[];
  isLoadingNodes: boolean;
}

const NetworkTab: React.FC<NetworkTabProps> = ({ aiNodes, isLoadingNodes }) => {
  return (
    <div>
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <div className="p-2 rounded-full bg-mostar-green/10 border border-mostar-green/30">
          <Globe2 className="h-6 w-6 text-mostar-green" />
        </div>
        <div>
          <h3 className="text-xl font-display font-bold text-white">
            Pilot Topology Monitor
          </h3>
          <p className="text-xs text-white/60 font-mono">
            Regional Overview — Designed for use across Africa
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Globe Visualization */}
        <div className="lg:col-span-2 relative">
          <div className="bg-black/30 rounded-lg border border-mostar-green/20 h-[400px] relative overflow-hidden">
            <MapboxGlobe aiNodes={aiNodes} />
            <div className="absolute bottom-4 right-4 text-xs text-white/50 font-mono bg-black/60 px-2 py-1 rounded backdrop-blur-sm">
              Stage: <span className="text-mostar-green">Pilot</span>
            </div>
          </div>
        </div>

        {/* Node List / Status */}
        <div className="lg:col-span-1">
          <h3 className="text-xl font-display font-bold mb-4 text-white">Pilot Directory</h3>
          <div className="bg-black/30 rounded-lg border border-mostar-green/10 h-[400px] overflow-y-auto shadow-inner shadow-mostar-green/10">
            <div className="p-4 border-b border-mostar-green/10 flex items-center justify-between">
              <span className="font-mono text-sm text-white/70">PILOT NODES</span>
            </div>

            <div className="divide-y divide-white/5">
              {isLoadingNodes ? (
                <div className="p-4 text-center text-white/50 font-mono">Loading node data...</div>
              ) : aiNodes.length === 0 ? (
                <div className="p-4 text-center text-white/50 font-mono">No telemetry connected.</div>
              ) : (
                aiNodes.map((node, index) => (
                  <div key={index} className="p-4 hover:bg-white/5 transition-colors">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-mono text-sm">{node.name}</span>
                      <span className="text-xs px-2 py-1 rounded bg-mostar-green/10 text-mostar-green">
                        PILOT
                      </span>
                    </div>
                    <div className="text-xs text-white/50 mb-1">Region: {node.location}</div>
                    <div className="text-xs text-white/50 flex items-center gap-1">
                      <Wifi className="w-3 h-3 text-mostar-cyan" /> Human Sign-Off Required
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-white/50 mt-3 font-mono">
            <div className="flex items-center gap-2">
              <Database className="w-3 h-3 text-mostar-green" />
              <span>Knowledge-Graph Memory</span>
            </div>
            <div className="flex items-center gap-2">
              <Server className="w-3 h-3 text-mostar-cyan" />
              <span>Human-Governed</span>
            </div>
          </div>
        </div>
      </div>

      {/* Neural Link Status Section */}
      <div className="mt-8">
        <NeuralLinkStatus />
      </div>
    </div>
  );
};

export default NetworkTab;
