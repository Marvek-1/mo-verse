import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Toaster } from '@/components/ui/toaster';
import { Toaster as Sonner } from '@/components/ui/sonner';
import { AuthProvider } from '@/contexts/AuthContext';
import ProtectedRoute from '@/components/ProtectedRoute';
import { CustomCursor } from '@/components/CustomCursor';

import Index from './pages/Index';
import Technologies from './pages/Technologies';
import MostarHub from './pages/MostarHub';
import Auth from './pages/Auth';
import Agents from './pages/Agents';
import AgentDetail from './pages/AgentDetail';
import Guardians from './pages/Guardians';
import GuardianDetail from './pages/GuardianDetail';
import NotFound from './pages/NotFound';

const queryClient = new QueryClient();

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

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
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/technologies" element={<Technologies />} />
              <Route
                path="/hub"
                element={
                  <ProtectedRoute>
                    <MostarHub />
                  </ProtectedRoute>
                }
              />
              <Route path="/auth" element={<Auth />} />
              <Route path="/agents" element={<Agents />} />
              <Route path="/agent/:id" element={<AgentDetail />} />
              <Route path="/guardians" element={<Guardians />} />
              <Route path="/guardian/:id" element={<GuardianDetail />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </AuthProvider>
        </Router>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;


