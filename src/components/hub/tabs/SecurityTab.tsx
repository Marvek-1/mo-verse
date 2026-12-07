import React from 'react';
import { BarChart, Bar, ResponsiveContainer, Tooltip } from 'recharts';
import { Shield, Zap, Database, Lock, Activity, Server } from 'lucide-react';
import { ChartDataPoint } from '../../../types/ai-hub';

interface SecurityTabProps {
  securityData: ChartDataPoint[];
}

const SecurityTab: React.FC<SecurityTabProps> = ({ securityData }) => {
  return (
    <div>
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <div className="p-2 rounded-full bg-mostar-magenta/10 border border-mostar-magenta/30">
          <Shield className="h-6 w-6 text-mostar-magenta" />
        </div>
        <div>
          <h3 className="text-xl font-display font-bold text-white">
            Governance & Boundary Matrix
          </h3>
          <p className="text-xs text-white/60 font-mono">
            Human-Governed Execution & Record Boundaries
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Threat Chart */}
        <div className="lg:col-span-2">
          <div className="bg-black/30 rounded-lg p-4 border border-mostar-magenta/10">
            <h4 className="font-mono text-sm text-white/70 mb-4">Audit Event Log</h4>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={securityData}>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(10,14,23,0.9)',
                      borderColor: 'rgba(248,28,229,0.3)',
                    }}
                    labelStyle={{ color: '#f81ce5' }}
                  />
                  <Bar
                    dataKey="value"
                    name="Review Events"
                    fill="#f81ce5"
                    radius={[4, 4, 0, 0]}
                    animationDuration={800}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 flex justify-between text-xs text-white/60 font-mono">
              <div className="flex items-center gap-2">
                <Database className="w-3 h-3 text-mostar-green" />
                Audit Records: <span className="text-mostar-green">Append-Only</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-3 h-3 text-mostar-cyan animate-pulse" />
                Decision Authority: <span className="text-mostar-cyan">Human Sign-Off</span>
              </div>
            </div>
          </div>
        </div>

        {/* Security Protocols */}
        <div className="lg:col-span-1">
          <div className="bg-black/30 rounded-lg p-4 border border-mostar-green/10 h-full shadow-inner shadow-mostar-green/10">
            <h4 className="font-mono text-sm text-white/70 mb-4">Governance Controls</h4>
            <div className="space-y-4">
              {[
                { label: 'Boundary Gates', status: 'Pilot' },
                { label: 'Source Citation Links', status: 'Pilot' },
                { label: 'Revision History', status: 'Append-Only' },
                { label: 'Execution Gate', status: 'Human Sign-Off' },
              ].map((system, index) => (
                <div key={index} className="flex justify-between p-2.5 rounded bg-white/5 border border-white/10">
                  <span className="text-xs text-white">{system.label}</span>
                  <span className="text-xs text-mostar-cyan font-mono">{system.status}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 flex items-center justify-between text-xs text-white/50 font-mono">
              <div className="flex items-center gap-2">
                <Lock className="w-3 h-3 text-mostar-green" />
                Review Gate: <span className="text-mostar-green">Required</span>
              </div>
              <div className="flex items-center gap-2">
                <Server className="w-3 h-3 text-mostar-cyan" />
                Status: <span className="text-mostar-cyan">Pilot</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SecurityTab;
