import React, { useState } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import {
  BarChart3,
  Zap,
  Layers,
  Globe,
} from 'lucide-react';

// === Navy Mirage Palette Definitions ===
const NAVY_MIRAGE = {
  bgDeep: '#0F2027',
  navyDark: '#141E30',
  steelBlue: '#35577D',
  cyanLight: '#38BDF8',
  blueHighlight: '#93C5FD',
  vibrantGold: '#EAB308',
  emeraldSuccess: '#10B981',
  magentaGlow: '#EC4899',
};

// Illustrative schema structure (no simulated telemetry metrics)
const PERFORMANCE_METRICS_24H = [
  { time: 'Stage 1', throughput: 0, latency: 0, consensus: 0, load: 0 },
  { time: 'Stage 2', throughput: 0, latency: 0, consensus: 0, load: 0 },
  { time: 'Stage 3', throughput: 0, latency: 0, consensus: 0, load: 0 },
  { time: 'Stage 4', throughput: 0, latency: 0, consensus: 0, load: 0 },
];

const PERFORMANCE_METRICS_7D = [
  { time: 'Phase 1', throughput: 0, latency: 0, consensus: 0, load: 0 },
  { time: 'Phase 2', throughput: 0, latency: 0, consensus: 0, load: 0 },
  { time: 'Phase 3', throughput: 0, latency: 0, consensus: 0, load: 0 },
];

const USER_ENGAGEMENT_DATA = [
  { category: 'Governance', activeUsers: 0, resolvedLogs: 0, rate: 0 },
  { category: 'Health Signals', activeUsers: 0, resolvedLogs: 0, rate: 0 },
  { category: 'Logistics', activeUsers: 0, resolvedLogs: 0, rate: 0 },
];

const AGENT_LOAD_DISTRIBUTION = [
  { name: 'Mo', value: 1, color: '#38BDF8' },
  { name: 'Code Conduit', value: 1, color: '#35577D' },
  { name: 'Chronicles', value: 1, color: '#EAB308' },
  { name: 'FlameBorn Writer', value: 1, color: '#93C5FD' },
  { name: 'Woo-Tak', value: 1, color: '#10B981' },
  { name: 'Sentinel & Healer', value: 1, color: '#EC4899' },
  { name: 'Others', value: 1, color: '#64748B' },
];

const REGIONAL_NODE_TELEMETRY = [
  { region: 'West Africa', streams: 0, health: 0 },
  { region: 'East Africa', streams: 0, health: 0 },
  { region: 'Southern Africa', streams: 0, health: 0 },
  { region: 'North Africa', streams: 0, health: 0 },
  { region: 'Central Africa', streams: 0, health: 0 },
];

export const DataVisualizationSection: React.FC = () => {
  const [timeRange, setTimeRange] = useState<'24H' | '7D'>('24H');
  const [metricView, setMetricView] = useState<'performance' | 'engagement' | 'agents' | 'regional'>('performance');

  const activePerformanceData = timeRange === '24H' ? PERFORMANCE_METRICS_24H : PERFORMANCE_METRICS_7D;

  return (
    <section className="my-8 rounded-2xl border border-[#35577D]/60 bg-gradient-to-b from-[#141E30]/95 via-[#0F2027]/98 to-[#141E30]/95 p-6 backdrop-blur-2xl shadow-[0_20px_50px_rgba(15,32,39,0.85)] text-white relative overflow-hidden">
      {/* Background Navy Mirage Ambient Glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#35577D]/20 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#38BDF8]/10 rounded-full blur-3xl pointer-events-none -ml-20 -mb-20" />

      {/* Header Bar with Navy Mirage Theme Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 border-b border-[#35577D]/40 pb-5 relative z-10">
        <div>
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-[#141E30] to-[#35577D] border border-[#38BDF8]/40 shadow-[0_0_15px_rgba(56,189,248,0.2)]">
              <BarChart3 className="w-6 h-6 text-[#38BDF8]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-display font-bold text-white tracking-wide">
                  NAVY MIRAGE
                </h3>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-[#35577D]/40 text-[#38BDF8] border border-[#38BDF8]/30">
                  Pilot Overview
                </span>
              </div>
              <p className="text-xs text-[#93C5FD] font-mono mt-0.5">
                Governance Structure & Canonical Entity Reference
              </p>
            </div>
          </div>
        </div>

        {/* Dynamic Controls: View Selector & Time Range Toggle */}
        <div className="flex flex-wrap items-center gap-3">
          {/* View Toggles */}
          <div className="flex items-center bg-[#0F2027]/90 p-1 rounded-xl border border-[#35577D]/50 shadow-inner">
            <button
              onClick={() => setMetricView('performance')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all cursor-pointer ${
                metricView === 'performance'
                  ? 'bg-gradient-to-r from-[#141E30] to-[#35577D] text-white border border-[#38BDF8]/50 shadow-md'
                  : 'text-[#93C5FD]/70 hover:text-white'
              }`}
            >
              Stages
            </button>
            <button
              onClick={() => setMetricView('engagement')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all cursor-pointer ${
                metricView === 'engagement'
                  ? 'bg-gradient-to-r from-[#141E30] to-[#35577D] text-white border border-[#38BDF8]/50 shadow-md'
                  : 'text-[#93C5FD]/70 hover:text-white'
              }`}
            >
              Domains
            </button>
            <button
              onClick={() => setMetricView('agents')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all cursor-pointer ${
                metricView === 'agents'
                  ? 'bg-gradient-to-r from-[#141E30] to-[#35577D] text-white border border-[#38BDF8]/50 shadow-md'
                  : 'text-[#93C5FD]/70 hover:text-white'
              }`}
            >
              Entities
            </button>
            <button
              onClick={() => setMetricView('regional')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all cursor-pointer ${
                metricView === 'regional'
                  ? 'bg-gradient-to-r from-[#141E30] to-[#35577D] text-white border border-[#38BDF8]/50 shadow-md'
                  : 'text-[#93C5FD]/70 hover:text-white'
              }`}
            >
              Regions
            </button>
          </div>

          {/* Time Range Filter */}
          <div className="flex items-center bg-[#0F2027]/90 p-1 rounded-xl border border-[#35577D]/50">
            <button
              onClick={() => setTimeRange('24H')}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold cursor-pointer transition-colors ${
                timeRange === '24H' ? 'bg-[#38BDF8] text-[#0F2027]' : 'text-[#93C5FD]/70 hover:text-white'
              }`}
            >
              24H
            </button>
            <button
              onClick={() => setTimeRange('7D')}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold cursor-pointer transition-colors ${
                timeRange === '7D' ? 'bg-[#38BDF8] text-[#0F2027]' : 'text-[#93C5FD]/70 hover:text-white'
              }`}
            >
              7D
            </button>
          </div>
        </div>
      </div>

      {/* Main Dynamic Recharts Visualization Canvas */}
      <div className="bg-[#0F2027]/95 rounded-2xl p-6 border border-[#35577D]/60 shadow-[0_10px_30px_rgba(0,0,0,0.5)] relative z-10">
        {/* VIEW 1: PERFORMANCE (AreaChart) */}
        {metricView === 'performance' && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-sm font-mono font-bold text-[#93C5FD] uppercase tracking-wider flex items-center gap-2">
                <Zap className="w-4 h-4 text-[#38BDF8]" />
                Cognitive Processing Throughput & Latency ({timeRange})
              </h4>
              <div className="flex items-center gap-4 text-xs font-mono">
                <span className="flex items-center gap-1.5 text-[#38BDF8]">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#38BDF8]" /> Throughput (Ops/s)
                </span>
                <span className="flex items-center gap-1.5 text-[#EAB308]">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#EAB308]" /> Latency (ms)
                </span>
              </div>
            </div>

            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={activePerformanceData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="navyMirageGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#38BDF8" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#35577D" stopOpacity={0.0} />
                    </linearGradient>
                    <linearGradient id="latencyGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#EAB308" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#EAB308" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#35577D" opacity={0.3} />
                  <XAxis dataKey="time" stroke="#93C5FD" tick={{ fontSize: 11 }} />
                  <YAxis yAxisId="left" stroke="#38BDF8" tick={{ fontSize: 11 }} />
                  <YAxis yAxisId="right" orientation="right" stroke="#EAB308" tick={{ fontSize: 11 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#141E30',
                      borderColor: '#35577D',
                      borderRadius: '12px',
                      boxShadow: '0 10px 25px rgba(0,0,0,0.8)',
                      color: '#ffffff',
                      fontSize: '12px',
                      fontFamily: 'monospace',
                    }}
                  />
                  <Area
                    yAxisId="left"
                    type="monotone"
                    dataKey="throughput"
                    name="Throughput (Ops/s)"
                    stroke="#38BDF8"
                    strokeWidth={2.5}
                    fillOpacity={1}
                    fill="url(#navyMirageGradient)"
                  />
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="latency"
                    name="Latency (ms)"
                    stroke="#EAB308"
                    strokeWidth={2}
                    dot={{ r: 4, fill: '#EAB308' }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* VIEW 2: USER ENGAGEMENT (Composed Bar & Line Chart) */}
        {metricView === 'engagement' && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-sm font-mono font-bold text-[#93C5FD] uppercase tracking-wider flex items-center gap-2">
                <Globe className="w-4 h-4 text-[#38BDF8]" />
                Domain & Verification Categories
              </h4>
              <span className="text-xs font-mono text-[#10B981]">
                Pilot Overview
              </span>
            </div>

            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={USER_ENGAGEMENT_DATA} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#35577D" opacity={0.3} />
                  <XAxis dataKey="category" stroke="#93C5FD" tick={{ fontSize: 11 }} />
                  <YAxis stroke="#93C5FD" tick={{ fontSize: 11 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#141E30',
                      borderColor: '#35577D',
                      borderRadius: '12px',
                      color: '#ffffff',
                      fontSize: '12px',
                      fontFamily: 'monospace',
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px', fontFamily: 'monospace', paddingTop: '10px' }} />
                  <Bar dataKey="activeUsers" name="Submitted" fill="#35577D" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="resolvedLogs" name="Recorded" fill="#38BDF8" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* VIEW 3: CANONICAL ENTITY DISTRIBUTION */}
        {metricView === 'agents' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div>
              <h4 className="text-sm font-mono font-bold text-[#93C5FD] uppercase tracking-wider mb-2 flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#38BDF8]" />
                Canonical Grid Entity Directory
              </h4>
              <p className="text-xs text-[#93C5FD]/70 mb-4 leading-relaxed">
                Canonical Grid roles combining neural and symbolic reasoning with human sign-off.
              </p>
              <div className="space-y-2">
                {AGENT_LOAD_DISTRIBUTION.map((item) => (
                  <div key={item.name} className="flex items-center justify-between text-xs font-mono p-2 rounded-lg bg-[#141E30]/70 border border-[#35577D]/30">
                    <span className="flex items-center gap-2 text-white">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                      {item.name}
                    </span>
                    <span className="font-bold text-[#38BDF8]">Pilot</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="h-64 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={AGENT_LOAD_DISTRIBUTION}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={85}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {AGENT_LOAD_DISTRIBUTION.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} stroke="#0F2027" strokeWidth={2} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#141E30',
                      borderColor: '#35577D',
                      borderRadius: '10px',
                      color: '#ffffff',
                      fontSize: '12px',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* VIEW 4: REGIONAL OVERVIEW */}
        {metricView === 'regional' && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-sm font-mono font-bold text-[#93C5FD] uppercase tracking-wider flex items-center gap-2">
                <Globe className="w-4 h-4 text-[#38BDF8]" />
                Regional Scope
              </h4>
              <span className="text-xs font-mono text-[#38BDF8]">
                Designed for use across Africa
              </span>
            </div>

            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={REGIONAL_NODE_TELEMETRY} layout="vertical" margin={{ top: 10, right: 30, left: 40, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#35577D" opacity={0.3} />
                  <XAxis type="number" stroke="#93C5FD" tick={{ fontSize: 11 }} />
                  <YAxis dataKey="region" type="category" stroke="#93C5FD" tick={{ fontSize: 11 }} width={140} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#141E30',
                      borderColor: '#35577D',
                      borderRadius: '12px',
                      color: '#ffffff',
                      fontSize: '12px',
                    }}
                  />
                  <Bar dataKey="streams" name="Data Streams / min" fill="#35577D" radius={[0, 6, 6, 0]}>
                    {REGIONAL_NODE_TELEMETRY.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index === 0 ? '#38BDF8' : '#35577D'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default DataVisualizationSection;
