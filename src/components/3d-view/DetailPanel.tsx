import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import type { POI } from './data';
import { CATEGORY_COLORS, CATEGORY_LABELS, ACCENT } from './data';

interface Props {
  poi: POI;
  onClose: () => void;
  isLocked: boolean;
}

const GLASS =
  'bg-[rgba(15,15,16,0.4)] backdrop-blur-[24px] border border-white/[0.08] rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.5)] overflow-hidden';

export default function DetailPanel({ poi, onClose, isLocked }: Props) {
  const color = CATEGORY_COLORS[poi.category] || ACCENT;
  const categoryLabel = CATEGORY_LABELS[poi.category] || poi.category;

  return (
    <motion.div
      className="fixed left-10 top-24 z-40 w-[320px]"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
    >
      <div className={GLASS}>
        {/* Header */}
        <div className="p-6 pb-4 flex items-start justify-between">
          <div>
            <h3 className="flex items-center gap-2 text-[13px] font-bold text-white uppercase tracking-wider mb-4">
              <span
                className="w-1.5 h-1.5 rounded-full shrink-0"
                style={{ background: color }}
              />
              {categoryLabel}
            </h3>
            <h2 className="text-[1.5rem] font-extrabold text-white leading-tight">
              {poi.title}
            </h2>
          </div>
          {isLocked && (
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg hover:bg-white/10 text-white/35 hover:text-white/70 transition-colors"
            >
              <X size={16} />
            </button>
          )}
        </div>

        {/* Summary */}
        <div className="px-6 pb-4">
          <p className="text-[13px] text-white/55 leading-relaxed">{poi.summary}</p>
        </div>

        {/* Details as stat grid */}
        {poi.details.length > 0 && (
          <div className="px-6 pb-6">
            <div className="grid grid-cols-2 gap-3">
              {poi.details.map((detail, i) => (
                <div
                  key={i}
                  className="bg-white/[0.03] p-3.5 rounded-xl border border-white/[0.02]"
                >
                  <p className="text-[11px] text-white/55 leading-relaxed">{detail}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="px-6 py-3 bg-white/[0.02] border-t border-white/[0.04]">
          <p className="text-[10px] text-white/20 tracking-wider uppercase flex items-center gap-2">
            <span
              className="w-1 h-1 rounded-full"
              style={{
                background:
                  poi.sourceConfidence === 'high'
                    ? ACCENT
                    : poi.sourceConfidence === 'medium'
                      ? '#FF9800'
                      : '#78909C',
              }}
            />
            {poi.sourceConfidence} confidence
          </p>
        </div>
      </div>

      <div
        className="mt-4 rounded-2xl p-5 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
        style={{
          background: `linear-gradient(135deg, ${ACCENT}14, rgba(0,0,0,0.5))`,
          border: `1px solid ${ACCENT}33`,
          backdropFilter: 'blur(24px)',
        }}
      >
        <h3 className="flex items-center gap-2 text-[12px] font-bold text-white uppercase tracking-wider mb-4">
          <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: ACCENT, boxShadow: `0 0 10px ${ACCENT}` }} />
          Range Tip
        </h3>
        <p className="text-[12px] text-white/70 leading-relaxed">
          72 climate-controlled bays, short-game area, and an{' '}
          <strong style={{ color: ACCENT }}>18-hole mini golf</strong> course — all inside Alley Pond Park.
        </p>
      </div>
    </motion.div>
  );
}
