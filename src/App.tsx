import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Toaster } from '@/components/ui/toaster';
import { Toaster as Sonner } from '@/components/ui/sonner';
import { AuthProvider } from '@/contexts/AuthContext';
import ProtectedRoute from '@/components/ProtectedRoute';
import { CustomCursor } from '@/components/CustomCursor';
import CommandPalette from '@/components/CommandPalette';

import Index from './pages/Index';
import Technologies from './pages/Technologies';
import Universe from './pages/Universe';
import RoadmapNext from './pages/RoadmapNext';
import About from './pages/About';
import Join from './pages/Join';
import Updates from './pages/Updates';
import MostarHub from './pages/MostarHub';
import Auth from './pages/Auth';
import Agents from './pages/Agents';
import AgentDetail from './pages/AgentDetail';
import Guardians from './pages/Guardians';
import GuardianDetail from './pages/GuardianDetail';
import Docs from './pages/Docs';
import PrincipleDocument from './pages/PrincipleDocument';
import MoScriptsPage from './pages/MoScriptsPage';
import NotFound from './pages/NotFound';

const queryClient = new QueryClient();

// Scroll to top or anchor on route change
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 50);
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
};

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <CustomCursor />
        <Toaster />
        <Sonner />
        <Router>
          <AuthProvider>
            <ScrollToTop />
            <CommandPalette />
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/universe" element={<Universe />} />
              <Route path="/technologies" element={<Technologies />} />
              <Route path="/moscripts" element={<MoScriptsPage />} />
              <Route path="/next" element={<RoadmapNext />} />
              <Route path="/roadmap" element={<RoadmapNext />} />
              <Route path="/about" element={<About />} />
              <Route path="/join" element={<Join />} />
              <Route path="/updates" element={<Updates />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/agents" element={<Agents />} />
              <Route path="/agent/:id" element={<AgentDetail />} />
              <Route path="/agents/:id" element={<AgentDetail />} />
              <Route path="/guardians" element={<Guardians />} />
              <Route path="/guardian/:id" element={<GuardianDetail />} />
              <Route path="/guardians/:id" element={<GuardianDetail />} />
              <Route path="/docs" element={<Docs />} />
              <Route path="/docs/principles/:slug" element={<PrincipleDocument />} />
              <Route path="/docs/principles" element={<PrincipleDocument />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </AuthProvider>
        </Router>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;


