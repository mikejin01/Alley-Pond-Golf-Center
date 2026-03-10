import { motion } from 'framer-motion';
import { Thermometer, Droplets } from 'lucide-react';
import { FACILITY, ACCENT } from './data';

const GLASS =
  'bg-[rgba(15,15,16,0.4)] backdrop-blur-[24px] border border-white/[0.08] rounded-2xl p-5 shadow-[0_10px_30px_rgba(0,0,0,0.5)]';

export default function FacilitySummary() {
  return (
    <motion.div
      className="fixed right-10 top-20 bottom-16 z-40 w-[300px] flex flex-col gap-4 overflow-hidden"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
    >
      {/* Title Block */}
      <div className="shrink-0">
        <h1 className="text-[1.8rem] font-extrabold text-white leading-tight mb-0.5">
          {FACILITY.name.split(' ').slice(0, 2).join(' ')}
        </h1>
        <p
          className="text-[11px] font-semibold uppercase tracking-[3px]"
          style={{ color: ACCENT }}
        >
          {FACILITY.tagline}
        </p>
      </div>

      {/* Course Conditions */}
      <div className={`${GLASS} shrink-0`}>
        <PanelTitle>Course Conditions</PanelTitle>

        <div className="bg-white/[0.03] p-3 rounded-xl border border-white/[0.02] mb-3">
          <p className="text-[9px] text-white/40 uppercase tracking-wider mb-1">Crosswind Left</p>
          <p className="text-[1.1rem] font-semibold text-white">
            8 <span className="text-[12px] text-white/40">mph, NW</span>
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <StatBox icon={<Thermometer size={13} />} label="Temperature" value="48°" unit="F" />
          <StatBox icon={<Droplets size={13} />} label="Humidity" value="62" unit="%" />
        </div>
      </div>

      {/* Facility Specs */}
      <div className={`${GLASS} shrink-0`}>
        <PanelTitle>Facility Specs</PanelTitle>
        <div className="grid grid-cols-2 gap-2.5">
          {FACILITY.specs.slice(0, 4).map((spec) => (
            <div key={spec.label} className="bg-white/[0.03] p-3 rounded-xl border border-white/[0.02]">
              <p className="text-[9px] text-white/40 uppercase tracking-wider mb-1">{spec.label}</p>
              <p className="text-[1rem] font-semibold text-white">{spec.value}</p>
            </div>
          ))}
        </div>
      </div>

    </motion.div>
  );
}

function PanelTitle({ children, glow }: { children: React.ReactNode; glow?: boolean }) {
  return (
    <h3 className="flex items-center gap-2 text-[12px] font-bold text-white uppercase tracking-wider mb-4">
      <span
        className="w-1.5 h-1.5 rounded-full shrink-0"
        style={{
          background: ACCENT,
          boxShadow: glow ? `0 0 10px ${ACCENT}` : undefined,
        }}
      />
      {children}
    </h3>
  );
}

function StatBox({
  icon,
  label,
  value,
  unit,
}: {
  icon?: React.ReactNode;
  label: string;
  value: string;
  unit?: string;
}) {
  return (
    <div className="bg-white/[0.03] p-3 rounded-xl border border-white/[0.02]">
      {icon && <span className="text-white/30 mb-1.5 block">{icon}</span>}
      <p className="text-[9px] text-white/40 uppercase tracking-wider mb-1">{label}</p>
      <p className="text-[1.05rem] font-semibold text-white">
        {value}
        {unit && <span className="text-[9px] text-white/40 ml-0.5">{unit}</span>}
      </p>
    </div>
  );
}
