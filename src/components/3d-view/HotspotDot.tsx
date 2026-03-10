import { motion } from 'framer-motion';
import type { POI } from './data';
import { CATEGORY_COLORS } from './data';

interface Props {
  poi: POI;
  isVisible: boolean;
  isSelected: boolean;
  isHovered: boolean;
  isDimmed: boolean;
  onClick: () => void;
  onHover: (hovered: boolean) => void;
}

export default function HotspotDot({
  poi,
  isVisible,
  isSelected,
  isHovered,
  isDimmed,
  onClick,
  onHover,
}: Props) {
  const color = CATEGORY_COLORS[poi.category] || '#4CAF50';
  const isActive = isSelected || isHovered;
  const dotOpacity = isDimmed ? 0.35 : 1;
  const labelOpacity = isDimmed ? 0.72 : isActive ? 1 : 0.82;
  const labelOffsetX = poi.labelOffset?.x ?? 0;
  const labelOffsetY = poi.labelOffset?.y ?? 0;

  return (
    <motion.div
      className="absolute"
      style={{
        left: `${poi.hero.x * 100}%`,
        top: `${poi.hero.y * 100}%`,
      }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{
        opacity: isVisible ? 1 : 0,
        scale: isVisible ? 1 : 0,
      }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
    >
      {/* Hit area — centered on the POI point, enlarged for easier clicks */}
      <div
        className="absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center cursor-pointer"
        style={{ width: 64, height: 64, opacity: dotOpacity }}
        onClick={onClick}
        onMouseEnter={() => onHover(true)}
        onMouseLeave={() => onHover(false)}
      >
        {/* Idle pulse ring */}
        {!isActive && (
          <motion.span
            className="absolute rounded-full pointer-events-none"
            style={{ width: 32, height: 32, border: `1.5px solid ${color}` }}
            animate={{ scale: [1, 2, 1], opacity: [0.6, 0, 0.6] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          />
        )}

        {/* Active ring */}
        {isActive && (
          <motion.span
            className="absolute rounded-full pointer-events-none"
            style={{ border: `2px solid ${color}` }}
            initial={{ width: 32, height: 32, opacity: 0 }}
            animate={{ width: 48, height: 48, opacity: 0.7 }}
            transition={{ duration: 0.22 }}
          />
        )}

        {/* Glow */}
        <span
          className="absolute rounded-full pointer-events-none transition-all duration-200"
          style={{
            width: isActive ? 40 : 24,
            height: isActive ? 40 : 24,
            background: `radial-gradient(circle, ${color}50 0%, transparent 70%)`,
          }}
        />

        {/* Core dot */}
        <span
          className="relative rounded-full z-10 transition-all duration-200"
          style={{
            width: isActive ? 18 : 12,
            height: isActive ? 18 : 12,
            backgroundColor: color,
            boxShadow: `0 0 ${isActive ? 18 : 10}px ${color}90`,
          }}
        />
      </div>

      {/* Floating label */}
      {isVisible && (
        <motion.div
          className="absolute left-1/2 -translate-x-1/2 pointer-events-none whitespace-nowrap"
          style={{ bottom: 38 - labelOffsetY, marginLeft: labelOffsetX }}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: labelOpacity, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          <span
            className="inline-block px-3 py-1.5 bg-black/80 backdrop-blur-xl text-[10px] font-semibold uppercase tracking-wider border border-white/[0.08] shadow-2xl rounded-full"
            style={{ color }}
          >
            {poi.title}
          </span>
        </motion.div>
      )}
    </motion.div>
  );
}
