import { PanelLeftClose, PanelLeft, Cloud, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import { ACCENT } from './data';
import type { ViewPreset } from './data';

interface Props {
  onTogglePanel: () => void;
  leftPanelOpen: boolean;
  presets: ViewPreset[];
  activePreset: string;
  onSelectPreset: (preset: ViewPreset) => void;
}

export default function TopBar({
  onTogglePanel,
  leftPanelOpen,
  presets,
  activePreset,
  onSelectPreset,
}: Props) {
  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-10 py-5">
        {/* Left: Brand */}
        <div className="flex items-center gap-4">
          <button
            onClick={onTogglePanel}
            className="p-1.5 rounded-lg hover:bg-white/10 transition-colors text-white/50 hover:text-white/90"
            title={leftPanelOpen ? 'Hide panel' : 'Show panel'}
          >
            {leftPanelOpen ? <PanelLeftClose size={18} /> : <PanelLeft size={18} />}
          </button>
          <a href="/" className="flex items-center gap-2 no-underline">
            <ArrowLeft size={20} stroke={ACCENT} />
            <span className="font-extrabold text-white tracking-wide">ALLEY POND</span>
            <span className="text-white/50">/</span>
            <span className="text-white/50">3D VIEW</span>
          </a>
        </div>

        {/* Right: Weather */}
        <div className="flex items-center gap-2 text-white/50">
          <Cloud size={14} />
          <span className="text-[12px]">48°F</span>
        </div>
      </div>

      {/* Bottom center: Navigation presets */}
      <motion.div
        className="fixed bottom-5 inset-x-0 z-50 flex justify-center pointer-events-none"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.15, ease: 'easeOut' }}
      >
        <div
          className="flex items-center gap-1 px-1.5 py-1.5 rounded-full border border-white/[0.08] pointer-events-auto"
          style={{ background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(10px)' }}
        >
          {presets.map((preset) => {
            const isActive = activePreset === preset.id;
            return (
              <button
                key={preset.id}
                onClick={() => onSelectPreset(preset)}
                className={`
                  px-5 py-2 rounded-full text-[12px] font-medium uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer
                  ${isActive ? 'font-bold text-black' : 'text-white/50 hover:text-white'}
                `}
                style={isActive ? { background: ACCENT } : undefined}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </motion.div>
    </>
  );
}
