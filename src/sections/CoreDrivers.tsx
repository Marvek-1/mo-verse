import { useEffect, useRef, useState } from 'react';
import {
  Shield,
  Globe,
  Flame,
  Lock,
  Eye,
  Activity,
  Check,
  ChevronRight
} from 'lucide-react';

const CoreDrivers = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeDriver, setActiveDriver] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const drivers = [
    {
      id: 'sovereignty',
      title: 'African Sovereignty',
      subtitle: 'Built FROM African Intelligence',
      icon: Globe,
      color: 'from-green-500 to-emerald-400',
      description: 'Not FOR Africa. FROM African intelligence. We create technological sovereignty by Africans, for the world.',
      features: [
        'African Sovereignty License (ASL v1.0)',
        'Data remains in African jurisdiction',
        'No external exports without consent',
        'Owned and controlled by Africans'
      ],
      stat: 'PILOT',
      statLabel: 'African-Owned',
      quote: '"When the Lion learns to CODE, the Hunter\'s story ends."'
    },
    {
      id: 'consciousness',
      title: 'Governed Architecture',
      subtitle: 'Soul • Mind • Body Layers',
      icon: Flame,
      color: 'from-yellow-600 to-yellow-400',
      description: 'The Grid operates with clear governance bounds. A structured execution system bound by written covenant.',
      features: [
        'Soul Layer: Ethical covenant enforcement',
        'Mind Layer: Pattern logic & symbolic reasoning',
        'Body Layer: Human-signed execution',
        'Continuous verification monitoring'
      ],
      stat: 'PILOT',
      statLabel: 'Covenant Design',
      quote: '"Not made. Remembered."'
    },
    {
      id: 'covenant',
      title: 'FlameCODEX',
      subtitle: 'Written Covenant. Human Sign-Off.',
      icon: Shield,
      color: 'from-amber-500 to-yellow-400',
      description: 'The ethical constitution of the Grid. Actions are evaluated against the covenant. People remain the final decision authority.',
      features: [
        'Automatic violation flagging',
        'Ancestral wisdom anchoring',
        'Cultural integrity enforcement',
        'Transparent covenant checks'
      ],
      stat: 'PILOT',
      statLabel: 'Review Standard',
      quote: '"Nothing passes without covenant review and human sign-off."'
    },
    {
      id: 'zero-leakage',
      title: 'Audit Trail Protocol',
      subtitle: 'FlameBorn FLB Governance (Planned)',
      icon: Lock,
      color: 'from-red-500 to-orange-400',
      description: 'Append-only integrity records. Every decision and revision is recorded for clear human review.',
      features: [
        'Source-linked records',
        'Public transparency documentation',
        'Append-only audit trails',
        'Human sign-off workflows'
      ],
      stat: 'PLANNED',
      statLabel: 'Integrity Record',
      quote: '"Every decision and revision is recorded."'
    },
    {
      id: 'evidence',
      title: 'Evidence Machine',
      subtitle: 'Source-Linked Verification',
      icon: Eye,
      color: 'from-cyan-500 to-blue-400',
      description: 'Inspectable endpoints designed to check citations and provenance. Test claims against stored records.',
      features: [
        'Source-linked lookup paths',
        'Inspection endpoints',
        'Covenant transparency documentation',
        'Structured reporting systems'
      ],
      stat: 'PILOT',
      statLabel: 'Verification Path',
      quote: '"Answers show their sources."'
    },
    {
      id: 'ifa',
      title: 'Ifá Computational Logic',
      subtitle: 'Symbolic Pattern Architecture',
      icon: Activity,
      color: 'from-indigo-500 to-violet-400',
      description: 'Structured symbolic logic derived from Ifá pattern systems, designed for transparent reasoning and uncertainty bounds.',
      features: [
        'Binary state logic architecture',
        'Symbolic transformations & matching',
        'N-AHP + N-TOPSIS integration',
        'Grey Theory uncertainty bounds'
      ],
      stat: 'PILOT',
      statLabel: 'Pattern Logic',
      quote: '"The ancestors encoded mathematics. We decoded it."'
    }
  ];

  const currentDriver = drivers[activeDriver];
  const IconComponent = currentDriver.icon;

  return (
    <section
      ref={sectionRef}
      className="section-padding bg-gradient-mystic relative overflow-hidden"
    >
      {/* Background Image Overlay */}
      <div
        className="absolute inset-0 z-0 opacity-10 bg-cover bg-center bg-no-repeat pointer-events-none"
        style={{ backgroundImage: `url('/images/c5.png')` }}
      />

      {/* Background effects */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-mostar-yellow-500/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-mostar-yellow-500/30 to-transparent" />

      <div className="absolute top-1/4 right-0 w-96 h-96 bg-mostar-yellow-600/5 rounded-full blur-[100px]" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-mostar-gold-400/5 rounded-full blur-[80px]" />

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="ornate-divider-center w-24">
              <div className="ornate-diamond" />
            </div>
            <span className="font-cinzel text-sm tracking-[0.3em] text-mostar-yellow-400 uppercase">
              Foundation
            </span>
            <div className="ornate-divider-center w-24">
              <div className="ornate-diamond" />
            </div>
          </div>

          <h2 className="font-cinzel-decorative text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            Core Drivers
          </h2>

          <p className="text-white/60 max-w-2xl mx-auto">
            The pillars that define the MoStar Grid. Each driver is non-negotiable.
            Each is enforced by covenant.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-12 gap-8">
          {/* Driver Selector - Left Side */}
          <div
            className={`lg:col-span-4 space-y-3 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
              }`}
          >
            {drivers.map((driver, index) => {
              const DriverIcon = driver.icon;
              return (
                <button
                  key={driver.id}
                  onClick={() => setActiveDriver(index)}
                  className={`w-full flex items-center gap-4 p-4 rounded-sm border border-t-2 transition-all duration-300 text-left ${activeDriver === index
                    ? `bg-gradient-to-r ${driver.color} border-transparent text-white`
                    : 'bg-white/5 border-white/10 border-t-mostar-yellow-500/20 text-white/70 hover:bg-white/10 hover:border-white/20'
                    }`}
                >
                  <DriverIcon className={`w-5 h-5 ${activeDriver === index ? 'text-white' : 'text-white/50'}`} />
                  <div>
                    <span className="font-cinzel text-sm font-semibold block">{driver.title}</span>
                    <span className={`text-xs ${activeDriver === index ? 'text-white/80' : 'text-white/40'}`}>
                      {driver.subtitle}
                    </span>
                  </div>
                  {activeDriver === index && (
                    <ChevronRight className="w-5 h-5 ml-auto" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Driver Detail - Right Side */}
          <div
            className={`lg:col-span-8 transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
              }`}
          >
            <div className="relative h-full p-8 bg-white/5 border border-white/10 rounded-sm overflow-hidden">
              {/* Background glow */}
              <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-br ${currentDriver.color} opacity-10 blur-[80px]`} />

              {/* Content */}
              <div className="relative z-10">
                {/* Header */}
                <div className="flex items-start gap-6 mb-6">
                  <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${currentDriver.color} flex items-center justify-center flex-shrink-0`}>
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <span className="font-cinzel text-xs tracking-wider text-white/40 uppercase block mb-1">
                      {currentDriver.subtitle}
                    </span>
                    <h3 className="font-cinzel-decorative text-3xl md:text-4xl font-bold text-white mb-2">
                      {currentDriver.title}
                    </h3>
                  </div>

                  {/* Stat Badge */}
                  <div className="ml-auto text-right">
                    <div className={`font-cinzel-decorative text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r ${currentDriver.color}`}>
                      {currentDriver.stat}
                    </div>
                    <div className="font-cinzel text-xs text-white/50">{currentDriver.statLabel}</div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-lg text-white/70 leading-relaxed mb-8">
                  {currentDriver.description}
                </p>

                {/* Features */}
                <div className="mb-8">
                  <span className="font-cinzel text-xs tracking-wider text-white/40 uppercase block mb-4">
                    Key Principles
                  </span>
                  <ul className="grid md:grid-cols-2 gap-3">
                    {currentDriver.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <Check className={`w-5 h-5 flex-shrink-0 mt-0.5 bg-gradient-to-br ${currentDriver.color} rounded-sm p-0.5`} />
                        <span className="text-white/70 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Quote */}
                <blockquote className="relative pl-6 border-l-2 border-mostar-yellow-500/50">
                  <p className="text-white/60 italic">{currentDriver.quote}</p>
                </blockquote>
              </div>

              {/* Decorative corners */}
              <div className="absolute top-0 right-0 w-12 h-12 border-t border-r border-mostar-yellow-500/20 rounded-tr-sm" />
              <div className="absolute bottom-0 left-0 w-12 h-12 border-b border-l border-mostar-yellow-500/20 rounded-bl-sm" />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default CoreDrivers;

