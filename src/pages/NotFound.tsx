import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ChatBot from "@/components/ChatBot";
import BackgroundField from "@/components/BackgroundField";
import { ArrowLeft } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-[#070b14] text-white flex flex-col justify-between selection:bg-mostar-cyan/30 selection:text-mostar-cyan">
      <Navbar />

      {/* Cyber Grid & Animated Nodes Background */}
      <BackgroundField opacity={0.12} fadeMask={false} color="#22d3ee" className="h-full w-full pointer-events-none fixed inset-0 z-0" />
      <div className="fixed inset-0 bg-cyber-grid bg-[length:32px_32px] opacity-10 pointer-events-none z-0" />
      <div className="fixed -top-40 -left-40 w-96 h-96 bg-mostar-blue/15 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="fixed -bottom-40 -right-40 w-96 h-96 bg-mostar-cyan/15 rounded-full blur-[120px] pointer-events-none z-0" />

      <main className="flex-1 flex items-center justify-center p-6 relative z-10 pt-32 pb-20">
        <div className="max-w-md w-full text-center p-8 rounded-2xl glassmorphism border border-white/10 shadow-2xl">
          <span className="px-3.5 py-1 rounded-full bg-mostar-cyan/10 border border-mostar-cyan/30 text-mostar-cyan font-mono text-xs uppercase tracking-[2px] inline-block mb-4">
            Route Uncharted · 404
          </span>
          <h1 className="font-display text-5xl sm:text-6xl font-bold text-white mb-3 tracking-tight">
            404
          </h1>
          <p className="font-display text-lg text-white/80 mb-2">
            Grid Node Not Located
          </p>
          <p className="text-white/60 text-sm mb-6 leading-relaxed">
            The requested path <code className="text-mostar-cyan font-mono text-xs bg-white/5 px-2 py-0.5 rounded border border-white/10">{location.pathname}</code> does not map to any active telemetry endpoint.
          </p>
          <Link
            to="/"
            className="button-cyber inline-flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Command</span>
          </Link>
        </div>
      </main>

      <Footer />
      <ChatBot />
    </div>
  );
};

export default NotFound;
