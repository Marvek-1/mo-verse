import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Toaster } from '@/components/ui/toaster';
import { Toaster as Sonner } from '@/components/ui/sonner';
import CommandPalette from '@/components/CommandPalette';
import { SmoothScrollProvider } from '@/contexts/SmoothScrollContext';
import { SiteLayout } from '@/components/SiteLayout';
import { isPublicRoute } from '@/config/navigation';

import Index from './pages/Index';
import Technologies from './pages/Technologies';
import Universe from './pages/Universe';
import RoadmapNext from './pages/RoadmapNext';
import About from './pages/About';
import Join from './pages/Join';
import Updates from './pages/Updates';
import Agents from './pages/Agents';
import AgentDetail from './pages/AgentDetail';
import Guardians from './pages/Guardians';
import GuardianDetail from './pages/GuardianDetail';
import Docs from './pages/Docs';
import PrincipleDocument from './pages/PrincipleDocument';
import MoScriptsPage from './pages/MoScriptsPage';
import NotFound from './pages/NotFound';

const queryClient = new QueryClient();
const LANDING_ONLY_MODE = true;

const RoutedApp = () => {
  const location = useLocation();

  if (LANDING_ONLY_MODE && !isPublicRoute(location.pathname)) {
    return <Navigate to="/" replace />;
  }

  return (
    <SiteLayout>
      <Routes location={location}>
        <Route path="/" element={LANDING_ONLY_MODE ? <Docs /> : <Index />} />
        <Route path="/docs/principles/:slug" element={<PrincipleDocument />} />
        <Route path="/docs/principles" element={<PrincipleDocument />} />

        {!LANDING_ONLY_MODE && (
          <>
            <Route path="/universe" element={<Universe />} />
            <Route path="/technologies" element={<Technologies />} />
            <Route path="/moscripts" element={<MoScriptsPage />} />
            <Route path="/next" element={<RoadmapNext />} />
            <Route path="/roadmap" element={<RoadmapNext />} />
            <Route path="/about" element={<About />} />
            <Route path="/join" element={<Join />} />
            <Route path="/updates" element={<Updates />} />
            <Route path="/hub" element={<Navigate to="/" replace />} />
            <Route path="/agents" element={<Agents />} />
            <Route path="/agent/:id" element={<AgentDetail />} />
            <Route path="/agents/:id" element={<AgentDetail />} />
            <Route path="/guardians" element={<Guardians />} />
            <Route path="/guardian/:id" element={<GuardianDetail />} />
            <Route path="/guardians/:id" element={<GuardianDetail />} />
            <Route path="/docs" element={<Docs />} />
            <Route path="*" element={<NotFound />} />
          </>
        )}

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </SiteLayout>
  );
};

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <SmoothScrollProvider>
          <Toaster />
          <Sonner />
          <Router>
            <CommandPalette />
            <RoutedApp />
          </Router>
        </SmoothScrollProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
