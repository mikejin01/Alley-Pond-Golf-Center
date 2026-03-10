import './dashboard.css'

document.querySelector('#dashboard-app').innerHTML = `
  <section id="hero-os">
    <!-- Base 3D Background Layer -->
    <div class="os-bg"></div>
    <!-- Dark Gradient Overlay for Readability -->
    <div class="os-overlay"></div>
    
    <!-- Tactical Overlays (Floating on Course) -->
    <div class="tactical-layer" id="tactical-view-layer">
       <!-- Pin / Green Indicator -->
       <div class="tac-marker pin-marker" id="pin-marker" style="top: 25%; left: 35%; transition: top 1s, left 1s; cursor: pointer;">
          <div class="pulse"></div>
          <div class="marker-dot"></div>
          <div class="marker-label">Pin</div>
       </div>

       <!-- Yardage Waypoints -->
       <div class="tac-waypoint" id="wp1" style="top: 38%; left: 45%; transition: top 1s, left 1s; cursor: pointer;">
          <div class="wp-dot"></div>
          <p class="wp-label" id="wp-label1">138 yd</p>
       </div>
       <div class="tac-waypoint" id="wp2" style="top: 55%; left: 58%; transition: top 1s, left 1s; cursor: pointer;">
          <div class="wp-dot"></div>
          <p class="wp-label" id="wp-label2">186 yd</p>
       </div>

       <!-- Dispersion & Carry Visuals -->
       <div id="dispersion-ellipse" class="dispersion-ellipse" style="top: 25%; left: 35%; width: 60px; height: 40px; transition: all 1s;"></div>
       <div id="carry-ring" class="carry-ring" style="top: 25%; left: 35%; width: 120px; height: 120px; transition: all 1s;"></div>

       <!-- Shot Line (SVG) -->
       <svg class="shot-line" viewBox="0 0 1000 1000" preserveAspectRatio="none">
          <path id="shot-line-path" d="M 520, 800 Q 600, 550 450, 380 T 350, 250" fill="none" stroke="rgba(197, 255, 0, 0.4)" stroke-width="3" stroke-dasharray="10 5" style="transition: d 1s;" />
       </svg>
    </div>

    <!-- Interface Layer (Glass Panels) -->
    <div class="os-interface">
      <!-- HEADER -->
      <header class="os-header">
        <div class="os-logo">
          <a href="/" style="text-decoration:none; display:flex; align-items:center; gap:8px;">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" stroke-width="2"><path d="M19 12H5m7 7l-7-7 7-7"/></svg>
            <span style="font-weight: 800; color: white;">ALLEY POND</span> <span style="opacity:0.5; color:white;">/ TACTICS</span>
          </a>
        </div>
        <div class="os-nav">
          <div class="os-nav-item active">Live Range</div>
          <div class="os-nav-item">Sessions</div>
          <div class="os-nav-item">Performance</div>
          <div class="os-nav-item">Practice Plan</div>
          <div class="os-nav-item">Insights</div>
        </div>
        <div class="os-user">
          <span style="font-size: 0.7rem; color: var(--color-text-muted);">Mike Jin / Pro-Am</span>
        </div>
      </header>

      <!-- LEFT SIDEBAR -->
      <aside class="os-side-left">
        <!-- Range Context -->
        <div class="hole-title">
           <h1 id="ui-target-title" style="font-size: 2.2rem; margin-bottom: 5px;">Target: 150yd</h1>
           <p style="font-size: 0.8rem; color: var(--color-primary); letter-spacing: 2px;">ALLEY POND PERFORMANCE</p>
        </div>

        <div class="glass-panel">
          <h3 class="panel-title">COURSE CONDITIONS</h3>
          <div class="stat-box" style="margin-bottom: 16px;">
            <p class="stat-label">Crosswind Right</p>
            <p class="stat-value"><span id="val-wind">9</span> <span style="font-size: 0.8rem; opacity: 0.5;">mph, <span id="val-wind-dir">Northeast</span></span></p>
          </div>
          <div class="stat-grid">
            <div class="stat-box">
              <p class="stat-label">Temperature</p>
              <p class="stat-value"><span id="val-temp">22</span>° <span style="font-size: 0.6rem;">C</span></p>
            </div>
            <div class="stat-box">
              <p class="stat-label">Humidity</p>
              <p class="stat-value"><span id="val-humidity">48</span>%</p>
            </div>
          </div>
        </div>

        <div class="glass-panel ai-tip-card">
          <h3 class="panel-title">AI TIP</h3>
          <p id="val-ai-tip" style="font-size: 0.8rem; opacity: 0.8; line-height: 1.5;">Try a 6-Iron on <strong style="color:var(--color-primary)">Hole 10</strong>, crosswind right at 9 mph. Your expected carry is 162 yds ±5 to avoid the right bunker.</p>
        </div>
      </aside>

      <!-- CENTER DISPLAY (Empty for Background Visibility) -->
      <div class="os-center">
         <div id="coming-soon-msg" style="display:none; position:absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); text-align: center;">
            <h2 style="font-size: 2rem; color: white;">MODULE OFFLINE</h2>
            <p style="color: var(--color-primary);">Select Tactics to view 3D Map</p>
         </div>
      </div>

      <!-- RIGHT SIDEBAR -->
      <aside class="os-side-right">
        <div class="glass-panel">
          <h3 class="panel-title">TARGET ANALYTICS</h3>
          <div class="stat-grid" style="margin-bottom: 24px;">
            <div class="stat-box">
              <p class="stat-label">Carry Accuracy</p>
              <p class="stat-value" id="val-avg-score">92%</p>
            </div>
            <div class="stat-box">
              <p class="stat-label">Dispersion</p>
              <p class="stat-value" id="val-rank">±4yd</p>
            </div>
            <div class="stat-box">
              <p class="stat-label">Miss Bias</p>
              <p class="stat-value" id="val-up-down">Left</p>
            </div>
            <div class="stat-box">
              <p class="stat-label">Confidence</p>
              <p class="stat-value" id="val-gir" style="color: var(--color-primary);">High</p>
            </div>
          </div>
          
          <h3 class="panel-title">CLUB ANALYTICS</h3>
          <div class="stat-box">
             <div style="display:flex; justify-content:center; margin-bottom: 12px;">
                <img src="/iron-render.png" alt="Forged Iron" style="height: 120px; object-fit: contain; filter: drop-shadow(0 10px 10px rgba(0,0,0,0.8));">
             </div>
             <p class="stat-label" style="display:flex; justify-content:space-between;">
               <span id="val-club">Callaway Apex (6 Iron)</span>
               <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 22h20L12 2z"/></svg>
             </p>
             <div style="display: flex; justify-content: space-between; align-items: flex-end; margin-top: 10px;">
               <div>
                  <p class="stat-label">Carry</p>
                  <p class="stat-value" style="color:var(--color-text);"><span id="val-carry">162</span> <span style="font-size: 0.6rem;">yds</span></p>
               </div>
               <div>
                  <p class="stat-label">Total</p>
                  <p class="stat-value"><span id="val-total">175</span> <span style="font-size: 0.6rem;">yds</span></p>
               </div>
               <div>
                  <p class="stat-label">Variance</p>
                  <p class="stat-value"><span id="val-variance">±5</span> <span style="font-size: 0.6rem;">yds</span></p>
               </div>
             </div>
          </div>
        </div>
      </aside>

      <!-- FOOTER CONTROLS -->
      <footer class="os-footer">
        <div class="glass-panel os-controls">
           <div class="hole-selector">
              <div class="hole-nav">&lt;</div>
              <div class="hole-num">75</div>
              <div class="hole-num">100</div>
              <div class="hole-num active">150</div>
              <div class="hole-num">200</div>
              <div class="hole-num">Blue</div>
              <div class="hole-nav">&gt;</div>
           </div>
           <div style="width: 1px; height: 30px; background: var(--color-glass-border);"></div>
           <div style="text-align: center; display:flex; gap: 20px;">
              <div>
                <p style="font-size: 0.5rem; color: var(--color-text-muted);">SESSION BALLS</p>
                <p style="font-size: 1.2rem; font-weight: 700;" id="val-par">64</p>
              </div>
              <div>
                <p style="font-size: 0.5rem; color: var(--color-primary);">ELAPSED</p>
                <p style="font-size: 1.2rem; font-weight: 700; color: var(--color-primary);" id="val-yards">42m</p>
              </div>
           </div>
        </div>
      </footer>
    </div>
  </section>
`
// Data Model for Interactivity (Target-based)
const targetData = {
  '75': {
    balls: '12', time: '12m',
    wind: '4', windDir: 'South', temp: '24', humidity: '55',
    aiTip: 'Focused on distance control for 50-75yd wedges. Your last 5 shots averaged a 4yd long dispersion.',
    accuracy: '88%', dispersion: '±3yd', missBias: 'Long', confidence: 'High',
    club: 'Titleist Vokey SM9 (LW)', carry: '74', total: '76', variance: '±2',
    markerTop: '65%', markerLeft: '45%',
    dispWidth: '40px', dispHeight: '30px', ringSize: '80px',
    wp1Top: '75%', wp1Left: '48%', wp1Label: '50 yd',
    wp2Top: '85%', wp2Left: '52%', wp2Label: 'Launch',
    shotPath: 'M 520, 950 Q 500, 750 480, 680'
  },
  '100': {
    balls: '24', time: '20m',
    wind: '6', windDir: 'West', temp: '23', humidity: '50',
    aiTip: 'Strong start line today. Aim 2 yards right of the target to account for the slight crosswind draw.',
    accuracy: '94%', dispersion: '±2yd', missBias: 'Tight', confidence: 'Exceptional',
    club: 'Titleist Vokey SM9 (GW)', carry: '102', total: '105', variance: '±1',
    markerTop: '50%', markerLeft: '40%',
    dispWidth: '30px', dispHeight: '20px', ringSize: '100px',
    wp1Top: '65%', wp1Left: '42%', wp1Label: '75 yd',
    wp2Top: '80%', wp2Left: '48%', wp2Label: 'Carry',
    shotPath: 'M 550, 900 Q 500, 700 450, 520'
  },
  '150': {
    balls: '64', time: '42m',
    wind: '9', windDir: 'Northeast', temp: '22', humidity: '48',
    aiTip: 'Carry is dropping slightly as the session progresses. Check your strike location on the face.',
    accuracy: '92%', dispersion: '±4yd', missBias: 'Left', confidence: 'High',
    club: 'Callaway Apex (6 Iron)', carry: '162', total: '175', variance: '±5',
    markerTop: '25%', markerLeft: '35%',
    dispWidth: '60px', dispHeight: '40px', ringSize: '140px',
    wp1Top: '38%', wp1Left: '45%', wp1Label: '138 yd',
    wp2Top: '55%', wp2Left: '58%', wp2Label: '186 yd',
    shotPath: 'M 520, 800 Q 600, 550 450, 380 T 350, 250'
  },
  '200': {
    balls: '10', time: '55m',
    wind: '11', windDir: 'North', temp: '21', humidity: '45',
    aiTip: 'Dispersion is widening at 200yd. Consider a more conservative target line.',
    accuracy: '75%', dispersion: '±12yd', missBias: 'Short', confidence: 'Moderate',
    club: 'TaylorMade Stealth (4H)', carry: '195', total: '210', variance: '±8',
    markerTop: '15%', markerLeft: '55%',
    dispWidth: '100px', dispHeight: '70px', ringSize: '180px',
    wp1Top: '40%', wp1Left: '50%', wp1Label: '150 yd',
    wp2Top: '60%', wp2Left: '58%', wp2Label: '200 yd',
    shotPath: 'M 580, 900 Q 550, 600 620, 350'
  },
  'Blue': {
    balls: '8', time: '62m',
    wind: '14', windDir: 'East', temp: '20', humidity: '42',
    aiTip: 'Extreme range target. Focus on rhythm, not power.',
    accuracy: '60%', dispersion: '±15yd', missBias: 'Right', confidence: 'Developing',
    club: 'Ping G430 (Driver)', carry: '265', total: '290', variance: '±12',
    markerTop: '10%', markerLeft: '70%',
    dispWidth: '140px', dispHeight: '90px', ringSize: '240px',
    wp1Top: '35%', wp1Left: '60%', wp1Label: '200 yd',
    wp2Top: '50%', wp2Left: '65%', wp2Label: '300 yd',
    shotPath: 'M 650, 950 Q 600, 600 750, 200'
  }
};

document.addEventListener('DOMContentLoaded', () => {
  // 3D Tilt Effect
  const panels = document.querySelectorAll('.glass-panel');
  panels.forEach(panel => {
    panel.addEventListener('mousemove', (e) => {
      const rect = panel.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = (centerY - y) / 20;
      const rotateY = (x - centerX) / 20;

      panel.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
      panel.style.boxShadow = `${rotateY * -1}px ${rotateX}px 20px rgba(0,0,0,0.3)`;
    });

    panel.addEventListener('mouseleave', () => {
      panel.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)`;
      panel.style.boxShadow = `0 10px 30px rgba(0,0,0,0.5)`;
    });
  });

  // Navigation Logic
  const navItems = document.querySelectorAll('.os-nav-item');
  const tacticalLayer = document.getElementById('tactical-view-layer');
  const comingSoon = document.getElementById('coming-soon-msg');

  navItems.forEach(item => {
    item.addEventListener('click', () => {
      navItems.forEach(nav => nav.classList.remove('active'));
      item.classList.add('active');

      if (item.textContent === 'Live Range') {
        tacticalLayer.style.opacity = '1';
        comingSoon.style.display = 'none';
      } else {
        tacticalLayer.style.opacity = '0';
        comingSoon.style.display = 'block';
        comingSoon.querySelector('h2').textContent = item.textContent.toUpperCase();
        comingSoon.querySelector('p').textContent = `Syncing ${item.textContent} Data...`;
      }
    });
  });

  // Tactical Marker Interactivity
  const updateTarget = (targetId) => {
    const data = targetData[targetId];
    if (!data) return;

    // Set Active Class in footer
    const holeNums = document.querySelectorAll('.hole-num');
    holeNums.forEach(n => {
      n.classList.remove('active');
      if (n.textContent === targetId) n.classList.add('active');
    });

    // Update Text Items
    document.getElementById('ui-target-title').textContent = isNaN(targetId) ? `Target: ${targetId}` : `Target: ${targetId}yd`;
    document.getElementById('val-par').textContent = data.balls;
    document.getElementById('val-yards').textContent = data.time;
    document.getElementById('val-wind').textContent = data.wind;
    document.getElementById('val-wind-dir').textContent = data.windDir;
    document.getElementById('val-temp').textContent = data.temp;
    document.getElementById('val-humidity').textContent = data.humidity;
    document.getElementById('val-ai-tip').innerHTML = data.aiTip;
    document.getElementById('val-avg-score').textContent = data.accuracy;
    document.getElementById('val-rank').textContent = data.dispersion;
    document.getElementById('val-up-down').textContent = data.missBias;
    document.getElementById('val-gir').textContent = data.confidence;
    document.getElementById('val-club').textContent = data.club;
    document.getElementById('val-carry').textContent = data.carry;
    document.getElementById('val-total').textContent = data.total;
    document.getElementById('val-variance').textContent = data.variance;

    // Update Tactical Positions
    document.getElementById('pin-marker').style.top = data.markerTop;
    document.getElementById('pin-marker').style.left = data.markerLeft;

    const disp = document.getElementById('dispersion-ellipse');
    disp.style.top = data.markerTop;
    disp.style.left = data.markerLeft;
    disp.style.width = data.dispWidth;
    disp.style.height = data.dispHeight;

    const ring = document.getElementById('carry-ring');
    ring.style.top = data.markerTop;
    ring.style.left = data.markerLeft;
    ring.style.width = data.ringSize;
    ring.style.height = data.ringSize;

    document.getElementById('wp1').style.top = data.wp1Top;
    document.getElementById('wp1').style.left = data.wp1Left;
    document.getElementById('wp-label1').textContent = data.wp1Label;

    document.getElementById('wp2').style.top = data.wp2Top;
    document.getElementById('wp2').style.left = data.wp2Left;
    document.getElementById('wp-label2').textContent = data.wp2Label;

    document.getElementById('shot-line-path').setAttribute('d', data.shotPath);

    // Animate background slightly
    const bg = document.querySelector('.os-bg');
    bg.style.transform = 'scale(1.05)';
    bg.style.filter = 'contrast(1.2) saturate(1.3) brightness(1.1)';
    setTimeout(() => {
      bg.style.transform = 'scale(1)';
      bg.style.filter = 'contrast(1.15) saturate(1.2) brightness(0.9)';
    }, 500);
  };

  const holeNums = document.querySelectorAll('.hole-num');
  holeNums.forEach(num => {
    num.addEventListener('click', () => updateTarget(num.textContent));
  });

  // Link on-map markers to selection (demo mapping)
  document.getElementById('pin-marker').addEventListener('click', () => updateTarget('150'));
  document.getElementById('wp1').addEventListener('click', () => updateTarget('200')); // Link wp1 to 200yd for demo
  document.getElementById('wp2').addEventListener('click', () => updateTarget('Blue')); // Link wp2 to Blue for demo
});
