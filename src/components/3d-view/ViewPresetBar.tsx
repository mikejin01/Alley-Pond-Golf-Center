import { motion } from 'framer-motion';
import { ZoomIn, ZoomOut, RotateCcw, Box } from 'lucide-react';
import { ACCENT } from './data';

interface Props {
  zoom: number;
  tiltEnabled: boolean;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onReset: () => void;
  onToggleTilt: () => void;
}

export default function ZoomBar({
  zoom,
  tiltEnabled,
  onZoomIn,
  onZoomOut,
  onReset,
  onToggleTilt,
}: Props) {
  return (
    <motion.div
      className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2, ease: 'easeOut' }}
    >
      <div
        className="flex items-center gap-1 px-2 py-1.5 rounded-full border border-white/[0.08]"
        style={{
          background: 'rgba(15,15,16,0.4)',
          backdropFilter: 'blur(24px)',
          boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
        }}
      >
        <PillBtn onClick={onZoomOut} icon={<ZoomOut size={14} />} label="−" disabled={zoom <= 1.0} />
        <span className="text-[11px] text-white/40 font-mono w-10 text-center select-none">
          {Math.round(zoom * 100)}%
        </span>
        <PillBtn onClick={onZoomIn} icon={<ZoomIn size={14} />} label="+" disabled={zoom >= 1.12} />
        <div className="w-px h-5 bg-white/[0.08] mx-1" />
        <PillBtn onClick={onToggleTilt} icon={<Box size={14} />} label="Tilt" active={tiltEnabled} />
        <PillBtn onClick={onReset} icon={<RotateCcw size={14} />} label="Reset" />
      </div>
    </motion.div>
  );
}

function PillBtn({
  onClick,
  icon,
  label,
  active,
  disabled,
}: {
  onClick: () => void;
  icon?: React.ReactNode;
  label: string;
  active?: boolean;
  disabled?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      title={label}
      className={`
        flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[12px] font-medium uppercase tracking-wider transition-all cursor-pointer
        ${active ? 'text-black font-bold' : 'text-white/50 hover:text-white'}
        ${disabled ? 'opacity-30 pointer-events-none' : ''}
      `}
      style={active ? { background: ACCENT } : undefined}
    >
      {icon}
      <span className="hidden sm:inline">{label}</span>
    </button>
  );
}
