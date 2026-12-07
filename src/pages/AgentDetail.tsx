import { useState } from 'react';
import { useParams, Link as RouterLink, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  BookOpen,
  Shield,
  Globe,
  Scale,
  Search,
  ChevronRight,
  Activity,
  Cpu,
  Flame,
  Heart,
  HeartPulse,
  ShieldAlert,
  Eye,
  GitBranch
} from 'lucide-react';
import { getAgentById, agents } from '../data/agents';
import { getGuardianBySlug, GUARDIANS_REGISTRY } from '../data/guardiansRegistry';
import { AnimatedSection } from '@/components/AnimatedSection';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Scale,
  Cpu,
  Search,
  GitBranch,
  BookOpen,
  Activity,
  Globe,
  Heart,
  Shield,
  HeartPulse,
  ShieldAlert,
  Eye,
  Flame,
};

const AgentDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const guardianEntry = id ? getGuardianBySlug(id) : undefined;
  const legacyAgent = id ? getAgentById(id) : undefined;
  const [failedImageId, setFailedImageId] = useState<string | null>(null);

  const entity = guardianEntry
    ? {
        id: guardianEntry.slug,
        name: guardianEntry.name,
        role: guardianEntry.role,
        image: guardianEntry.image,
        iconName: guardianEntry.iconName,
        gradient: 'from-blue-600/30 via-cyan-900/20 to-black',
        color: 'text-amber-300',
      }
    : legacyAgent
    ? {
        id: legacyAgent.id,
        name: legacyAgent.name,
        role: legacyAgent.role || legacyAgent.title,
        image: legacyAgent.image,
        iconName: 'Activity',
        gradient: legacyAgent.gradient,
        color: legacyAgent.color,
      }
    : undefined;

  if (!entity) {
    return (
      <div className="flex-1 flex items-center justify-center p-6 text-center pt-32 pb-20">
        <AnimatedSection animation="scaleUp" className="max-w-md p-8 rounded-2xl glassmorphism border border-white/10">
          <h1 className="font-display font-bold text-3xl text-white mb-3">Entity Not Found</h1>
          <p className="text-white/60 mb-6 text-sm">The entity requested does not exist in the MoStar public registry.</p>
          <RouterLink to="/#guardians" className="button-cyber inline-block">
            Return to Guardians
          </RouterLink>
        </AnimatedSection>
      </div>
    );
  }

  const FallbackIcon = iconMap[entity.iconName] || Shield;

  const rosterList = guardianEntry
    ? GUARDIANS_REGISTRY.map((g) => ({ id: g.slug, name: g.name, role: g.role }))
    : agents.map((a) => ({ id: a.id, name: a.name, role: a.role || a.title }));
  const currentIndex = rosterList.findIndex((item) => item.id === entity.id);
  const prevItem = currentIndex > 0 ? rosterList[currentIndex - 1] : null;
  const nextItem = currentIndex >= 0 && currentIndex < rosterList.length - 1 ? rosterList[currentIndex + 1] : null;

  return (
    <div className="flex-1 flex flex-col justify-between w-full selection:bg-mostar-cyan/30 selection:text-mostar-cyan">
      {/* Public Entity Profile: Name & Role only */}
      <section className="relative flex-1 flex items-center pt-28 sm:pt-32 pb-16 overflow-hidden z-10">
        <AnimatedSection animation="fadeUp" className="max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 relative z-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Name & Role Only */}
            <div>
              <button
                onClick={() => navigate(-1)}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 hover:border-mostar-cyan/40 text-xs font-mono text-white/70 hover:text-mostar-cyan transition-all duration-300 mb-8 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>BACK TO REGISTRY</span>
              </button>

              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 tracking-tight">
                {entity.name}
              </h1>
              <p className={`font-display text-xl sm:text-2xl ${entity.color}`}>
                {entity.role}
              </p>
            </div>

            {/* Right: Portrait or Icon Fallback */}
            <div className="relative flex justify-center">
              <div className="relative aspect-[3/4] w-full max-w-sm">
                <div className={`absolute inset-0 bg-gradient-to-t ${entity.gradient} opacity-30 blur-[80px]`} />
                <div className="relative h-full rounded-3xl overflow-hidden border border-white/15 bg-gradient-to-b from-[#11192e]/70 to-[#070b14]/90 p-4 shadow-2xl backdrop-blur-md">
                  <div className="w-full h-full rounded-2xl overflow-hidden bg-black/40 flex items-center justify-center">
                    {entity.image && failedImageId !== entity.id ? (
                      <img
                        src={entity.image}
                        alt={entity.name}
                        className="w-full h-full object-contain drop-shadow-2xl"
                        onError={() => setFailedImageId(entity.id)}
                      />
                    ) : (
                      <div className={`w-36 h-36 rounded-3xl bg-gradient-to-br ${entity.gradient} flex items-center justify-center shadow-2xl border border-white/20`}>
                        <FallbackIcon className="w-16 h-16 text-white" />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </section>

      {/* Navigation to other entities */}
      <section className="py-8 border-t border-[#35577D]/30 bg-[#0b1320]/45 relative z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {prevItem ? (
              <RouterLink
                to={`/agent/${prevItem.id}`}
                className="flex items-center gap-2 text-white/60 hover:text-mostar-cyan transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <div className="text-left">
                  <span className="font-mono text-[10px] text-white/40 uppercase block">Previous</span>
                  <span className="font-display font-medium text-sm text-white block">{prevItem.name}</span>
                  <span className="font-mono text-[11px] text-white/50 block">{prevItem.role}</span>
                </div>
              </RouterLink>
            ) : <div />}

            {nextItem && (
              <RouterLink
                to={`/agent/${nextItem.id}`}
                className="flex items-center gap-2 text-white/60 hover:text-mostar-cyan transition-colors"
              >
                <div className="text-right">
                  <span className="font-mono text-[10px] text-white/40 uppercase block">Next</span>
                  <span className="font-display font-medium text-sm text-white block">{nextItem.name}</span>
                  <span className="font-mono text-[11px] text-white/50 block">{nextItem.role}</span>
                </div>
                <ChevronRight className="w-4 h-4" />
              </RouterLink>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AgentDetail;
