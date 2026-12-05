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
  Activity,
  BarChart3,
  Brain,
  Zap,
  Shield,
  Clock,
  TrendingUp,
  Cpu,
  Layers,
  Globe,
  Radio,
  CheckCircle2,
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

// Mock data sets for dynamic switching
const PERFORMANCE_METRICS_24H = [
  { time: '00:00', throughput: 1420, latency: 18, consensus: 99.4, load: 42 },
  { time: '03:00', throughput: 1180, latency: 15, consensus: 99.7, load: 35 },
  { time: '06:00', throughput: 1850, latency: 22, consensus: 98.9, load: 58 },
  { time: '09:00', throughput: 3400, latency: 28, consensus: 99.8, load: 82 },
  { time: '12:00', throughput: 4250, latency: 31, consensus: 99.9, load: 91 },
  { time: '15:00', throughput: 3890, latency: 26, consensus: 99.6, load: 84 },
  { time: '18:00', throughput: 3100, latency: 21, consensus: 99.7, load: 68 },
  { time: '21:00', throughput: 2450, latency: 19, consensus: 99.8, load: 52 },
];

const PERFORMANCE_METRICS_7D = [
  { time: 'Mon', throughput: 28400, latency: 24, consensus: 99.5, load: 65 },
  { time: 'Tue', throughput: 31200, latency: 22, consensus: 99.7, load: 72 },
  { time: 'Wed', throughput: 36800, latency: 26, consensus: 99.8, load: 84 },
  { time: 'Thu', throughput: 41000, latency: 29, consensus: 99.9, load: 88 },
  { time: 'Fri', throughput: 39500, latency: 25, consensus: 99.6, load: 81 },
  { time: 'Sat', throughput: 26200, latency: 18, consensus: 99.8, load: 54 },
  { time: 'Sun', throughput: 22100, latency: 16, consensus: 99.9, load: 46 },
];

const USER_ENGAGEMENT_DATA = [
  { category: 'Ethics Queries', activeUsers: 12400, resolvedLogs: 11950, rate: 96.3 },
  { category: 'Health Telemetry', activeUsers: 18900, resolvedLogs: 18600, rate: 98.4 },
  { category: 'Climate & AFRO', activeUsers: 9800, resolvedLogs: 9650, rate: 98.4 },
  { category: 'Governance Votes', activeUsers: 14500, resolvedLogs: 14200, rate: 97.9 },
  { category: 'Code Integrations', activeUsers: 8200, resolvedLogs: 8050, rate: 98.1 },
];

const AGENT_LOAD_DISTRIBUTION = [
  { name: 'Overlord Core', value: 24, color: '#38BDF8' },
  { name: 'Assessor Signal', value: 18, color: '#35577D' },
  { name: 'Judge Verdict', value: 15, color: '#EAB308' },
  { name: 'Executor Action', value: 13, color: '#93C5FD' },
  { name: 'Oracle Doctrine', value: 10, color: '#10B981' },
  { name: 'RAD-X Health', value: 8, color: '#EC4899' },
  { name: 'Others (TsaTse, Woo)', value: 12, color: '#64748B' },
];

const REGIONAL_NODE_TELEMETRY = [
  { region: 'West Africa (Lagos/Accra)', streams: 42500, health: 99.8 },
  { region: 'East Africa (Nairobi/Kigali)', streams: 38200, health: 99.9 },
  { region: 'Southern Africa (Joburg)', streams: 31000, health: 99.4 },
  { region: 'North Africa (Cairo/Tunis)', streams: 24800, health: 99.2 },
  { region: 'Central Africa (Kinshasa)', streams: 19400, health: 98.7 },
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
                  Telemetry Core
                </span>
              </div>
              <p className="text-xs text-[#93C5FD] font-mono mt-0.5">
                Real-Time System Performance & User Engagement Statistics
              </p>
            </div>
          </div>
        </div>

        {/* Dynamic Controls: Metric Selector & Time Range Toggle */}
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
              Performance
            </button>
            <button
              onClick={() => setMetricView('engagement')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all cursor-pointer ${
                metricView === 'engagement'
                  ? 'bg-gradient-to-r from-[#141E30] to-[#35577D] text-white border border-[#38BDF8]/50 shadow-md'
                  : 'text-[#93C5FD]/70 hover:text-white'
              }`}
            >
              Engagement
            </button>
            <button
              onClick={() => setMetricView('agents')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all cursor-pointer ${
                metricView === 'agents'
                  ? 'bg-gradient-to-r from-[#141E30] to-[#35577D] text-white border border-[#38BDF8]/50 shadow-md'
                  : 'text-[#93C5FD]/70 hover:text-white'
              }`}
            >
              Agent Load
            </button>
            <button
              onClick={() => setMetricView('regional')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all cursor-pointer ${
                metricView === 'regional'
                  ? 'bg-gradient-to-r from-[#141E30] to-[#35577D] text-white border border-[#38BDF8]/50 shadow-md'
                  : 'text-[#93C5FD]/70 hover:text-white'
              }`}
            >
              Regional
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

      {/* KPI Highlight Stat Cards in Navy Mirage Theme */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 relative z-10">
        <div className="bg-[#141E30]/90 rounded-xl p-4 border border-[#35577D]/60 backdrop-blur-md shadow-md relative overflow-hidden group hover:border-[#38BDF8]/60 transition-all">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-mono text-[#93C5FD]">System Throughput</span>
            <Activity className="w-4 h-4 text-[#38BDF8] animate-pulse" />
          </div>
          <div className="text-2xl font-display font-bold text-white">
            {timeRange === '24H' ? '4,250' : '226,800'} <span className="text-xs font-mono text-[#38BDF8]">Ops/s</span>
          </div>
          <div className="flex items-center gap-1.5 mt-2 text-[11px] text-[#10B981] font-mono">
            <TrendingUp className="w-3 h-3" />
            <span>+14.2% vs previous period</span>
          </div>
        </div>

        <div className="bg-[#141E30]/90 rounded-xl p-4 border border-[#35577D]/60 backdrop-blur-md shadow-md relative overflow-hidden group hover:border-[#38BDF8]/60 transition-all">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-mono text-[#93C5FD]">Consensus Latency</span>
            <Clock className="w-4 h-4 text-[#EAB308]" />
          </div>
          <div className="text-2xl font-display font-bold text-white">
            21.4 <span className="text-xs font-mono text-[#EAB308]">ms</span>
          </div>
          <div className="flex items-center gap-1.5 mt-2 text-[11px] text-[#38BDF8] font-mono">
            <CheckCircle2 className="w-3 h-3" />
            <span>Sub-second guarantee</span>
          </div>
        </div>

        <div className="bg-[#141E30]/90 rounded-xl p-4 border border-[#35577D]/60 backdrop-blur-md shadow-md relative overflow-hidden group hover:border-[#38BDF8]/60 transition-all">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-mono text-[#93C5FD]">Ethos Consensus</span>
            <Shield className="w-4 h-4 text-[#38BDF8]" />
          </div>
          <div className="text-2xl font-display font-bold text-white">
            99.94%
          </div>
          <div className="flex items-center gap-1.5 mt-2 text-[11px] text-[#10B981] font-mono">
            <CheckCircle2 className="w-3 h-3" />
            <span>Zero ethical breaches</span>
          </div>
        </div>

        <div className="bg-[#141E30]/90 rounded-xl p-4 border border-[#35577D]/60 backdrop-blur-md shadow-md relative overflow-hidden group hover:border-[#38BDF8]/60 transition-all">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-mono text-[#93C5FD]">Active Agent Mesh</span>
            <Cpu className="w-4 h-4 text-[#93C5FD]" />
          </div>
          <div className="text-2xl font-display font-bold text-white">
            9 / 9 <span className="text-xs font-mono text-[#10B981]">Nodes</span>
          </div>
          <div className="flex items-center gap-1.5 mt-2 text-[11px] text-[#93C5FD] font-mono">
            <Radio className="w-3 h-3 text-[#10B981] animate-ping" />
            <span>Ubuntu Grid fully synced</span>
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
                User Engagement & Resolution Rates Across Categories
              </h4>
              <span className="text-xs font-mono text-[#10B981] flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> 97.8% Avg Resolution Rate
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
                  <Bar dataKey="activeUsers" name="Active Queries" fill="#35577D" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="resolvedLogs" name="Ethos Verified Logs" fill="#38BDF8" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* VIEW 3: AGENT LOAD DISTRIBUTION (Pie & Legend) */}
        {metricView === 'agents' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div>
              <h4 className="text-sm font-mono font-bold text-[#93C5FD] uppercase tracking-wider mb-2 flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#38BDF8]" />
                Overlord Nine-Agent Load Distribution
              </h4>
              <p className="text-xs text-[#93C5FD]/70 mb-4 leading-relaxed">
                Real-time computational balance across the 9 specialized AI Agents, orchestrated by Overlord with Ifá parallel cognition.
              </p>
              <div className="space-y-2">
                {AGENT_LOAD_DISTRIBUTION.map((item) => (
                  <div key={item.name} className="flex items-center justify-between text-xs font-mono p-2 rounded-lg bg-[#141E30]/70 border border-[#35577D]/30">
                    <span className="flex items-center gap-2 text-white">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                      {item.name}
                    </span>
                    <span className="font-bold text-[#38BDF8]">{item.value}% Load</span>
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

        {/* VIEW 4: REGIONAL TELEMETRY (Horizontal Bar Chart) */}
        {metricView === 'regional' && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-sm font-mono font-bold text-[#93C5FD] uppercase tracking-wider flex items-center gap-2">
                <Globe className="w-4 h-4 text-[#38BDF8]" />
                African Regional Node Data Stream Volume
              </h4>
              <span className="text-xs font-mono text-[#38BDF8]">
                Distributed Telemetry Across 5 Sub-Grid Clusters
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
