import { useEffect, useRef, useState } from 'react';
import { useParams, Link as RouterLink, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  ExternalLink, 
  Shield, 
  Heart, 
  BookOpen, 
  Scale, 
  Flame, 
  Check, 
  ChevronRight 
} from 'lucide-react';
import { getGuardianById, guardians, getRelatedGuardians } from '../data/guardians';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ChatBot from '@/components/ChatBot';
import BackgroundField from '@/components/BackgroundField';
import { GuardianPetitionForm } from '../components/GuardianPetitionForm';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  sentinel: Shield,
  healer: Heart,
  archivist: BookOpen,
  balancer: Scale,
  flameborn: Flame
};

const PARTICLES = Array.from({ length: 15 }, (_, i) => ({
  id: i,
  left: `${((i * 37 + 13) % 94) + 3}%`,
  top: `${((i * 53 + 29) % 94) + 3}%`,
  delay: `${(i * 0.4) % 5}s`,
  duration: `${4 + (i * 0.5) % 4}s`,
}));

const GuardianDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const guardian = id ? getGuardianById(id) : undefined;
  const [scrollY, setScrollY] = useState(0);
  const [productState, setProductState] = useState<{ id: string | undefined; index: number }>({
    id,
    index: 0,
  });
  const activeProduct = productState.id === id ? productState.index : 0;
  const setActiveProduct = (idx: number) => setProductState({ id, index: idx });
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

  if (!guardian) {
    return (
      <div className="min-h-screen bg-[#070b14] text-white flex flex-col justify-between">
        <Navbar />
        <div className="flex-1 flex items-center justify-center p-6 text-center">
          <div className="max-w-md p-8 rounded-2xl glassmorphism border border-white/10">
            <h1 className="font-display font-bold text-3xl text-white mb-3">Guardian Not Found</h1>
            <p className="text-white/60 mb-6 text-sm">The Guardian requested does not exist in the MoStar covenant registry.</p>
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

  const relatedGuardians = getRelatedGuardians(guardian);
  const currentIndex = guardians.findIndex(g => g.id === guardian.id);
  const prevGuardian = currentIndex > 0 ? guardians[currentIndex - 1] : null;
  const nextGuardian = currentIndex < guardians.length - 1 ? guardians[currentIndex + 1] : null;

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
          {/* Background */}
          <div className="absolute inset-0 z-0">
            <div className={`absolute inset-0 bg-gradient-to-br ${guardian.gradient} opacity-15`} />
            <div className="absolute inset-0 bg-gradient-to-b from-[#070b14]/90 via-[#070b14]/60 to-[#070b14]" />
          </div>

          {/* Animated particles */}
          <div className="absolute inset-0 z-10 overflow-hidden pointer-events-none">
            {PARTICLES.map((p) => (
              <div
                key={p.id}
                className={`absolute w-1 h-1 rounded-full animate-float ${guardian.color.replace('text-', 'bg-')}/40`}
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
            {/* Left: Image */}
            <div className="relative flex justify-center order-2 lg:order-1">
              <div className="relative aspect-[3/4] w-full max-w-md">
                {/* Glow effect */}
                <div className={`absolute inset-0 bg-gradient-to-t ${guardian.gradient} opacity-30 blur-[80px]`} />
                
                {/* High-tech pedestal & image */}
                <div className="relative rounded-3xl overflow-hidden border border-white/15 bg-gradient-to-b from-[#11192e]/60 to-[#070b14]/90 p-4 shadow-2xl backdrop-blur-md">
                  <div className="w-full h-full rounded-2xl overflow-hidden bg-black/40 flex items-center justify-center">
                    <img
                      src={guardian.image}
                      alt={guardian.name}
                      className="w-full h-full object-contain drop-shadow-2xl"
                    />
                  </div>
                  <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1 rounded-full bg-black/70 border border-white/10 text-[11px] font-mono text-mostar-cyan">
                    <span className="w-2 h-2 rounded-full bg-mostar-green animate-pulse" />
                    GUARDIAN NODE ONLINE
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Content */}
            <div className="order-1 lg:order-2">
              {/* Back button */}
              <button 
                onClick={() => navigate(-1)}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 hover:border-mostar-cyan/40 text-xs font-mono text-white/70 hover:text-mostar-cyan transition-all duration-300 mb-8"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>BACK TO GUARDIANS</span>
              </button>

              {/* Domain badge */}
              <div className="flex items-center gap-3 mb-4">
                <span className="px-3.5 py-1 rounded-full bg-mostar-cyan/10 border border-mostar-cyan/30 text-mostar-cyan font-mono text-xs uppercase tracking-[2px]">
                  {guardian.domain} Domain
                </span>
              </div>

              {/* Name & Title */}
              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-2 tracking-tight">
                {guardian.name}
              </h1>
              <p className={`font-display text-xl sm:text-2xl ${guardian.color} mb-6`}>
                {guardian.title}
              </p>

              {/* Quote */}
              <blockquote className="relative pl-4 border-l-2 border-mostar-cyan/60 mb-6 py-1">
                <p className="text-lg text-white/90 italic font-display">"{guardian.quote}"</p>
              </blockquote>

              {/* Description */}
              <p className="text-white/70 leading-relaxed mb-6 max-w-xl text-base">
                {guardian.description}
              </p>

              {/* Visual Vibe */}
              <div className="mb-6 p-4 rounded-xl bg-white/[0.02] border border-white/10">
                <span className="font-mono text-xs tracking-wider text-mostar-light-blue uppercase block mb-1">
                  Architectural Tone
                </span>
                <p className="text-white/80 text-sm italic">{guardian.visualVibe}</p>
              </div>

              {/* Manifestation */}
              <div className="relative p-5 rounded-2xl glassmorphism border border-white/10 mb-8">
                <span className="font-mono text-xs tracking-wider text-white/40 uppercase block mb-2">
                  System Manifestation
                </span>
                <p className="text-white/90 text-sm leading-relaxed">{guardian.manifestation}</p>
              </div>

              {/* Petition CTA */}
              <div className="flex items-center gap-4">
                <a
                  href="#guardian-petition-interface"
                  className="button-cyber inline-flex items-center gap-2"
                >
                  <span>Petition Guardian {guardian.name}</span>
                  <ChevronRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-20 relative border-t border-white/10 bg-white/[0.01]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="px-4 py-1.5 rounded-full bg-mostar-cyan/10 border border-mostar-cyan/30 text-mostar-cyan font-mono text-xs uppercase tracking-[2px] inline-block mb-3">
              Deployments
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white">
              What This Guardian Becomes
            </h2>
          </div>

          {/* Product Selector */}
          <div className="flex flex-wrap justify-center gap-3 mb-10 max-w-4xl mx-auto">
            {guardian.products.map((product, i) => (
              <button
                key={i}
                onClick={() => setActiveProduct(i)}
                className={`px-5 py-2.5 rounded-xl text-sm font-mono tracking-wider transition-all duration-300 border ${
                  activeProduct === i
                    ? 'bg-mostar-cyan/20 border-mostar-cyan text-white shadow-[0_0_15px_rgba(0,212,255,0.2)] font-semibold'
                    : 'bg-white/5 border-white/10 text-white/70 hover:bg-white/10'
                }`}
              >
                {product.name}
              </button>
            ))}
          </div>

          {/* Active Product Display */}
          <div className="max-w-4xl mx-auto">
            <div className="p-8 rounded-2xl glassmorphism border border-white/10">
              <h3 className="font-display text-2xl font-bold text-white mb-3">
                {guardian.products[activeProduct].name}
              </h3>
              <p className="text-white/70 mb-6 text-sm leading-relaxed">
                {guardian.products[activeProduct].description}
              </p>
              
              <span className="font-mono text-xs tracking-wider text-mostar-cyan uppercase block mb-4">
                Guaranteed Operational Safeguards
              </span>
              <ul className="grid md:grid-cols-2 gap-3">
                {guardian.products[activeProduct].features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/5">
                    <Check className={`w-4 h-4 ${guardian.color} flex-shrink-0 mt-0.5`} />
                    <span className="text-white/80 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* User Benefit */}
          <div className="mt-10 max-w-3xl mx-auto text-center">
            <div className="p-6 rounded-2xl glassmorphism border border-mostar-cyan/30 bg-gradient-to-b from-mostar-cyan/5 to-transparent">
              <span className="font-mono text-xs tracking-wider text-mostar-cyan uppercase block mb-2">
                Operational Promise
              </span>
              <p className="text-lg text-white italic font-display">"{guardian.userBenefit}"</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 relative border-t border-white/10 bg-[#060910]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mb-10 text-center">
            Impact Metrics
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {guardian.stats.map((stat, i) => (
              <div 
                key={i}
                className="text-center p-6 rounded-2xl glassmorphism border border-white/10"
              >
                <div className={`font-display text-3xl sm:text-4xl font-bold ${guardian.color} mb-2`}>
                  {stat.value.toLocaleString()}
                </div>
                <div className="font-mono text-xs text-white/60 uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Covenant Petition & Ethical Audit Form Section */}
      <section id="guardian-petition-interface" className="py-20 relative border-t border-b border-white/10 bg-black/40">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <GuardianPetitionForm guardian={guardian} />
        </div>
      </section>

      {/* Related Guardians */}
      {relatedGuardians.length > 0 && (
        <section className="py-20 relative bg-white/[0.01]">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mb-8 text-center">
              Adjacent Guardians
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              {relatedGuardians.map((related) => {
                const RelatedIcon = iconMap[related.id] || Shield;
                return (
                  <RouterLink
                    key={related.id}
                    to={`/guardian/${related.id}`}
                    className="group p-6 rounded-2xl glassmorphism border border-white/10 hover:border-mostar-cyan/40 transition-all duration-300 block"
                  >
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${related.gradient} flex items-center justify-center mb-4 group-hover:scale-105 transition-transform shadow-md`}>
                      <RelatedIcon className="w-6 h-6 text-white" />
                    </div>
                    <h4 className="font-display text-xl font-bold text-white mb-1">
                      {related.name}
                    </h4>
                    <p className={`text-xs font-mono ${related.color} mb-2`}>{related.title}</p>
                    <p className="text-white/60 text-xs line-clamp-2 leading-relaxed">{related.description}</p>
                  </RouterLink>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Navigation to other guardians */}
      <section className="py-8 border-t border-white/10 bg-[#070b14]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="flex justify-between items-center">
            {prevGuardian ? (
              <RouterLink 
                to={`/guardian/${prevGuardian.id}`}
                className="flex items-center gap-2 text-white/60 hover:text-mostar-cyan transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <div className="text-left">
                  <span className="font-mono text-[10px] text-white/40 uppercase block">Previous Guardian</span>
                  <span className="font-display font-medium text-sm text-white">{prevGuardian.name}</span>
                </div>
              </RouterLink>
            ) : <div />}
            
            {nextGuardian && (
              <RouterLink 
                to={`/guardian/${nextGuardian.id}`}
                className="flex items-center gap-2 text-white/60 hover:text-mostar-cyan transition-colors"
              >
                <div className="text-right">
                  <span className="font-mono text-[10px] text-white/40 uppercase block">Next Guardian</span>
                  <span className="font-display font-medium text-sm text-white">{nextGuardian.name}</span>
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

export default GuardianDetail;
