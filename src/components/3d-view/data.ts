export interface POI {
  id: string;
  title: string;
  category: 'facility' | 'practice' | 'target' | 'food' | 'parking' | 'instruction' | 'environment' | 'service';
  shortLabel: string;
  hero: { x: number; y: number };
  labelOffset?: { x?: number; y?: number };
  iconType: string;
  summary: string;
  details: string[];
  status?: string;
  sourceConfidence: 'high' | 'medium' | 'low';
}

export interface ViewPreset {
  id: string;
  label: string;
  categories: string[] | 'all';
  focus?: { x: number; y: number };
  zoom?: number;
}

export const FACILITY = {
  name: 'Alley Pond Golf Center',
  address: '232-01 Northern Blvd, Queens, NY 11362',
  phone: '(718) 225-9187',
  type: 'Driving Range & Golf Center',
  tagline: 'Practice. Play. Learn. Unwind.',
  specs: [
    { label: 'Climate-Controlled Bays', value: '72' },
    { label: 'Total Hitting Stations', value: '74' },
    { label: 'Range Field', value: 'Full' },
    { label: 'Short-Game Area', value: 'Natural Grass' },
    { label: 'Indoor Simulator', value: 'PGA' },
    { label: 'Mini Golf', value: '18 Holes' },
    { label: 'Clubhouse', value: '7,000 sq ft' },
  ],
};

export const POIS: POI[] = [
  // ── 6 Target Greens ──────────────────────────────────────────────
  {
    id: 'target_far',
    title: 'Far Target',
    category: 'target',
    shortLabel: 'Far',
    hero: { x: 0.48, y: 0.36 },
    labelOffset: { x: 18, y: 26 },
    iconType: 'target',
    summary: 'The furthest target green at the back of the field.',
    details: [
      'Longest distance from the tee line',
      'Ideal for driver and long-iron practice',
      'Distance-control training',
    ],
    sourceConfidence: 'medium',
  },
  {
    id: 'target_upper_left',
    title: 'Upper Left Target',
    category: 'target',
    shortLabel: 'UL',
    hero: { x: 0.34, y: 0.46 },
    iconType: 'target',
    summary: 'Back-left target green with bunker protection.',
    details: [
      'Upper-left portion of the field',
      'Draw / hook target practice',
      'Sand bunker surrounds',
    ],
    sourceConfidence: 'medium',
  },
  {
    id: 'target_upper_center',
    title: 'Upper Center Target',
    category: 'target',
    shortLabel: 'UC',
    hero: { x: 0.42, y: 0.40 },
    labelOffset: { x: -42, y: 18 },
    iconType: 'target',
    summary: 'Back-center target green on the upper field.',
    details: [
      'Center-line long approach',
      'Good for straight ball-flight training',
      'Mid-to-long iron range',
    ],
    sourceConfidence: 'medium',
  },
  {
    id: 'target_mid_center',
    title: 'Center Target',
    category: 'target',
    shortLabel: 'Center',
    hero: { x: 0.51, y: 0.50 },
    labelOffset: { x: -54, y: -4 },
    iconType: 'target',
    summary: 'Mid-field center target green — the primary approach target.',
    details: [
      'Central field position',
      'Primary mid-iron approach target',
      'Most popular practice green',
    ],
    sourceConfidence: 'medium',
  },
  {
    id: 'target_mid_right',
    title: 'Mid Right Target',
    category: 'target',
    shortLabel: 'MR',
    hero: { x: 0.56, y: 0.47 },
    labelOffset: { x: 52, y: 14 },
    iconType: 'target',
    summary: 'Right-side mid-range target green.',
    details: [
      'Right-side field placement',
      'Fade / cut shot practice',
      'Mid-iron approach work',
    ],
    sourceConfidence: 'medium',
  },
  {
    id: 'target_near',
    title: 'Near Target',
    category: 'target',
    shortLabel: 'Near',
    hero: { x: 0.32, y: 0.58 },
    iconType: 'target',
    summary: 'Closest target green to the hitting line.',
    details: [
      'Nearest target from the tee line',
      'Wedge and short-iron work',
      'Precision and spin control',
    ],
    sourceConfidence: 'medium',
  },
  // ── Facility POIs ────────────────────────────────────────────────
  {
    id: 'hitting_bays',
    title: 'Hitting Bays',
    category: 'facility',
    shortLabel: 'Bays',
    hero: { x: 0.54, y: 0.79 },
    iconType: 'bays',
    summary: 'Climate-controlled hitting stations along the covered tee line.',
    details: [
      '72 climate-controlled bays',
      '74 total hitting stations',
      'Covered and sheltered tee line',
      'Lessons and range practice',
    ],
    sourceConfidence: 'high',
  },
  {
    id: 'restaurant',
    title: 'Bar & Lounge',
    category: 'food',
    shortLabel: 'Bar',
    hero: { x: 0.66, y: 0.81 },
    iconType: 'food',
    summary: 'On-site bar, grill, and lounge inside the 7,000 sq ft clubhouse.',
    details: [
      'Indoor bar and grill',
      'Food and drink amenities',
      'Post-range socializing',
      'Event and party availability',
    ],
    sourceConfidence: 'high',
  },
  {
    id: 'clubhouse',
    title: 'Clubhouse',
    category: 'facility',
    shortLabel: 'Clubhouse',
    hero: { x: 0.18, y: 0.80 },
    iconType: 'facility',
    summary: 'Separate clubhouse building at the west end of the facility.',
    details: [
      '7,000 sq ft facility',
      'Pro shop and services',
      'Event and party space',
    ],
    sourceConfidence: 'medium',
  },
  {
    id: 'parking',
    title: 'Parking',
    category: 'parking',
    shortLabel: 'Parking',
    hero: { x: 0.80, y: 0.90 },
    iconType: 'parking',
    summary: 'Primary front parking area.',
    details: [
      'Main parking lot',
      'Closest access for clubhouse and bays',
      'Improved during 2016 renovation',
    ],
    sourceConfidence: 'medium',
  },
  {
    id: 'main_entry',
    title: 'Main Entry',
    category: 'service',
    shortLabel: 'Entry',
    hero: { x: 0.28, y: 0.80 },
    iconType: 'entry',
    summary: 'Main entrance and drop-off area for the golf center.',
    details: [
      'Primary entrance from parking lot',
      'Access to clubhouse and hitting bays',
      'Drop-off zone',
    ],
    sourceConfidence: 'medium',
  },
];

export const VIEW_PRESETS: ViewPreset[] = [
  { id: 'overview', label: 'Overview', categories: 'all' },
  { id: 'targets', label: 'Targets', categories: ['target'], focus: { x: 0.47, y: 0.40 }, zoom: 1.01 },
  { id: 'bays', label: 'Bays', categories: ['facility'], focus: { x: 0.50, y: 0.79 }, zoom: 1.04 },
  { id: 'food', label: 'Food & Lounge', categories: ['food'], focus: { x: 0.66, y: 0.81 }, zoom: 1.05 },
  { id: 'parking', label: 'Parking', categories: ['parking', 'service'], focus: { x: 0.72, y: 0.88 }, zoom: 1.04 },
  { id: 'lessons', label: 'Lessons', categories: ['instruction', 'practice', 'facility'], focus: { x: 0.56, y: 0.79 }, zoom: 1.01 },
];

// Elliptical glow dimensions (% of image) for target POIs
export const TARGET_GLOW_SIZES: Record<string, { w: number; h: number }> = {
  target_far: { w: 5, h: 3.5 },
  target_upper_left: { w: 6, h: 4.5 },
  target_upper_center: { w: 6, h: 4.5 },
  target_mid_center: { w: 7, h: 5 },
  target_mid_right: { w: 6.5, h: 4.5 },
  target_near: { w: 7.5, h: 5.5 },
};

export const ACCENT = '#D0F500';

export const CATEGORY_COLORS: Record<string, string> = {
  facility: '#D0F500',
  practice: '#B8E600',
  target: '#FFFFFF',
  food: '#FF9800',
  parking: '#42A5F5',
  instruction: '#AB47BC',
  environment: '#26A69A',
  service: '#78909C',
};

export const CATEGORY_LABELS: Record<string, string> = {
  facility: 'Facility',
  practice: 'Practice',
  target: 'Target',
  food: 'Food & Drink',
  parking: 'Parking',
  instruction: 'Instruction',
  environment: 'Environment',
  service: 'Service',
};
