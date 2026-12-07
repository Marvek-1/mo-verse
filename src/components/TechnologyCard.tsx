import React from 'react';

interface TechnologyCardProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
  logo?: string;
  features: string[];
  color?: string;
  status?: string;
  subtitle?: string;
  delay?: number;
}

const TechnologyCard: React.FC<TechnologyCardProps> = ({
  title,
  description,
  icon,
  logo,
  features,
  status = 'PILOT',
  subtitle,
}) => {
  const moduleSlug = title.split(' ')[0].toLowerCase().replace(/[^a-z0-9_$-]/g, '');

  return (
    <div
      data-cursor="pointer"
      className="group relative overflow-hidden rounded-2xl border border-[#35577D]/30 hover:border-[#2C5364]/70 p-4 transition-all duration-300 hover:translate-y-[-2px] hover:shadow-[0_16px_40px_rgba(15,32,39,0.85)] cursor-pointer h-full flex flex-col justify-between"
      style={{
        background: 'linear-gradient(145deg, rgba(20, 30, 48, 0.88) 0%, rgba(24, 38, 56, 0.82) 40%, rgba(15, 32, 39, 0.94) 100%)',
        backdropFilter: 'blur(16px)',
      }}
    >
      {/* Sleek specular light sheen on hover */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.04] to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 pointer-events-none" />

      {/* Top Half: Header & Title & Description */}
      <div>
        {/* Header: Icon + Status Pill */}
        <div className="flex items-center justify-between mb-3 relative z-10">
          <div className="p-2 rounded-xl bg-gradient-to-br from-[#35577D]/30 to-[#2C5364]/20 border border-[#35577D]/40 text-[#93C5FD] flex items-center justify-center shrink-0 shadow-[inset_0_1px_1px_rgba(255,255,255,0.15)]">
            {logo ? (
              <img src={logo} alt={title} className="h-5 w-5 object-contain rounded" />
            ) : (
              <div className="h-5 w-5 flex items-center justify-center [&>svg]:h-5 [&>svg]:w-5">
                {icon}
              </div>
            )}
          </div>
          <span className="font-mono text-[9px] tracking-[2px] uppercase px-2.5 py-0.5 rounded-full border border-[#35577D]/45 bg-[#0F2027]/85 text-[#E2E8F0] font-bold shadow-[0_2px_10px_rgba(15,32,39,0.6)]">
            {status}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-sm font-display font-bold text-white line-clamp-1 mb-1 transition-colors duration-200 group-hover:text-[#93C5FD]" title={title}>
          {title}
        </h3>
        {subtitle && (
          <p className="text-[10px] text-[#94A3B8]/70 font-mono line-clamp-1 mb-1">{subtitle}</p>
        )}

        {/* Description: Uniform 2 lines clamped */}
        <p className="text-[11px] text-[#CBD5E1]/75 leading-relaxed line-clamp-2 h-8 mb-2.5 font-light">
          {description}
        </p>
      </div>

      {/* Bottom Half: Features + Telemetry Prompt */}
      <div className="relative z-10 pt-1">
        {/* Feature Pills: Grand Luxury Styling */}
        <div className="flex flex-wrap gap-1.5 h-[42px] overflow-hidden items-start mb-2">
          {features.slice(0, 4).map((feature, index) => (
            <div
              key={index}
              className="inline-flex items-center space-x-1.5 px-2 py-0.5 rounded-full border border-[#35577D]/30 bg-[#141E30]/70 text-[9px] text-[#E2E8F0] shadow-sm"
            >
              <span className="h-1 w-1 rounded-full bg-[#35577D] shrink-0" />
              <span className="truncate max-w-[95px]">{feature}</span>
            </div>
          ))}
        </div>

        {/* Telemetry module command prompt */}
        <div className="pt-2 border-t border-[#35577D]/20 flex items-center justify-between font-mono text-[9px] text-[#94A3B8]/50 group-hover:text-[#CBD5E1] transition-colors">
          <span className="truncate">{`> ${moduleSlug}_module.init();`}</span>
          <span className="h-1.5 w-1.5 rounded-full bg-[#2C5364] animate-pulse shrink-0 ml-1 shadow-[0_0_8px_#2C5364]" />
        </div>
      </div>
    </div>
  );
};

export default TechnologyCard;
