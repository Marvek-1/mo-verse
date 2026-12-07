import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import { AnimatedSection } from "@/components/AnimatedSection";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="flex-1 flex items-center justify-center p-6 pt-32 pb-20 selection:bg-mostar-cyan/30 selection:text-mostar-cyan">
      <AnimatedSection animation="scaleUp" className="max-w-md w-full text-center p-8 rounded-2xl glassmorphism border border-white/10 shadow-2xl">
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
      </AnimatedSection>
    </div>
  );
};

export default NotFound;
