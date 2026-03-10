# Alley Pond Golf Center — Almost-3D View + Real Facility Dashboard Plan

## 1) What we are building

Build a **beautiful, premium, almost-3D interactive facility view** for Alley Pond Golf Center using **one hero background image** plus a real hotspot/data layer.

This should feel like a modern golf venue explorer on a large screen:

- subtle depth
- smooth zoom in / zoom out
- limited rotate-like movement
- interactive dots / hotspots
- real facility information
- no fake golf-course stats
- no empty buttons

The product should read as a **driving range / golf center explorer**, not as a hole-by-hole championship course dashboard.

---

## 2) Product truth: this is a golf center, not a course-play dashboard

### Use these terms

- **Driving range**
- **Hitting bays / stations**
- **Target greens / targets**
- **Short-game area**
- **Mini-golf course**
- **Simulator**
- **Clubhouse / bar / lounge / restaurant**
- **Parking**
- **Lessons / instruction**

### Avoid these terms unless truly supported

- Hole rank
- GIR
- fairway hit percentage
- course tactics
- round analytics
- scorecard-style hole stats
- fake drone telemetry
- fake elevation cards

### Important UX decision

On the main field, the clickable dots should mostly represent:

- **targets**
- **hitting line / bays**
- **amenities**
- **practice areas**
- **parking / access / services**

Do **not** label the range targets as full golf holes. For the main range field, use names like:

- North Target
- West Mid Target
- East Mid Target
- South West Target
- Center Practice Mats

If the product later adds verified yardages, rename them by distance from the hitting line.

---

## 3) Publicly verified facts to use in copy and specs

Use the following as the safe public baseline.

### Verified / strong public facts

- Address: **232-01 Northern Blvd, Queens, NY**
- Main phone: **(718) 225-9187**
- NYC Parks describes Alley Pond as a driving-range concession with **74 hitting stations**, a **full range field**, and a **natural grass short-game area**.
- NYC Tourism describes Alley Pond as offering **target greens**, **real-grass short-game areas**, **clinics/camps**, **private sessions with pros**, and food-and-beverage amenities.
- Public renovation coverage from 2016 describes **72 temperature-controlled stations**, an **expanded 7,000 sq ft clubhouse**, **18-hole mini golf**, an **indoor PGA simulator**, improved parking, and a bar/grill.
- Dale Spina publicly states he has been Head Golf Professional at Alley Pond Golf Center since **1997**.
- NYC Parks lists the prior concession term as ending **10/31/2025**, and The City Record shows a new **20-year concession award** to **Knox Golf Academy Inc.** for renovation, operation, and maintenance of a golf driving range and clubhouse at Alley Pond Park.

### Facts that should be shown with caution

- **72 vs 74 stations**: public sources conflict.
  - Recommended public wording in the UI: **72 climate-controlled bays / 74 total hitting stations**
  - Add an internal TODO to verify directly with the facility.
- Public hours are inconsistent online.
  - Do not hardcode hours until confirmed.

### Suggested short facility spec block

- 72 climate-controlled bays
- 74 total hitting stations
- full range field
- natural-grass short-game area
- bunkers / putting-chipping practice
- indoor simulator
- 18-hole mini golf
- 7,000 sq ft clubhouse

---

## 4) Core visual strategy

### Use the current hero image for the visual layer

Use the generated oblique image as the **cinematic background**.

It is good for:

- premium presentation
- immersive large-screen feel
- pseudo-3D motion
- parallax
- zoom
- attractive hotspot exploration

It is **not** the source of truth for exact measurement.

### Use the top-down site/map view as the truth layer

Use the orthographic site image / Google map / site plan as the source of truth for:

- real facility zones
- rough geometry
- target locations
- parking
- building placement
- amenity placement
- future measurement and calibration

### Final architecture

- **Visual layer** = hero background image
- **Truth layer** = top-down reference map + structured coordinates
- **Interaction layer** = projected hotspots, labels, detail cards, and camera controls

---

## 5) Almost-3D experience: what is realistic with one image

With one background image, we can make it feel **almost 3D**, but we should be honest about the limits.

### Realistic Phase 1 motion

- zoom in / zoom out
- slow parallax based on cursor position
- subtle camera sway
- slight perspective skew
- focus transitions to specific POIs
- animated hotspot pulses
- layered foreground / midground / background depth effect

### What we should not fake in Phase 1

- true 360-degree orbit
- true north/east/south/west rotation
- true free camera move around the site

### Best control naming for Phase 1

Use:

- **Zoom In**
- **Zoom Out**
- **Reset View**
- **Tilt**
- **Focus**

Do **not** label a control as full “Rotate” unless we later build either:

- a real 3D scene, or
- four consistent master renders from one canonical scene

### Recommended Phase 1 motion limits

- Zoom range: **1.0x to 1.18x**
- Cursor parallax offset: **max 18 px to 30 px** for UI layer, **10 px to 18 px** for background
- Perspective tilt: **max 4° to 6°**
- Focus pan duration: **350ms to 550ms**
- Background transition easing: soft ease-out

---

## 6) Recommended dashboard design

Remove the fake/nav-empty buttons like:

- Rounds
- Performance
- Insights
- Tactics

Replace them with a layout that is actually useful for a golf center.

### Top bar

Keep this light and purposeful.

**Left**
- Alley Pond Golf Center
- Queens, NY
- Today’s date
- optional live local time

**Center / Right controls**
- Zoom In
- Zoom Out
- Reset View
- Tilt
- Focus menu
- Weather summary chip

### Left info panel: facility summary

Suggested cards:

#### Facility Overview
- 232-01 Northern Blvd, Queens, NY
- phone number
- golf center type
- note: driving range + practice + mini golf + clubhouse

#### Conditions
- current weather
- temperature
- humidity
- wind speed
- wind direction
- wind effect relative to hitting direction:
  - headwind / tailwind / crosswind left / crosswind right

#### Facility Specs
- 72 climate-controlled bays
- 74 total stations
- range field
- short-game area
- simulator
- mini-golf
- clubhouse size

#### Status / Notes
- hours today if verified
- parking availability status if available
- lesson availability if available
- maintenance note if available

### Right detail panel: hovered hotspot card

This is the main interactive panel.

When the user hovers or clicks a dot, show:

- hotspot name
- category
- one clean image thumbnail
- two-to-four useful bullets
- one short paragraph
- optional CTA links

Examples:

#### Parking
- lot location
- approximate capacity if known
- closest entrance
- accessibility note if known
- overflow / busy times if known

#### Bar / Lounge / Restaurant
- name if verified
- short description
- indoor / patio note
- serves food/drinks
- event/private-party note if supported
- photo thumbnail

#### Hitting Bays
- climate-controlled bays
- sheltered / roofed
- number of stations
- teaching / practice usage

#### Short-Game Area
- grass practice note
- bunker work
- putting/chipping
- lesson use

#### Simulator
- indoor PGA simulator
- indoor play / training
- course-play availability if verified

#### Target Green
- target name
- target role: near / mid / far / left / right
- yardage if verified
- suggested practice type

### Bottom view presets

Instead of empty nav tabs, use view presets:

- Overview
- Targets
- Bays
- Practice
- Food & Lounge
- Parking
- Lessons

These are useful because they move the camera and filter hotspot types.

---

## 7) Golf-specific information that real players would actually care about

This is the part that helps the product feel legitimate.

### Show these

- hitting-bay count
- covered / climate-controlled status
- short-game practice availability
- bunker / chipping / putting availability
- simulator availability
- target layout
- wind and wind component relative to hitting direction
- current practice conditions
- instruction / lesson presence
- parking and entry flow
- clubhouse / food and drink amenities

### Show these only if verified later

- exact yardages to each target
- ball-flight tracking data
- bay occupancy
- shot analytics
- launch monitor stats
- booking / reservation state
- lesson schedule

### Do not invent

- exact carry distances
- spin rates
- club recommendations
- player performance metrics
- “hole difficulty”
- fake strategy advice

---

## 8) Hotspot / POI system

Each point of interest should have:

- id
- title
- category
- shortLabel
- heroX / heroY
- truthMapX / truthMapY
- iconType
- imageUrl
- summary
- details[]
- status
- sourceConfidence

### Suggested categories

- facility
- practice
- target
- food
- parking
- instruction
- environment
- service

### Hover behavior

- dot pulses gently at idle
- on hover: ring expands, label fades in
- detail panel slides in
- associated zone receives subtle glow overlay
- camera softly eases toward that POI

### Click behavior

- selected POI locks
- detail panel remains open
- other dots dim slightly
- user can tab through nearby POIs

---

## 9) Starter hotspot list for Alley Pond

Use these as the first production POIs.

1. Facility Overview
2. Hitting Bays
3. Parking Lot
4. Main Entry
5. Bar / Lounge / Restaurant
6. Mini-Golf Area
7. Short-Game / Practice Bunker Area
8. North Target
9. West Mid Target
10. East Mid Target
11. South West Target
12. Center Practice Mats / Range Center

---

## 10) Coordinate strategy

Because the hero image is oblique and artistic, the safest approach is:

### Store coordinates in two spaces

#### A. truthMapSpace
Based on the top-down site image / Google view.

#### B. heroSpace
Based on the oblique hero image.

Then map truthMapSpace to heroSpace using a **projective transform / homography**.

This gives the app a way to:

- keep POI data stable
- preserve future editability
- support future background swaps
- support later four-view or true-3D upgrades

### Coordinate format

Use normalized values from **0 to 1**, not raw pixels.

Example:

```json
{
  "x": 0.62,
  "y": 0.80
}
```

This keeps the overlay responsive across 1920x1080, 4K, and other screen sizes.

---

## 11) Seed coordinates for the current hero image

Reference hero image size used for seeding: **2048 x 1365**

These are **starting coordinates only** and should be refined by a designer/developer pass.

| POI | Hero X | Hero Y | Hero % X | Hero % Y | Notes |
|---|---:|---:|---:|---:|---|
| Facility Overview / Range Center | 1024 | 614 | 50.0% | 45.0% | center of playable field |
| North Target | 962 | 197 | 47.0% | 14.5% | far target |
| West Mid Target | 727 | 402 | 35.5% | 29.5% | left-mid target |
| East Mid Target | 1187 | 543 | 58.0% | 39.8% | right-mid target |
| South West Target | 593 | 784 | 29.0% | 57.5% | near-left target |
| Center Practice Mats | 1003 | 334 | 49.0% | 24.5% | central practice structures |
| Hitting Bays | 1269 | 1092 | 62.0% | 80.0% | bay line / main tee structure |
| Restaurant / Lounge | 1597 | 1078 | 78.0% | 79.0% | card should include interior photo if available |
| Mini-Golf Zone | 1730 | 1078 | 84.5% | 79.0% | lifestyle/amenity POI |
| Parking Lot | 1638 | 1228 | 80.0% | 90.0% | parking detail card |
| Main Entry | 1392 | 1146 | 68.0% | 84.0% | entrance / drop-off |
| Practice Bunker Area | 1880 | 955 | 91.8% | 70.0% | right-side bunker area |
| Left Wetland / Nature Edge | 245 | 450 | 12.0% | 33.0% | optional environmental POI |
| Right Water Edge | 1802 | 204 | 88.0% | 15.0% | optional environmental POI |

### Example data object

```json
{
  "id": "parking_lot",
  "title": "Parking",
  "category": "parking",
  "hero": { "x": 0.80, "y": 0.90 },
  "truthMap": { "x": 0.53, "y": 0.79 },
  "iconType": "parking",
  "summary": "Primary front parking area along Northern Blvd.",
  "details": [
    "Closest access for clubhouse and hitting bays",
    "Show accessibility and overflow notes when verified",
    "Use live lot status only if a real data source exists"
  ],
  "sourceConfidence": "medium"
}
```

---

## 12) Truth-map calibration workflow

This is the most important technical step if the overlay should remain believable.

### Inputs

- orthographic site image / Google map screenshot
- hero background image
- POI list in truthMapSpace

### Process

1. Pick **4 to 8 anchor points** visible in both images.
2. Solve a **homography** from truthMapSpace to heroSpace.
3. Project every POI from the truth map onto the hero.
4. Let the designer fine-tune offsets by a few pixels if needed.
5. Save the calibration file as JSON.

### Good anchor points

- left front corner of range boundary
- right front corner of range boundary
- top apex of range boundary
- left shoulder of range boundary
- right shoulder of range boundary
- center of hitting-bay building arc
- mini-golf zone corner
- right-side bunker area

### Output file recommendation

```json
{
  "sourceImage": "topdown-map-v1.png",
  "targetImage": "hero-view-v1.png",
  "anchors": [
    {
      "name": "range_apex",
      "truthMap": { "x": 0.47, "y": 0.11 },
      "hero": { "x": 0.49, "y": 0.10 }
    }
  ]
}
```

---

## 13) UI content recommendations for key POIs

### Parking

**Card title**: Parking

**Helpful content**
- front-lot access from Northern Blvd
- nearest path to clubhouse
- pickup/drop-off note
- ADA/accessibility note when verified
- “busy after work / weekends” note only if real usage data exists

### Hitting Bays

**Card title**: Hitting Bays

**Helpful content**
- climate-controlled practice bays
- covered hitting line
- public station count note: 72 bays / 74 total hitting stations
- lessons and range practice happen here
- call-to-action: Book / Call / Learn More only if real

### Restaurant / Lounge / Bar

**Card title**: Bar & Lounge

**Helpful content**
- food-and-drink amenity
- indoor / lounge / patio note
- event-party possibility only if confirmed
- one thumbnail image
- phone / hours only when verified

### Mini-Golf

**Card title**: Mini-Golf

**Helpful content**
- 18-hole mini-golf course
- family / social amenity
- separate from main range field
- party/event suitability if supported

### Practice Bunker / Short-Game

**Card title**: Short-Game Practice

**Helpful content**
- natural-grass short-game area
- bunker practice
- putting / chipping work
- ideal for lesson sessions

### Targets

**Card title examples**
- North Target
- West Mid Target
- East Mid Target
- South West Target

**Helpful content**
- target location within range field
- use for wedge / iron / distance-control practice
- exact yardage TBD until measured or confirmed
- add shot-dispersion overlay later if tracking exists

---

## 14) Visual design language

### Style

- dark glassmorphism dashboard
- muted greens from the site image
- restrained accent color for selected POIs
- soft shadows
- premium but not flashy

### Color guidance

Use the existing green-led palette, but keep the dashboard subdued so the image remains the hero.

Suggested usage:

- background UI: deep charcoal / near-black with transparency
- text: off-white
- accent: muted lime or warm green
- status colors: only when meaningful

### Avoid

- neon gaming UI
- fake esports-style metrics
- overly bright charts
- too many floating panels

---

## 15) Motion design

### Background motion

- multi-layer parallax
- 1 hero image split into depth groups where possible:
  - far background: trees / marsh / water
  - midground: range field / target area
  - foreground: clubhouse / parking

### Hotspot motion

- soft pulse
- hover bloom
- subtle line to detail panel for selected point

### Camera motion

- move toward selected POI
- slightly increase zoom on selection
- return gracefully to overview

### Suggested transitions

- hover label in: 150ms to 220ms
- panel open: 280ms to 380ms
- focus pan: 400ms to 550ms
- reset: 450ms ease-out

---

## 16) Technical build recommendation

### Recommended front-end stack

- **Next.js**
- **React**
- **Tailwind CSS**
- **Motion / Framer Motion** for camera/UI transitions
- **Zustand** for view state and selected POI state
- **TanStack Query** for weather / live status data

### Rendering approach

#### Preferred Phase 1
Use a **DOM + Canvas/WebGL hybrid**:

- hero image as main layer
- optional masked depth layers for foreground and background
- hotspots in HTML/SVG overlay
- motion and focus controlled in React state

#### Optional enhancement
Use **React Three Fiber** only if the team wants stronger depth illusion with image planes.

### Why not full 3D yet

Because this is currently based on one hero image plus real facility info, a full 3D rebuild would add cost without adding enough practical value in Phase 1.

---

## 17) Suggested component structure

```txt
/app/alley-pond/page.tsx
/components/alleypond/HeroScene.tsx
/components/alleypond/ViewControls.tsx
/components/alleypond/HotspotLayer.tsx
/components/alleypond/HotspotDot.tsx
/components/alleypond/DetailPanel.tsx
/components/alleypond/FacilitySummary.tsx
/components/alleypond/WeatherCard.tsx
/components/alleypond/ViewPresetBar.tsx
/data/alley-pond-pois.json
/data/alley-pond-calibration.json
/data/alley-pond-facility-specs.json
```

---

## 18) Data model recommendation

### alley-pond-facility-specs.json

Store:

- official name
- address
- phone
- facility type
- public specs
- verification status flags
- hours verification status

### alley-pond-pois.json

Store:

- each hotspot
- category
- coordinates
- labels
- description
- image asset
- visibility rules

### alley-pond-calibration.json

Store:

- truth-map image reference
- hero image reference
- anchor pairs
- projection settings

### weather service

Use a real weather API and compute:

- temperature
- humidity
- wind speed
- wind direction
- wind component relative to hitting direction

---

## 19) What the first release should ship

### Must-have

- full-screen hero image
- smooth zoom in/out
- limited tilt effect
- reset view
- hoverable POIs
- detail panel
- facility summary panel
- live weather + humidity + wind
- useful facility facts
- parking, bays, lounge, mini-golf, practice area, and target hotspots

### Nice-to-have

- layered parallax depth masks
- image thumbnails per POI
- view preset filters
- mobile simplified mode
- keyboard navigation

### Later only

- true four-view rotation
- real 3D site model
- shot-tracking analytics
- occupancy / booking integration
- live lesson schedule

---

## 20) Content / copy rules

### Tone

- clear
- calm
- premium
- practical
- locally grounded

### Copy should feel like

- a venue guide
- a range/practice explorer
- a useful facility dashboard

### Copy should not feel like

- a fake tournament analytics product
- a game HUD
- a fantasy course simulator

---

## 21) Risks and how to avoid them

### Risk 1: fake golf language

**Fix**: use golf-center language, not course-strategy language.

### Risk 2: fake rotation

**Fix**: label the control Tilt / Focus / View, not full Rotate.

### Risk 3: inaccurate hotspot placement

**Fix**: calibrate from top-down truth map to hero image.

### Risk 4: over-designed dashboard

**Fix**: keep only useful cards and one detail panel.

### Risk 5: inconsistent public facts

**Fix**: mark uncertain facts as “publicly listed” and verify directly later.

---

## 22) Recommended build phases

### Phase 1 — Beautiful almost-3D explorer

Deliver:

- one premium hero background
- zoom / tilt / reset
- hotspot layer
- detail cards
- weather / conditions
- facility facts
- truth-map calibration file

### Phase 2 — Better depth

Deliver:

- layered image planes
- stronger parallax
- better focus animation
- target-zone glow overlays

### Phase 3 — Real data enhancements

Deliver:

- verified yardages
- real POI thumbnails
- live hours / notices
- lesson or booking integration
- occupancy / status if available

### Phase 4 — Directional or true-3D upgrade

Deliver only if needed:

- four-view master-scene system, or
- real 3D modeled site

---

## 23) Final recommendation

The best first product is:

**a premium almost-3D golf-center explorer with one beautiful hero image, real facility-focused dashboard content, and data-driven hotspots projected from the true site map.**

That gives you something that:

- looks impressive on a large screen
- feels interactive and modern
- respects the real venue
- avoids fake golf jargon
- can later upgrade into multi-view or true-3D if needed

---

## 24) Reference sources used for the plan

- NYC Parks concessions listing for Alley Pond Golf Center
- NYC Tourism listing for Alley Pond Golf Center
- 2016 renovation coverage from Long Island Press / QNS / related reporting
- Dale Spina public bio site
- NYC Comptroller 2018 audit
- The City Record 2025 concession award notice

