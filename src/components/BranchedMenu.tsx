import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

export interface MenuItem {
  value?: string;
  label: string;
  sublabel?: string;
  badge?: string;
  icon?: React.ComponentType<{ className?: string }> | React.ReactNode;
  children?: MenuItem[];
  isExternal?: boolean;
}

export interface BranchedMenuProps {
  items: MenuItem[];
  defaultOpen?: number[];
  defaultActive?: string;
  activeValue?: string;
  onSelect?: (value: string, item: MenuItem) => void;
  color?: string;
  accentColor?: string;
  lineColor?: string;
  width?: number | string;
  rowHeight?: number;
  indent?: number;
  trunk?: number;
  radius?: number;
  lineWidth?: number;
  fontSize?: number;
  drawDuration?: number;
  foldDuration?: number;
  className?: string;
}

export const BranchedMenu: React.FC<BranchedMenuProps> = ({
  items,
  defaultOpen = [0],
  defaultActive,
  activeValue,
  onSelect,
  color = '#cbd5e1',
  accentColor = '#38bdf8',
  lineColor = '#35577D',
  width = 260,
  rowHeight = 36,
  indent = 36,
  trunk = 14,
  radius = 10,
  lineWidth = 1.5,
  fontSize = 13,
  drawDuration = 400,
  foldDuration = 300,
  className = '',
}) => {
  const [openMap, setOpenMap] = useState<Record<number, boolean>>(() => {
    const initial: Record<number, boolean> = {};
    defaultOpen.forEach((idx) => {
      initial[idx] = true;
    });
    return initial;
  });

  const [selectedVal, setSelectedVal] = useState<string | undefined>(
    activeValue ?? defaultActive
  );

  useEffect(() => {
    if (activeValue !== undefined) {
      setSelectedVal(activeValue);
    }
  }, [activeValue]);

  const toggleParent = (index: number) => {
    setOpenMap((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const handleItemClick = (item: MenuItem) => {
    if (item.value) {
      setSelectedVal(item.value);
      if (onSelect) {
        onSelect(item.value, item);
      }
    }
  };

  const renderIcon = (icon: MenuItem['icon']) => {
    if (!icon) return null;
    if (typeof icon === 'function') {
      const IconComp = icon as React.ComponentType<{ className?: string }>;
      return <IconComp className="w-4 h-4 shrink-0" />;
    }
    if (React.isValidElement(icon)) {
      return icon;
    }
    return null;
  };

  const drawSec = drawDuration / 1000;
  const foldSec = foldDuration / 1000;

  return (
    <div
      className={`relative font-mono select-none ${className}`}
      style={{
        width: typeof width === 'number' ? `${width}px` : width,
        fontSize: `${fontSize}px`,
      }}
    >
      <div className="flex flex-col space-y-1 relative">
        {items.map((parent, pIndex) => {
          const isOpen = !!openMap[pIndex];
          const hasChildren = parent.children && parent.children.length > 0;
          const isParentActive = parent.value && selectedVal === parent.value;

          return (
            <div key={`parent-${pIndex}`} className="flex flex-col relative">
              {/* Parent Item Header */}
              <div
                onClick={() => {
                  if (hasChildren) toggleParent(pIndex);
                  handleItemClick(parent);
                }}
                className={`group flex items-center justify-between px-2.5 py-1.5 rounded-xl cursor-pointer transition-all duration-200 border ${
                  isParentActive
                    ? 'bg-[#16243d] border-[#38bdf8]/80 text-white shadow-[0_0_15px_rgba(56,189,248,0.25)]'
                    : 'bg-[#10192b] border-[#35577D]/60 hover:bg-[#17253f] hover:border-[#38bdf8]/60 text-[#E2E8F0]'
                }`}
                style={{ minHeight: `${rowHeight}px` }}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  {/* Vertical Trunk Start Node */}
                  <span
                    className="w-2 h-2 rounded-full border border-[#35577D] transition-colors shrink-0"
                    style={{
                      backgroundColor: isOpen || isParentActive ? accentColor : lineColor,
                      boxShadow: isOpen || isParentActive ? `0 0 8px ${accentColor}` : 'none',
                    }}
                  />

                  {parent.icon && (
                    <span
                      style={{
                        color: isParentActive ? accentColor : color,
                      }}
                      className="group-hover:text-white transition-colors shrink-0"
                    >
                      {renderIcon(parent.icon)}
                    </span>
                  )}

                  <span
                    className="font-bold leading-snug transition-colors"
                    style={{
                      color: isParentActive ? accentColor : color,
                    }}
                  >
                    {parent.label}
                  </span>
                </div>

                {hasChildren && (
                  <ChevronRight
                    className={`w-3.5 h-3.5 transition-transform duration-300 text-[#94A3B8] group-hover:text-white shrink-0 ${
                      isOpen ? 'rotate-90' : ''
                    }`}
                  />
                )}
              </div>

              {/* Children Container with SVG Branch Lines */}
              <AnimatePresence initial={false}>
                {hasChildren && isOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{
                      height: { duration: isOpen ? drawSec : foldSec, ease: 'easeInOut' },
                      opacity: { duration: 0.2 },
                    }}
                    className="relative overflow-hidden pl-2"
                  >
                    {/* SVG Branch Lines Canvas overlay */}
                    <svg
                      className="absolute left-0 top-0 w-full h-full pointer-events-none z-0"
                      style={{ overflow: 'visible' }}
                    >
                      {/* Vertical Trunk Line */}
                      <motion.line
                        x1={trunk}
                        y1={0}
                        x2={trunk}
                        y2={parent.children!.length * (rowHeight + 4) - rowHeight / 2}
                        stroke={lineColor}
                        strokeWidth={lineWidth}
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        exit={{ pathLength: 0 }}
                        transition={{ duration: drawSec, ease: 'easeInOut' }}
                      />

                      {/* Branch Curves for each child */}
                      {parent.children!.map((child, cIndex) => {
                        const childCenterY = (cIndex + 0.5) * (rowHeight + 4);
                        const isChildActive = child.value && selectedVal === child.value;

                        // Curved Path from Trunk (x=trunk) bending right to child item (x=indent)
                        const startY = 0;
                        const bendY = childCenterY - radius;
                        const endX = indent - 8;

                        const pathData = `M ${trunk} ${startY} L ${trunk} ${bendY} Q ${trunk} ${childCenterY} ${trunk + radius} ${childCenterY} L ${endX} ${childCenterY}`;

                        return (
                          <g key={`branch-${cIndex}`}>
                            <motion.path
                              d={pathData}
                              fill="none"
                              stroke={isChildActive ? accentColor : lineColor}
                              strokeWidth={isChildActive ? lineWidth + 0.5 : lineWidth}
                              strokeLinecap="round"
                              initial={{ pathLength: 0, opacity: 0 }}
                              animate={{ pathLength: 1, opacity: 1 }}
                              exit={{ pathLength: 0, opacity: 0 }}
                              transition={{ duration: drawSec, ease: 'easeInOut', delay: cIndex * 0.05 }}
                            />
                            {/* Terminal Branch Glow Node for Active Child */}
                            {isChildActive && (
                              <motion.circle
                                cx={endX}
                                cy={childCenterY}
                                r={2.5}
                                fill={accentColor}
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                style={{ filter: `drop-shadow(0 0 6px ${accentColor})` }}
                              />
                            )}
                          </g>
                        );
                      })}
                    </svg>

                    {/* Child List */}
                    <div className="flex flex-col space-y-1 relative z-10 pt-1" style={{ paddingLeft: `${indent}px` }}>
                      {parent.children!.map((child, cIndex) => {
                        const isChildActive = child.value && selectedVal === child.value;

                        return (
                          <div
                            key={child.value || `child-${cIndex}`}
                            onClick={() => handleItemClick(child)}
                            className={`group flex items-center justify-between px-2.5 py-1 rounded-lg cursor-pointer transition-all duration-150 border ${
                              isChildActive
                                ? 'bg-[#16243d] border-[#38bdf8] text-white shadow-[0_2px_12px_rgba(56,189,248,0.25)]'
                                : 'bg-[#0d1626] border-[#35577D]/45 hover:bg-[#142038] hover:border-[#35577D]/80 text-[#E2E8F0]'
                            }`}
                            style={{ minHeight: `${rowHeight}px` }}
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              {child.icon && (
                                <span
                                  className="transition-colors group-hover:text-white shrink-0"
                                  style={{
                                    color: isChildActive ? accentColor : color,
                                  }}
                                >
                                  {renderIcon(child.icon)}
                                </span>
                              )}
                              <span
                                className="font-medium leading-snug transition-colors"
                                style={{
                                  color: isChildActive ? accentColor : color,
                                }}
                              >
                                {child.label}
                              </span>
                            </div>

                            {child.badge && (
                              <span className="px-1.5 py-0.5 rounded text-[9px] font-mono bg-[#142038] border border-[#35577D]/60 text-[#93C5FD] shrink-0 ml-1">
                                {child.badge}
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default BranchedMenu;
