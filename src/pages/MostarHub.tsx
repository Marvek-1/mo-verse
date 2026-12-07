import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import BackgroundField from '../components/BackgroundField';
import { useQuery } from '@tanstack/react-query';
import { Shield, Globe, Database, Brain as BrainIcon, Zap, Activity, Server, Satellite } from 'lucide-react';
import LoadingOverlay from '../components/hub/LoadingOverlay';
import HeroSection from '../components/hub/HeroSection';
import HubTabs from '../components/hub/HubTabs';
import DataVisualizationSection from '../components/hub/DataVisualizationSection';
import OverviewTab from '../components/hub/tabs/OverviewTab';
import NetworkTab from '../components/hub/tabs/NetworkTab';
import SecurityTab from '../components/hub/tabs/SecurityTab';
import AnalyticsTab from '../components/hub/tabs/AnalyticsTab';
import CommandTab from '../components/hub/tabs/CommandTab';
import MusicPlayer from '../components/hub/MusicPlayer';
import { fetchAINodes } from '../services/aiNodeService';
import { ActivityFeedItem, ChartDataPoint } from '../types/ai-hub';

const MostarHub = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [isLoading, setIsLoading] = useState(true);

  const { data: aiNodes = [], isLoading: isLoadingNodes } = useQuery({
    queryKey: ['aiNodes'],
    queryFn: fetchAINodes,
    staleTime: 30000,
  });

  // === Pilot Activity Log ===
  const activityFeed: ActivityFeedItem[] = [
    {
      id: 1,
      type: 'diagnosis',
      message: 'Sentinel logged pilot environmental signals — flagged records routed for human review.',
      time: 'Pilot log',
      icon: <Activity className="h-5 w-5 text-mostar-magenta" />,
    },
    {
      id: 2,
      type: 'coordination',
      message: 'Mo synchronized canonical entity workflow across the Grid.',
      time: 'Pilot log',
      icon: <Zap className="h-5 w-5 text-mostar-light-blue" />,
    },
    {
      id: 'integration',
      type: 'integration',
      message: 'Code Conduit relayed diagnostics to knowledge-graph memory with recorded revisions.',
      time: 'Pilot log',
      icon: <Database className="h-5 w-5 text-mostar-cyan" />,
    } as unknown as ActivityFeedItem,
    {
      id: 4,
      type: 'doctrine',
      message: 'FlameBorn Writer appended a provenance record approved under human sign-off.',
      time: 'Pilot log',
      icon: <BrainIcon className="h-5 w-5 text-mostar-green" />,
    },
    {
      id: 5,
      type: 'medical',
      message: 'RAD-X-FLB traced root-cause surveillance inputs across pilot zones.',
      time: 'Pilot log',
      icon: <Server className="h-5 w-5 text-mostar-yellow" />,
    },
    {
      id: 6,
      type: 'policy',
      message: 'Atlas-M prepared logistics alignment scenarios awaiting human authority sign-off.',
      time: 'Pilot log',
      icon: <Globe className="h-5 w-5 text-mostar-cyan" />,
    },
    {
      id: 7,
      type: 'stabilization',
      message: 'Woo-Tak completed advisory covenant review on boundary checks.',
      time: 'Pilot log',
      icon: <BrainIcon className="h-5 w-5 text-mostar-pink" />,
    },
    {
      id: 8,
      type: 'security',
      message: 'The Operator held execution pending explicit human sign-off.',
      time: 'Pilot log',
      icon: <Shield className="h-5 w-5 text-mostar-red" />,
    },
    {
      id: 9,
      type: 'satellite',
      message: 'Sentinel telemetry channel connected for Akwa Ibom pilot review.',
      time: 'Pilot log',
      icon: <Satellite className="h-5 w-5 text-mostar-purple" />,
    },
  ];

  // === Pilot System Series ===
  const performanceData: ChartDataPoint[] = [
    { name: 'Phase 1', value: 0 },
    { name: 'Phase 2', value: 0 },
    { name: 'Phase 3', value: 0 },
  ];

  // === Entity Role Weights ===
  const aiSystemsData: ChartDataPoint[] = [
    { name: 'Mo', value: 1 },
    { name: 'Code Conduit', value: 1 },
    { name: 'Chronicles', value: 1 },
    { name: 'FlameBorn Writer', value: 1 },
    { name: 'Woo-Tak', value: 1 },
    { name: 'Sentinel', value: 1 },
    { name: 'Atlas-M', value: 1 },
    { name: 'Sovereign Healer', value: 1 },
    { name: 'Oracle', value: 1 },
    { name: 'The Operator', value: 1 },
    { name: 'Nyame', value: 1 },
  ];

  // === Review Log Series ===
  const securityData: ChartDataPoint[] = [
    { name: 'Mon', value: 0 },
    { name: 'Tue', value: 0 },
    { name: 'Wed', value: 0 },
    { name: 'Thu', value: 0 },
    { name: 'Fri', value: 0 },
  ];


  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
  };

  if (isLoading) {
    return <LoadingOverlay />;
  }

  return (
    <div className="min-h-screen flex flex-col relative bg-gradient-to-b from-[#0F2027] via-[#141E30] to-[#0F2027]">
      {/* Background Animated Nodes Field */}
      <BackgroundField opacity={0.15} fadeMask={false} color="#38bdf8" className="h-full w-full pointer-events-none fixed inset-0 z-0" />
      <div className="fixed inset-0 bg-cyber-grid bg-[length:32px_32px] opacity-15 pointer-events-none z-0" />

      <div className="scanline relative z-10"></div>
      <Navbar />
      <MusicPlayer />

      <main className="flex-grow pt-24 sm:pt-28 relative z-10">
        <HeroSection />

        <section className="py-8 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto w-full">
            {/* Recharts Navy Mirage Data Visualization Section */}
            <DataVisualizationSection />

            <div className="rounded-2xl border border-[#35577D]/60 bg-[#141E30]/85 p-6 mb-8 backdrop-blur-2xl shadow-[0_20px_50px_rgba(15,32,39,0.9)]">
              <HubTabs activeTab={activeTab} handleTabChange={handleTabChange} />

              {activeTab === 'overview' && (
                <OverviewTab
                  performanceData={performanceData}
                  securityData={securityData}
                  aiSystemsData={aiSystemsData}
                  activityFeed={activityFeed}
                  aiNodes={aiNodes}
                  isLoadingNodes={isLoadingNodes}
                />
              )}

              {activeTab === 'network' && (
                <NetworkTab aiNodes={aiNodes} isLoadingNodes={isLoadingNodes} />
              )}

              {activeTab === 'security' && (
                <SecurityTab securityData={securityData} />
              )}

              {activeTab === 'analytics' && (
                <AnalyticsTab performanceData={performanceData} />
              )}

              {activeTab === 'command' && <CommandTab />}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default MostarHub;
