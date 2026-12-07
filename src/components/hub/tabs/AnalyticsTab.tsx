import React from 'react';
import { LineChart, Line, ResponsiveContainer, Tooltip } from 'recharts';
import { ChartDataPoint } from '../../../types/ai-hub';
import { Brain, Zap } from 'lucide-react';

interface AnalyticsTabProps {
  performanceData: ChartDataPoint[];
}

const AnalyticsTab: React.FC<AnalyticsTabProps> = ({ performanceData }) => {
  return (
    <div>
      <div className="flex items-center gap-4 mb-4">
        <div className="p-2 rounded-full bg-mostar-cyan/10 border border-mostar-cyan/30">
          <Brain className="h-6 w-6 text-mostar-cyan" />
        </div>
        <div>
          <h3 className="text-xl font-display font-bold text-white">Analytics & Doctrine</h3>
          <p className="text-xs text-white/60 font-mono">Oracle Cognitive Analytics Layer</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Chart */}
        <div className="bg-black/20 rounded-lg p-4 border border-mostar-cyan/20">
          <h4 className="font-mono text-sm text-white/70 mb-2">AI Cognitive Performance</h4>
          <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={performanceData}>
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(10,14,23,0.85)', borderColor: 'rgba(0,255,255,0.3)' }}
                  labelStyle={{ color: '#00ffff' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="value" 
                  stroke="#00ffff" 
                  strokeWidth={2} 
                  dot={{ r: 4, stroke: '#00ffff', fill: '#121212' }} 
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Doctrine Capabilities */}
        <div className="glassmorphism rounded-lg p-6 border border-mostar-cyan/10">
          <h4 className="font-mono text-sm text-white/70 mb-6">Architecture Capabilities</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { label: 'Neural & Symbolic Reasoning', note: 'Pilot', color: 'mostar-light-blue' },
              { label: 'Knowledge-Graph Memory', note: 'Pilot', color: 'mostar-cyan' },
              { label: 'Multi-Model Synthesis', note: 'Pilot', color: 'mostar-green' },
              { label: 'Human Sign-Off Review', note: 'Required', color: 'mostar-magenta' },
            ].map(({ label, note, color }) => (
              <div key={label} className="p-3 rounded bg-black/20 border border-white/10">
                <div className="text-xs text-white font-medium">{label}</div>
                <div className={`text-[11px] font-mono text-${color} mt-1`}>{note}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsTab;
