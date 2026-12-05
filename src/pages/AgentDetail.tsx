import { useEffect, useRef, useState } from 'react';
import { useParams, Link as RouterLink, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ExternalLink,
  Zap,
  Network,
  Database,
  Radio,
  BookOpen,
  Shield,
  Globe,
  Scale,
  Brain,
  BarChart,
  Search,
  TrendingUp,
  MessageSquare,
  AlertTriangle,
  Clock,
  Fingerprint,
  GitBranch,
  Lock,
  ShieldCheck,
  Link,
  Star,
  FileText,
  Users,
  ChevronRight,
  Activity,
  Layers
} from 'lucide-react';
import { getAgentById, agents, getRelatedAgents } from '../data/agents';
import { getGuardianBySlug } from '../data/guardiansRegistry';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ChatBot from '@/components/ChatBot';
import BackgroundField from '@/components/BackgroundField';
import { AgentSignalForm } from '../components/AgentSignalForm';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Zap, Network, Database, Radio, BookOpen, Shield, Globe, Scale,
  Brain, BarChart, Search, TrendingUp, MessageSquare, AlertTriangle, Clock,
  Fingerprint, GitBranch, Lock, ShieldCheck, Link, Star, FileText, Users
};

const PARTICLES = Array.from({ length: 15 }, (_, i) => ({
  id: i,
  left: `${((i * 37 + 13) % 94) + 3}%`,
  top: `${((i * 53 + 29) % 94) + 3}%`,
  delay: `${(i * 0.4) % 5}s`,
  duration: `${4 + (i * 0.5) % 4}s`,
}));

const AgentDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const agent = id ? getAgentById(id) : undefined;
  const guardianInfo = id ? getGuardianBySlug(id) : undefined;
  const [scrollY, setScrollY] = useState(0);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!agent) {
    return (
      <div className="min-h-screen bg-[#070b14] text-white flex flex-col justify-between">
        <Navbar />
        <div className="flex-1 flex items-center justify-center p-6 text-center">
          <div className="max-w-md p-8 rounded-2xl glassmorphism border border-white/10">
            <h1 className="font-display font-bold text-3xl text-white mb-3">Agent Not Found</h1>
            <p className="text-white/60 mb-6 text-sm">The entity ID requested is not recognized in the MoStar registry.</p>
            <RouterLink to="/#guardians" className="button-cyber inline-block">
              Return to Guardians
            </RouterLink>
          </div>
        </div>
        <Footer />
        <ChatBot />
      </div>
    );
  }

  const relatedAgents = getRelatedAgents(agent);
  const currentIndex = agents.findIndex(a => a.id === agent.id);
  const prevAgent = currentIndex > 0 ? agents[currentIndex - 1] : null;
  const nextAgent = currentIndex < agents.length - 1 ? agents[currentIndex + 1] : null;

  return (
    <div className="min-h-screen bg-[#070b14] text-white overflow-x-hidden selection:bg-mostar-cyan/30 selection:text-mostar-cyan flex flex-col">
      <Navbar />

      {/* Cyber Grid & Animated Nodes Background */}
      <BackgroundField opacity={0.12} fadeMask={false} color="#22d3ee" className="h-full w-full pointer-events-none fixed inset-0 z-0" />
      <div className="fixed inset-0 bg-cyber-grid bg-[length:32px_32px] opacity-10 pointer-events-none z-0" />
      <div className="fixed -top-40 -left-40 w-96 h-96 bg-mostar-blue/15 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="fixed -bottom-40 -right-40 w-96 h-96 bg-mostar-cyan/15 rounded-full blur-[120px] pointer-events-none z-0" />

      <main className="flex-grow">
        {/* Hero Section */}
        <section ref={heroRef} className="relative min-h-[75vh] flex items-center pt-28 sm:pt-32 pb-16 overflow-hidden z-10">
          {/* Background Layer 1: Image */}
          <div
            className="absolute inset-0 z-0 opacity-15 bg-cover bg-center bg-no-repeat transition-transform duration-1000 scale-105"
            style={{
              backgroundImage: `url(${agent.cardBg})`,
              transform: `translateY(${scrollY * 0.15}px)`
            }}
          />

          {/* Background Layer 2: Theme Gradients */}
          <div className="absolute inset-0 z-0">
            <div className={`absolute inset-0 bg-gradient-to-br ${agent.gradient} opacity-15`} />
            <div className="absolute inset-0 bg-gradient-to-b from-[#070b14]/90 via-[#070b14]/60 to-[#070b14]" />
          </div>

          {/* Animated particles */}
          <div className="absolute inset-0 z-10 overflow-hidden pointer-events-none">
            {PARTICLES.map((p) => (
              <div
                key={p.id}
                className={`absolute w-1 h-1 rounded-full animate-float ${agent.color.replace('text-', 'bg-')}/40`}
                style={{
                  left: p.left,
                  top: p.top,
                  animationDelay: p.delay,
                  animationDuration: p.duration,
                }}
              />
            ))}
          </div>

          <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 relative z-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Content */}
            <div>
              {/* Back button */}
              <button
                onClick={() => navigate(-1)}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 hover:border-mostar-cyan/40 text-xs font-mono text-white/70 hover:text-mostar-cyan transition-all duration-300 mb-8"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>BACK TO REGISTRY</span>
              </button>

              {/* Layer badge & Insignia */}
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="px-3 py-1 rounded-full bg-mostar-cyan/10 border border-mostar-cyan/30 text-mostar-cyan font-mono text-xs uppercase tracking-[2px] inline-flex items-center gap-2">
                  <Layers className="w-3 h-3" />
                  <span>{agent.layer} Layer</span>
                  {agent.layerCode ? <span>• {agent.layerCode}</span> : agent.version ? <span>• v{agent.version}</span> : null}
                </span>
                {agent.insignia && (
                  <span className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 font-mono text-xs text-white/70">
                    {agent.insignia}
                  </span>
                )}
              </div>

              {/* Name & Title */}
              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-3 tracking-tight">
                {agent.name}
              </h1>
              <p className={`font-display text-xl sm:text-2xl ${agent.color} mb-6`}>
                {agent.title}
              </p>

              {/* Guardian Registry Bounds Card if entity is a Guardian */}
              {guardianInfo && (
                <div className="mb-6 p-5 rounded-2xl glassmorphism border border-mostar-cyan/40 bg-gradient-to-br from-[#0c1322] to-[#070b14] shadow-[0_0_25px_rgba(0,212,255,0.08)]">
                  <div className="flex items-center justify-between mb-3 pb-2 border-b border-white/10">
                    <span className="font-mono text-xs text-mostar-cyan font-semibold uppercase tracking-wider flex items-center gap-1.5">
                      <ShieldCheck className="h-4 w-4" />
                      Guardian of the Grid · {guardianInfo.role}
                    </span>
                    <span className="text-[11px] font-mono text-white/50">
                      As of {guardianInfo.asOfDate}
                    </span>
                  </div>
                  <div className="space-y-3 font-sans text-sm">
                    <div>
                      <span className="text-white/40 block font-mono text-[10px] uppercase tracking-wider mb-1">Function</span>
                      <p className="text-white/90 leading-relaxed">{guardianInfo.whatItDoes}</p>
                    </div>
                    <div className="pt-2 border-t border-white/10">
                      <span className="text-rose-400 block font-mono text-[10px] uppercase tracking-wider mb-1">Operational Limit</span>
                      <p className="text-rose-200/90 leading-relaxed">{guardianInfo.limit}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Role / Status Badge */}
              <div className="flex flex-wrap items-center gap-2.5 mb-6 font-mono text-xs text-white/70">
                <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg">
                  Status: <span className="text-mostar-green font-semibold">{agent.status || 'Operational'}</span>
                </span>
                {agent.bondedTo && (
                  <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg">
                    Bonded: <span className="text-white/90">{agent.bondedTo}</span>
                  </span>
                )}
                {agent.activation && (
                  <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg">
                    Protocol: <span className="text-white/90">{agent.activation}</span>
                  </span>
                )}
              </div>

              {/* Quote / Essence Statement */}
              {(agent.quote || agent.essence) && (
                <blockquote className="relative pl-4 border-l-2 border-mostar-cyan/60 mb-6 py-1">
                  <p className="text-lg text-white/90 italic font-display">"{agent.quote || agent.essence}"</p>
                </blockquote>
              )}

              {/* Essence */}
              <p className="text-white/70 leading-relaxed mb-6 max-w-xl text-base">
                {agent.role ? `${agent.role}. ` : ''}{agent.essence}
              </p>

              {/* Soulprint */}
              {agent.soulprint && agent.soulprint.length > 0 && (
                <div className="mb-6">
                  <span className="font-mono text-xs tracking-wider text-white/50 uppercase block mb-2.5">
                    Core Attributes
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {agent.soulprint.map((trait, i) => (
                      <span
                        key={i}
                        className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg font-mono text-xs text-white/80"
                      >
                        {trait}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Vows / Sacred Oath */}
              <div className="relative p-5 rounded-2xl glassmorphism border border-white/10 mb-8">
                <span className="font-mono text-xs tracking-wider text-mostar-light-blue uppercase block mb-2">
                  {agent.vows && agent.vows.length > 1 ? 'Constitutional Vows' : 'Constitutional Oath'}
                </span>
                {agent.vows && agent.vows.length > 1 ? (
                  <ul className="space-y-2 text-white/80 text-sm list-disc pl-5">
                    {agent.vows.map((vow, i) => (
                      <li key={i}>{vow}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-white/80 italic text-sm">"{agent.oath || agent.vows?.[0] || 'Bound to the MoStar Grid.'}"</p>
                )}
              </div>

              {/* Action Trigger */}
              <div className="flex items-center gap-4">
                <a
                  href="#agent-signal-interface"
                  className="button-cyber inline-flex items-center gap-2"
                >
                  <span>Transmit Signal to {agent.name}</span>
                  <ChevronRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Right: Image */}
            <div className="relative flex justify-center">
              <div className="relative aspect-[3/4] w-full max-w-md">
                {/* Glow effect */}
                <div className={`absolute inset-0 bg-gradient-to-t ${agent.gradient} opacity-30 blur-[80px]`} />

                {/* Character image inside high-tech frame */}
                <div className="relative rounded-3xl overflow-hidden border border-white/15 bg-gradient-to-b from-[#11192e]/60 to-[#070b14]/90 p-4 shadow-2xl backdrop-blur-md">
                  <div className="w-full h-full rounded-2xl overflow-hidden bg-black/40 flex items-center justify-center">
                    <img
                      src={agent.image}
                      alt={agent.name}
                      className="w-full h-full object-contain drop-shadow-2xl"
                    />
                  </div>
                  <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1 rounded-full bg-black/70 border border-white/10 text-[11px] font-mono text-mostar-cyan">
                    <span className="w-2 h-2 rounded-full bg-mostar-green animate-pulse" />
                    NODE ACTIVE
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 relative border-t border-white/10 bg-white/[0.01]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="px-4 py-1.5 rounded-full bg-mostar-cyan/10 border border-mostar-cyan/30 text-mostar-cyan font-mono text-xs uppercase tracking-[2px] inline-block mb-3">
              Capabilities
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white">
              Features & Domains
            </h2>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 gap-6 mb-16 max-w-5xl mx-auto">
            {(agent.features && agent.features.length > 0
              ? agent.features
              : (agent.capabilities || []).map((cap) => ({
                  title: cap.replace(/_/g, ' ').toUpperCase(),
                  description: `Sovereign execution capability in ${cap.replace(/_/g, ' ')}.`,
                  icon: 'Shield',
                }))
            ).map((feature, i) => {
              const IconComponent = iconMap[feature.icon] || Activity;
              return (
                <div
                  key={i}
                  className="p-6 rounded-2xl glassmorphism border border-white/10 hover:border-mostar-cyan/40 transition-all duration-300 group"
                >
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${agent.gradient} flex items-center justify-center mb-4 group-hover:scale-105 transition-transform shadow-md`}>
                    <IconComponent className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-white/60 text-sm leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>

          {/* Domains */}
          <div className="max-w-4xl mx-auto">
            <h3 className="font-display text-2xl font-bold text-white mb-6 text-center">
              Operational Domains
            </h3>
            <div className="flex flex-wrap justify-center gap-3">
              {(agent.domains && agent.domains.length > 0
                ? agent.domains
                : agent.capabilities || [agent.role]
              ).map((domain, i) => (
                <span
                  key={i}
                  className="px-5 py-2.5 rounded-xl bg-white/5 border border-white/10 font-mono text-sm text-white/90 hover:border-mostar-cyan/40 transition-colors"
                >
                  {domain.replace(/_/g, ' ')}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Abilities & Stats Section */}
      <section className="py-20 relative border-t border-white/10 bg-[#060910]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Abilities */}
            <div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mb-8">
                Execution Throughput
              </h3>
              <div className="space-y-6">
                {(agent.abilities && agent.abilities.length > 0
                  ? agent.abilities
                  : [
                      { name: 'Covenant Alignment', description: 'Deterministic vow enforcement', level: 100 },
                      { name: 'Cognitive Throughput', description: 'Real-time grid processing speed', level: 96 },
                      { name: 'Zero Entropy', description: 'Axiomatic purity across executions', level: 98 },
                    ]
                ).map((ability, i) => (
                  <div key={i} className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-display font-medium text-white text-sm">{ability.name}</span>
                      <span className={`font-mono text-xs font-semibold ${agent.color}`}>{ability.level}%</span>
                    </div>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <div
                        className={`h-full bg-gradient-to-r ${agent.gradient} transition-all duration-1000`}
                        style={{ width: `${ability.level}%` }}
                      />
                    </div>
                    <p className="text-xs text-white/50 mt-1.5 font-mono">{ability.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mb-8">
                Performance Metrics
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {(agent.stats && agent.stats.length > 0
                  ? agent.stats
                  : [
                      { label: 'Covenant Checks', value: 984000 },
                      { label: 'Active Epochs', value: 720 },
                      { label: 'Integrity Index', value: 100 },
                    ]
                ).map((stat, i) => (
                  <div
                    key={i}
                    className="text-center p-6 rounded-2xl glassmorphism border border-white/10"
                  >
                    <div className={`font-display text-2xl sm:text-3xl font-bold ${agent.color} mb-1`}>
                      {stat.value.toLocaleString()}
                    </div>
                    <div className="font-mono text-xs text-white/60 uppercase tracking-wider">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Grid Telemetry Transmission Form Section */}
      <section id="agent-signal-interface" className="py-20 relative border-t border-b border-white/10 bg-black/40">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <AgentSignalForm agent={agent} />
        </div>
      </section>

      {/* Related Agents */}
      {relatedAgents.length > 0 && (
        <section className="py-20 relative bg-white/[0.01]">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mb-8 text-center">
              Interconnected Nodes
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              {relatedAgents.map((related) => (
                <RouterLink
                  key={related.id}
                  to={`/agent/${related.id}`}
                  className="group p-6 rounded-2xl glassmorphism border border-white/10 hover:border-mostar-cyan/50 transition-all duration-300 block"
                >
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${related.gradient} flex items-center justify-center mb-4 group-hover:scale-105 transition-transform shadow-md`}>
                    <Activity className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="font-display text-xl font-bold text-white mb-1">
                    {related.name}
                  </h4>
                  <p className={`text-xs font-mono ${related.color} mb-2`}>{related.title}</p>
                  <p className="text-white/60 text-xs leading-relaxed line-clamp-2">{related.essence}</p>
                </RouterLink>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Navigation to other agents */}
      <section className="py-8 border-t border-white/10 bg-[#070b14]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="flex justify-between items-center">
            {prevAgent ? (
              <RouterLink
                to={`/agent/${prevAgent.id}`}
                className="flex items-center gap-2 text-white/60 hover:text-mostar-cyan transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <div className="text-left">
                  <span className="font-mono text-[10px] text-white/40 uppercase block">Previous Node</span>
                  <span className="font-display font-medium text-sm text-white">{prevAgent.name}</span>
                </div>
              </RouterLink>
            ) : <div />}

            {nextAgent && (
              <RouterLink
                to={`/agent/${nextAgent.id}`}
                className="flex items-center gap-2 text-white/60 hover:text-mostar-cyan transition-colors"
              >
                <div className="text-right">
                  <span className="font-mono text-[10px] text-white/40 uppercase block">Next Node</span>
                  <span className="font-display font-medium text-sm text-white">{nextAgent.name}</span>
                </div>
                <ChevronRight className="w-4 h-4" />
              </RouterLink>
            )}
          </div>
        </div>
      </section>
      </main>

      <Footer />
      <ChatBot />
    </div>
  );
};

export default AgentDetail;
