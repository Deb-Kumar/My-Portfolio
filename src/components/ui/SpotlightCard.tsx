import React, { useState } from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { useTheme } from '../../hooks/useTheme';

interface SpotlightCardProps extends Omit<HTMLMotionProps<'div'>, 'children'> {
  children: React.ReactNode;
  as?: 'div' | 'article';
  spotlightColor?: string;
}

/**
 * Glassmorphic container with a GPU-friendly pointer-tracked radial border/surface glow.
 */
export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  as = 'div',
  className = '',
  spotlightColor,
  onMouseMove,
  onMouseLeave,
  ...rest
}) => {
  const { isDark } = useTheme();
  const [spot, setSpot] = useState<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false
  });

  const resolvedSpotlight =
    spotlightColor ?? (isDark ? 'rgba(0, 242, 254, 0.14)' : 'rgba(2, 132, 199, 0.10)');

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setSpot({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
      active: true
    });
    onMouseMove?.(event);
  };

  const handleMouseLeave = (event: React.MouseEvent<HTMLDivElement>) => {
    setSpot((prev) => ({ ...prev, active: false }));
    onMouseLeave?.(event);
  };

  return (
    <motion.div
      role={as === 'article' ? 'article' : undefined}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group relative overflow-hidden rounded-[20px] border border-black/10 bg-white/90 shadow-[0_12px_32px_rgba(15,23,42,0.06)] backdrop-blur-md transition-colors duration-300 hover:border-sky-600/35 dark:border-slate-400/15 dark:bg-[#0e131e]/75 dark:shadow-none dark:hover:border-[#00f2fe]/35 ${className}`}
      {...rest}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${spot.x}px ${spot.y}px, ${resolvedSpotlight}, transparent 72%)`
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
};
