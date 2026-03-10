import { useState, useCallback, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  POIS,
  VIEW_PRESETS,
  TARGET_GLOW_SIZES,
  ACCENT,
  type POI,
  type ViewPreset,
} from '@/components/3d-view/data';
import TopBar from '@/components/3d-view/TopBar';
import FacilitySummary from '@/components/3d-view/FacilitySummary';
import DetailPanel from '@/components/3d-view/DetailPanel';
import HotspotDot from '@/components/3d-view/HotspotDot';

const IMAGE_ASPECT = 1536 / 1024;
const PARALLAX_BUFFER = 1.03;
const MAX_ZOOM = 1.12;

// ── Depth-layer configuration ────────────────────────────────────
// Tighter depth spread and narrower mask overlaps to prevent
// ghosting / blur from offset layer copies.

const DEPTH_LAYERS = [
  {
    id: 'far',
    depth: 0.7,
    tiltMul: 0.92,
    mask: 'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 32%, rgba(0,0,0,0) 42%)',
    z: 1,
  },
  {
    id: 'mid',
    depth: 1.0,
    tiltMul: 1.0,
    mask: 'linear-gradient(to bottom, rgba(0,0,0,0) 30%, rgba(0,0,0,1) 38%, rgba(0,0,0,1) 60%, rgba(0,0,0,0) 70%)',
    z: 2,
  },
  {
    id: 'near',
    depth: 1.3,
    tiltMul: 1.08,
    mask: 'linear-gradient(to bottom, rgba(0,0,0,0) 58%, rgba(0,0,0,1) 66%, rgba(0,0,0,1) 100%)',
    z: 3,
  },
] as const;

const MID_LAYER = DEPTH_LAYERS[1];
const DEFAULT_TARGET_ID = 'target_near';
const DEFAULT_TARGET = POIS.find((poi) => poi.id === DEFAULT_TARGET_ID) ?? null;
const HITTING_BAYS_POI = POIS.find((poi) => poi.id === 'hitting_bays') ?? null;
const TARGET_YARDAGES: Record<string, string> = {
  target_near: '75 yd',
  target_mid_center: '120 yd',
  target_upper_left: '138 yd',
  target_upper_center: '155 yd',
  target_mid_right: '186 yd',
  target_far: '200 yd',
};

// ── Spring / tween transition presets ────────────────────────────

const SPRING_POS = { type: 'spring' as const, stiffness: 120, damping: 22, mass: 1 };
const SPRING_SCALE = { type: 'spring' as const, stiffness: 200, damping: 28 };
const TWEEN_ROT = { type: 'tween' as const, duration: 0.45, ease: 'easeOut' as const };

const LAYER_TRANSITION = {
  x: SPRING_POS,
  y: SPRING_POS,
  scale: SPRING_SCALE,
  rotateX: TWEEN_ROT,
  rotateY: TWEEN_ROT,
};

function linePointAt(t: number, p0: { x: number; y: number }, p1: { x: number; y: number }) {
  return {
    x: p0.x + (p1.x - p0.x) * t,
    y: p0.y + (p1.y - p0.y) * t,
  };
}

// ═════════════════════════════════════════════════════════════════

export default function ThreeDView() {
  // ── state ──────────────────────────────────────────────────────
  const [imageLoaded, setImageLoaded] = useState(false);
  const [zoom, setZoom] = useState(DEFAULT_TARGET ? 1.02 : 1.0);
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  const [selectedPoiId, setSelectedPoiId] = useState<string | null>(DEFAULT_TARGET_ID);
  const [hoveredPoiId, setHoveredPoiId] = useState<string | null>(null);
  const [activePreset, setActivePreset] = useState('overview');
  const [focusTarget, setFocusTarget] = useState<{ x: number; y: number } | null>(DEFAULT_TARGET?.hero ?? null);
  const [leftPanelOpen, setLeftPanelOpen] = useState(true);
  const [dimensions, setDimensions] = useState({ w: window.innerWidth, h: window.innerHeight });

  // ── side effects ───────────────────────────────────────────────

  useEffect(() => {
    const img = new Image();
    img.src = '/3d-view-background-5.png';
    img.onload = () => setImageLoaded(true);
  }, []);

  useEffect(() => {
    const h = () => setDimensions({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener('resize', h);
    return () => window.removeEventListener('resize', h);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === '=' || e.key === '+') setZoom((z) => Math.min(z + 0.02, MAX_ZOOM));
      else if (e.key === '-') setZoom((z) => Math.max(z - 0.02, 1.0));
      else if (e.key === 'Escape') {
        setZoom(DEFAULT_TARGET ? 1.02 : 1.0);
        setFocusTarget(DEFAULT_TARGET?.hero ?? null);
        setSelectedPoiId(DEFAULT_TARGET_ID);
        setActivePreset('overview');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // ── derived state ──────────────────────────────────────────────

  const activePoiIds = useMemo(() => {
    const preset = VIEW_PRESETS.find((p) => p.id === activePreset);
    if (!preset || preset.categories === 'all') return POIS.map((p) => p.id);
    return POIS.filter((p) => (preset.categories as string[]).includes(p.category)).map((p) => p.id);
  }, [activePreset]);

  const selectedPoi = POIS.find((p) => p.id === selectedPoiId) ?? null;
  const hoveredPoi = POIS.find((p) => p.id === hoveredPoiId) ?? null;
  const activePoi = selectedPoi ?? hoveredPoi;
  const selectedTargetPoi = selectedPoi?.category === 'target' ? selectedPoi : null;

  // ── parallax & tilt ────────────────────────────────────────────

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    setMousePos({ x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight });
  }, []);

  const baseParallaxX = (mousePos.x - 0.5) * -14;
  const baseParallaxY = (mousePos.y - 0.5) * -10;
  const baseTiltX = 0;
  const baseTiltY = 0;
  const focusPanX = focusTarget ? (0.5 - focusTarget.x) * 40 : 0;
  const focusPanY = focusTarget ? (0.5 - focusTarget.y) * 28 : 0;

  // ── image-cover layout ─────────────────────────────────────────

  const imageLayout = useMemo(() => {
    const vAspect = dimensions.w / dimensions.h;
    let w: number, h: number;
    if (vAspect > IMAGE_ASPECT) {
      w = dimensions.w * PARALLAX_BUFFER;
      h = w / IMAGE_ASPECT;
    } else {
      h = dimensions.h * PARALLAX_BUFFER;
      w = h * IMAGE_ASPECT;
    }
    const overflow = h - dimensions.h;
    // Bias upward so the bottom of the image (buildings, parking) stays visible
    const top = -overflow * 0.95;
    const left = (dimensions.w - w) / 2 - dimensions.w * 0.02;
    return { width: w, height: h, left, top };
  }, [dimensions]);

  const originX = focusTarget ? focusTarget.x * 100 : 50;
  const originY = focusTarget ? focusTarget.y * 100 : 50;

  // ── per-layer animation values ─────────────────────────────────

  function layerAnim(layer: (typeof DEPTH_LAYERS)[number]) {
    return {
      scale: zoom,
      rotateX: baseTiltX * layer.tiltMul,
      rotateY: baseTiltY * layer.tiltMul,
      x: (baseParallaxX + focusPanX) * layer.depth,
      y: (baseParallaxY + focusPanY) * layer.depth,
    };
  }

  // ── active target for glow overlays ────────────────────────────

  const activeTargetId = selectedPoiId ?? hoveredPoiId;

  // ── handlers ───────────────────────────────────────────────────

  const handlePoiClick = (poi: POI) => {
    if (selectedPoiId === poi.id) {
      setSelectedPoiId(DEFAULT_TARGET_ID);
      setFocusTarget(DEFAULT_TARGET?.hero ?? null);
      setZoom((z) => Math.max(z, 1.02));
    } else {
      setSelectedPoiId(poi.id);
      setFocusTarget(poi.hero);
      setZoom((z) => Math.max(z, 1.02));
    }
  };

  const handlePresetChange = (preset: ViewPreset) => {
    setActivePreset(preset.id);
    setSelectedPoiId((current) => current ?? DEFAULT_TARGET_ID);
    if (preset.focus) {
      setFocusTarget(preset.focus);
      setZoom(preset.zoom ?? 1.02);
    } else {
      setFocusTarget(DEFAULT_TARGET?.hero ?? null);
      setZoom(DEFAULT_TARGET ? 1.02 : 1.0);
    }
  };

  // ── render ─────────────────────────────────────────────────────

  return (
    <div className="fixed inset-0 overflow-hidden bg-black select-none" onMouseMove={handleMouseMove}>
      {/* ══════ Loading overlay ══════ */}
      <AnimatePresence>
        {!imageLoaded && (
          <motion.div
            className="fixed inset-0 z-[100] bg-[#0A0A0B] flex flex-col items-center justify-center gap-4"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-lg font-extrabold text-white tracking-[0.2em]">
              ALLEY POND
            </h1>
            <div className="flex items-center gap-1.5">
              {[0, 0.2, 0.4].map((d) => (
                <motion.span
                  key={d}
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ background: ACCENT }}
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 1.2, repeat: Infinity, delay: d }}
                />
              ))}
            </div>
            <p className="text-[10px] tracking-widest uppercase mt-1" style={{ color: `${ACCENT}80` }}>
              Loading 3D View
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ══════ Scene (perspective container) ══════ */}
      <div className="absolute inset-0" style={{ perspective: '1200px' }}>
        {/* ── Depth image layers (far → mid → near) ── */}
        {DEPTH_LAYERS.map((layer) => (
          <motion.div
            key={layer.id}
            className="absolute will-change-transform"
            style={{
              width: imageLayout.width,
              height: imageLayout.height,
              left: imageLayout.left,
              top: imageLayout.top,
              transformOrigin: `${originX}% ${originY}%`,
              WebkitMaskImage: layer.mask,
              maskImage: layer.mask,
              zIndex: layer.z,
            }}
            animate={layerAnim(layer)}
            transition={LAYER_TRANSITION}
          >
            <img
              src="/3d-view-background-5.png"
              alt=""
              className="w-full h-full object-cover pointer-events-none"
              style={{ filter: 'contrast(1.15) saturate(1.2) brightness(0.9)' }}
              draggable={false}
            />
          </motion.div>
        ))}

        {/* ── Interactive overlay (follows mid-layer parallax) ── */}
        <motion.div
          className="absolute will-change-transform"
          style={{
            width: imageLayout.width,
            height: imageLayout.height,
            left: imageLayout.left,
            top: imageLayout.top,
            transformOrigin: `${originX}% ${originY}%`,
            zIndex: 10,
          }}
          animate={layerAnim(MID_LAYER)}
          transition={LAYER_TRANSITION}
        >
          {/* Vignette + side darkening (matches dashboard overlay) */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.7) 100%), linear-gradient(to right, rgba(0,0,0,0.8) 0%, transparent 40%, transparent 60%, rgba(0,0,0,0.8) 100%)',
            }}
          />

          {/* Target-zone glow overlays */}
          {POIS.filter((p) => p.category === 'target').map((poi) => {
            const glow = TARGET_GLOW_SIZES[poi.id];
            if (!glow) return null;
            const isGlowing = activeTargetId === poi.id;
            return (
              <motion.div
                key={`glow-${poi.id}`}
                className="absolute rounded-full pointer-events-none"
                style={{
                  left: `${poi.hero.x * 100}%`,
                  top: `${poi.hero.y * 100}%`,
                  width: `${glow.w}%`,
                  height: `${glow.h}%`,
                  transform: 'translate(-50%, -50%)',
                  background:
                    'radial-gradient(ellipse, rgba(208,245,0,0.3) 0%, rgba(208,245,0,0.12) 40%, transparent 70%)',
                }}
                animate={{ opacity: isGlowing ? 1 : 0, scale: isGlowing ? 1 : 0.7 }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
              />
            );
          })}

          {/* Hotspot dots */}
          <div className="absolute inset-0">
            {POIS.map((poi) => (
              <HotspotDot
                key={poi.id}
                poi={poi}
                isVisible={activePoiIds.includes(poi.id)}
                isSelected={selectedPoiId === poi.id}
                isHovered={hoveredPoiId === poi.id}
                isDimmed={selectedPoiId !== null && selectedPoiId !== poi.id}
                onClick={() => handlePoiClick(poi)}
                onHover={(h) => setHoveredPoiId(h ? poi.id : null)}
              />
            ))}
          </div>
        </motion.div>
      </div>

      {/* ══════ UI panels (visible after image loads) ══════ */}
      {imageLoaded && (
        <>
          <TopBar
            onTogglePanel={() => setLeftPanelOpen((p) => !p)}
            leftPanelOpen={leftPanelOpen}
            presets={VIEW_PRESETS}
            activePreset={activePreset}
            onSelectPreset={handlePresetChange}
          />

          <AnimatePresence>
            {leftPanelOpen && <FacilitySummary key="facility-summary" />}
          </AnimatePresence>

          <AnimatePresence>
            {activePoi && (
              <DetailPanel
                key="detail-panel"
                poi={activePoi}
                onClose={() => {
                  setSelectedPoiId(null);
                  setFocusTarget(null);
                }}
                isLocked={selectedPoiId !== null}
              />
            )}
          </AnimatePresence>

        </>
      )}
    </div>
  );
}
