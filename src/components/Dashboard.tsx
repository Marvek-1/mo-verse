import React from 'react';
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import { AnimatedSection, StaggerContainer, StaggerItem } from './AnimatedSection';
import BackgroundField from './BackgroundField';

const Dashboard = () => {
  const data = [
    { name: 'Stage 1', aiNodes: 0, threats: 0, verdicts: 0, ethos: 0, health: 0 },
    { name: 'Stage 2', aiNodes: 0, threats: 0, verdicts: 0, ethos: 0, health: 0 },
    { name: 'Stage 3', aiNodes: 0, threats: 0, verdicts: 0, ethos: 0, health: 0 },
    { name: 'Stage 4', aiNodes: 0, threats: 0, verdicts: 0, ethos: 0, health: 0 },
  ];

  const metrics = [
    { name: 'TruthEngine Mode', value: 'Pilot', change: 'Source-Linked', color: 'text-mostar-cyan' },
    { name: 'Knowledge-Graph Memory', value: 'Pilot', change: 'Provenance Ready', color: 'text-mostar-magenta' },
    { name: 'Human Sign-Off Gate', value: 'Enforced', change: 'Every Decision Recorded', color: 'text-mostar-purple' },
    { name: 'Ubuntu Governance', value: 'Pilot', change: 'Advisory', color: 'text-mostar-light-blue' },
  ];

  return (
    <section id="dashboard" className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-[#141E30] border-b border-[#35577D]/30 scroll-mt-20">
      {/* Animated Nodes Background Field */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <BackgroundField
          opacity={0.12}
          fadeMask={false}
          color="#38bdf8"
          nodes={26}
          className="h-full w-full"
        />
        <div className="absolute inset-0 bg-cyber-grid bg-[length:20px_20px] opacity-10" />
      </div>

      <div className="w-full max-w-7xl mx-auto relative z-10">
        <AnimatedSection animation="fadeUp" className="mb-14 text-center">
          <span className="inline-block px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#141E30] to-[#35577D] border border-[#35577D]/60 text-[#CBD5E1] font-mono text-xs tracking-[3px] uppercase mb-4 shadow-sm">
            Pilot — Governance Architecture
          </span>
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-5 bg-purple-magenta-gradient text-gradient">
            MoStar Grid Architecture
          </h2>
          <p className="max-w-2xl mx-auto text-white/60 text-lg">
            Unified governance across TruthEngine, knowledge-graph memory, and canonical entities.
          </p>
        </AnimatedSection>

        {/* Metrics */}
        <StaggerContainer className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10" staggerDelay={0.08}>
          {metrics.map((m, i) => (
            <StaggerItem key={i} animation="scaleUp">
              <div className="glassmorphism rounded-xl p-5 border border-white/8 hover:border-white/15 transition-all duration-500">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="font-mono text-[11px] text-white/50 leading-tight">{m.name}</h3>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-mostar-green/10 text-mostar-green font-mono">{m.change}</span>
                </div>
                <div className={`text-2xl font-display font-bold ${m.color}`}>{m.value}</div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Charts */}
        <AnimatedSection animation="slideUp" delay={0.3}>
          <div className="glassmorphism rounded-2xl border border-white/8 p-7">
            <div className="flex flex-col md:flex-row items-start justify-between mb-6">
              <div>
                <h3 className="text-xl font-display font-bold text-white">Pilot Grid Overview</h3>
                <div className="flex flex-wrap gap-4 mt-2 text-[10px] font-mono">
                  <span className="text-mostar-cyan flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-mostar-cyan" />TruthEngine: PILOT</span>
                  <span className="text-mostar-green flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-mostar-green" />Reasoning Core: PILOT</span>
                  <span className="text-mostar-green flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-mostar-green" />Knowledge Graph: PILOT</span>
                  <span className="text-mostar-magenta flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-mostar-magenta" />Human Sign-Off: REQUIRED</span>
                </div>
              </div>
              <div className="flex space-x-2 mt-4 md:mt-0">
                <div className="px-3 py-1 rounded-full bg-mostar-blue/10 border border-mostar-blue/30 text-mostar-light-blue text-xs">PILOT</div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-black/20 rounded-xl p-5 border border-white/5">
                <h4 className="font-mono text-xs text-white/50 mb-4">Node Topology</h4>
                <div className="h-56">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data}>
                      <defs>
                        <linearGradient id="aiNodesFill" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#00D4FF" stopOpacity={0.3} />
                          <stop offset="100%" stopColor="#00D4FF" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                      <XAxis dataKey="name" tick={{ fill: 'rgba(255,255,255,0.35)', fontSize: 10 }} />
                      <YAxis tick={{ fill: 'rgba(255,255,255,0.35)', fontSize: 10 }} />
                      <Tooltip contentStyle={{ backgroundColor: 'rgba(10,14,23,0.9)', borderColor: '#00D4FF', fontSize: 11 }} />
                      <Area type="monotone" dataKey="aiNodes" stroke="#00D4FF" fillOpacity={1} fill="url(#aiNodesFill)" strokeWidth={2} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-black/20 rounded-xl p-5 border border-white/5">
                <h4 className="font-mono text-xs text-white/50 mb-4">Ethical Verdicts</h4>
                <div className="h-56">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                      <XAxis dataKey="name" tick={{ fill: 'rgba(255,255,255,0.35)', fontSize: 10 }} />
                      <YAxis tick={{ fill: 'rgba(255,255,255,0.35)', fontSize: 10 }} />
                      <Tooltip contentStyle={{ backgroundColor: 'rgba(10,14,23,0.9)', borderColor: '#22C55E', fontSize: 11 }} />
                      <Bar dataKey="verdicts" fill="#22C55E" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-black/20 rounded-xl p-5 border border-white/5">
                <h4 className="font-mono text-xs text-white/50 mb-4">Doctrine Revisions</h4>
                <div className="h-56">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                      <XAxis dataKey="name" tick={{ fill: 'rgba(255,255,255,0.35)', fontSize: 10 }} />
                      <YAxis tick={{ fill: 'rgba(255,255,255,0.35)', fontSize: 10 }} />
                      <Tooltip contentStyle={{ backgroundColor: 'rgba(10,14,23,0.9)', borderColor: '#FBBF24', fontSize: 11 }} />
                      <Line type="monotone" dataKey="ethos" stroke="#FBBF24" strokeWidth={2} dot={{ r: 3, stroke: '#FBBF24', fill: '#0A0E17' }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-black/20 rounded-xl p-5 border border-white/5">
                <h4 className="font-mono text-xs text-white/50 mb-4">Governance Checks</h4>
                <div className="h-56">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                      <XAxis dataKey="name" tick={{ fill: 'rgba(255,255,255,0.35)', fontSize: 10 }} />
                      <YAxis tick={{ fill: 'rgba(255,255,255,0.35)', fontSize: 10 }} />
                      <Tooltip contentStyle={{ backgroundColor: 'rgba(10,14,23,0.9)', borderColor: '#22C55E', fontSize: 11 }} />
                      <Line type="monotone" dataKey="health" stroke="#22C55E" strokeWidth={2} dot={{ r: 3, stroke: '#22C55E', fill: '#0A0E17' }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            <div className="flex justify-between items-center mt-6 border-t border-white/5 pt-4">
              <div className="flex flex-wrap items-center gap-4 text-[10px] text-white/40">
                <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-mostar-cyan" /><span>AI Nodes</span></div>
                <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-mostar-green" /><span>Verdicts</span></div>
                <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full" style={{ background: '#FBBF24' }} /><span>Doctrine</span></div>
              </div>
              <div className="text-[10px] text-white/30 font-mono flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                TRUTHENGINE PILOT DEMO
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Dashboard;
