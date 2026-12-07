import { useState } from 'react';
import { useParams, Link as RouterLink } from 'react-router-dom';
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
  const guardianEntry = id ? getGuardianBySlug(id) : undefined;
  const legacyAgent = id ? getAgentById(id) : undefined;
  const [failedImageId, setFailedImageId] = useState<string | null>(null);

  const entity = guardianEntry
    ? {
        id: guardianEntry.slug,
        name: guardianEntry.name,
        role: guardianEntry.role,
        description: guardianEntry.whatItDoes,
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
        description: undefined,
        image: legacyAgent.image,
        iconName: 'Activity',
        gradient: legacyAgent.gradient,
        color: legacyAgent.color,
      }
    : undefined;

  if (!entity) {
    return (
      <div className="flex-1 flex items-center justify-center p-6 text-center pt-32 pb-20">
        <AnimatedSection animation="scaleUp" className="max-w-md p-8 rounded-2xl bg-[#0d1526] border border-[#35577D]/50 shadow-2xl">
          <h1 className="font-display font-bold text-3xl text-white mb-3">Guardian Not Found</h1>
          <p className="text-slate-300 mb-6 text-sm">The requested Guardian does not exist in the MoStar public registry.</p>
          <RouterLink to="/guardians" className="button-cyber inline-block">
            Back to Guardians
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
      {/* Public Guardian Profile: Portrait + Solid Panel (Name, Role, Role Description only) */}
      <section className="relative flex-1 flex items-center pt-28 sm:pt-32 pb-16 overflow-hidden z-10">
        <AnimatedSection animation="fadeUp" className="max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 relative z-20">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left: Portrait or Icon Fallback */}
            <div className="lg:col-span-5 relative flex justify-center">
              <div className="relative aspect-[3/4] w-full max-w-sm">
                <div className="relative h-full rounded-3xl overflow-hidden border border-[#35577D]/55 bg-[#0d1526] p-4 shadow-2xl">
                  <div className="w-full h-full rounded-2xl overflow-hidden bg-[#060a14] flex items-center justify-center">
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

            {/* Right: Solid Panel with Back to Guardians, Name, Role, and Role Description */}
            <div className="lg:col-span-7">
              <div className="bg-[#0d1526] border border-[#35577D]/55 rounded-3xl p-6 sm:p-10 shadow-2xl">
                <RouterLink
                  to="/guardians"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-white/15 bg-white/5 hover:bg-white/10 hover:border-mostar-cyan/50 text-xs font-mono text-slate-200 hover:text-mostar-cyan transition-all duration-300 mb-8"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back to Guardians</span>
                </RouterLink>

                <h1 className="font-display text-4xl sm:text-5xl font-bold text-white mb-3 tracking-tight">
                  {entity.name}
                </h1>
                <p className={`font-display text-xl sm:text-2xl ${entity.color} mb-6`}>
                  {entity.role}
                </p>

                <div className="pt-6 border-t border-white/10 min-h-[5.5rem]">
                  {entity.description ? (
                    <p className="text-base sm:text-lg text-slate-200 leading-relaxed font-sans">
                      {entity.description}
                    </p>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </section>

      {/* Navigation to other entities */}
      <section className="py-8 border-t border-[#35577D]/45 bg-[#0a101d]/95 relative z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center gap-4">
            {prevItem ? (
              <RouterLink
                to={`/agent/${prevItem.id}`}
                className="flex items-center gap-3 text-slate-300 hover:text-mostar-cyan transition-colors"
              >
                <ArrowLeft className="w-4 h-4 shrink-0" />
                <div className="text-left">
                  <span className="font-mono text-[10px] text-slate-400 uppercase block">Previous</span>
                  <span className="font-display font-medium text-sm text-white block">{prevItem.name}</span>
                  <span className="font-mono text-[11px] text-slate-300 block">{prevItem.role}</span>
                </div>
              </RouterLink>
            ) : <div />}

            {nextItem && (
              <RouterLink
                to={`/agent/${nextItem.id}`}
                className="flex items-center gap-3 text-slate-300 hover:text-mostar-cyan transition-colors text-right"
              >
                <div className="text-right">
                  <span className="font-mono text-[10px] text-slate-400 uppercase block">Next</span>
                  <span className="font-display font-medium text-sm text-white block">{nextItem.name}</span>
                  <span className="font-mono text-[11px] text-slate-300 block">{nextItem.role}</span>
                </div>
                <ChevronRight className="w-4 h-4 shrink-0" />
              </RouterLink>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AgentDetail;
