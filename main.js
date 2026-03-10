import './style.css'

document.querySelector('#app').innerHTML = `
  <header id="header">
    <div class="container header-content">
      <div class="logo">
        <a href="/" class="logo-text">ALLEY POND GOLF CENTER</a>
      </div>
      <nav class="main-nav">
        <div class="nav-links">
          <a href="#tradition">Tradition</a>
          <a href="#offerings">Offerings</a>
          <a href="/3d-view-2" style="color: var(--color-secondary); font-weight: 700;">3D Experience</a>
          <a href="#vision">Vision</a>
          <a href="#footer">Contact</a>
        </div>
      </nav>
      <div class="header-cta">
        <a href="tel:+17182259187">Book a Tee Time</a>
      </div>
    </div>
  </header>

  <main>
    <section id="hero">
      <div class="hero-bg"></div>
      <div class="container hero-content">
        <div class="hero-text">
          <h1 class="hero-title reveal">Tradition <br><span class="italic">on the tee.</span></h1>
          <p class="hero-subtitle reveal delay-1">New York's Elite Golf Destination</p>
        </div>

        <a href="/3d-view-2" class="hero-preview reveal delay-2">
          <div class="preview-inner">
            <div class="preview-bg" style="background-image: url('/dashboard-preview.webp'); filter: brightness(0.8) contrast(1.1);"></div>
            <div class="preview-overlay">
              <div class="play-btn">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="white"><path d="M8 5v14l11-7z"/></svg>
              </div>
              <div class="preview-info">
                <span class="preview-label">INTERACTIVE LAYER</span>
                <h3 class="preview-title">Explore Course <span class="italic">3D Map</span></h3>
              </div>
            </div>
          </div>
        </a>
      </div>
    </section>

    <section id="tradition" class="section">
      <div class="container offset-grid">
        <div class="image-shifter reveal">
          <img src="/range-hero.jpg" class="main-img" alt="The Range">
          <img src="/aerial-green.jpg" class="sub-img" alt="Pristine Green">
        </div>
        <div class="tradition-text reveal delay-1">
          <h2>Focused on <br><span class="italic">tradition.</span></h2>
          <p>Tradition is treated as a working standard. Decisions are made with reference to what has proven durable over time. Alley Pond Golf Center represents the intersection of classic NYC golf history and modern high-tech facilities.</p>
          <div style="margin-top: 40px; margin-bottom: 20px;">
            <div class="header-cta"><a href="#offerings">Discover More</a></div>
          </div>
        </div>
      </div>
    </section>

    <section id="vision">
      <div class="container vision-wrap">
        <p class="reveal">"The purpose here is continuity. Play is approached as something sustained over time, not refreshed for effect."</p>
        <div class="reveal delay-1" style="height: 2px; width: 60px; background: var(--color-secondary); margin: 40px auto;"></div>
      </div>
    </section>

    <section id="offerings" class="section">
      <div class="container">
        <h2 class="reveal" style="font-size: 3.5rem; text-align: center; margin-bottom: 80px;">The <span class="italic">Offerings.</span></h2>
        <div class="services-grid">
          <div class="service-card reveal">
            <div class="card-inner">
              <div class="card-front" style="background-image: url('/range-hero.jpg')">
                <div class="card-content">
                  <h3>Driving Range</h3>
                  <p>State-of-the-art double-decker facility with 70+ stalls.</p>
                </div>
              </div>
            </div>
          </div>
          <div class="service-card reveal delay-1">
            <div class="card-inner">
              <div class="card-front" style="background-image: url('/mini-golf-premium.jpg')">
                <div class="card-content">
                  <h3>Miniature Golf</h3>
                  <p>18 holes of beautifully landscaped, architectural fun.</p>
                </div>
              </div>
            </div>
          </div>
          <div class="service-card reveal delay-2">
            <div class="card-inner">
              <div class="card-front" style="background-image: url('/lifestyle-detail.jpg')">
                <div class="card-content">
                  <h3>Pro Shop</h3>
                  <p>Certified PGA professionals and premium gear.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="lifestyle" class="section">
       <div class="container">
         <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 4px;">
            <img src="/gallery1.jpg" style="width: 100%; aspect-ratio: 16/9; object-fit: cover;" class="reveal">
            <img src="/gallery4.jpg" style="width: 100%; aspect-ratio: 16/9; object-fit: cover;" class="reveal delay-1">
         </div>
       </div>
    </section>
  </main>

  <footer id="footer">
    <div class="container">
      <div style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 40px;">
        <div style="max-width: 300px;">
          <h4 class="logo-text">ALLEY POND GOLF CENTER</h4>
          <p style="margin-top: 20px; font-size: 0.9rem; opacity: 0.6;">232-01 Northern Blvd <br> Douglaston, NY 11362</p>
        </div>
        <div>
          <h4 style="font-size: 0.75rem; text-transform: uppercase; letter-spacing: 2px; margin-bottom: 20px;">Support</h4>
          <p style="font-size: 0.9rem; opacity: 0.6; margin-bottom: 10px;">General: +1 718-225-9187</p>
          <p style="font-size: 0.9rem; opacity: 0.6;">Lessons: inquiry@alleypond.com</p>
        </div>
      </div>
      <div class="footer-bottom">
        <p>&copy; 2026 Alley Pond Golf Center. All Rights Reserved.</p>
        <p>Design by AG</p>
        <div style="display: flex; gap: 20px;">
          <a href="#">Instagram</a>
          <a href="#">Facebook</a>
        </div>
      </div>
    </div>
  </footer>
`

// Animation Logic
document.addEventListener('DOMContentLoaded', () => {
  // Hero Entrance
  setTimeout(() => {
    const hero = document.querySelector('#hero');
    if (hero) hero.classList.add('loaded');
  }, 100);

  // Scroll Observer for Reveals
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, observerOptions);

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  // Header Scroll Effect
  window.addEventListener('scroll', () => {
    const header = document.querySelector('#header');
    if (header) {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }
  });

  // 3D Tilt Effect for Service Cards
  const cards = document.querySelectorAll('.service-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = (y - centerY) / 20;
      const rotateY = (centerX - x) / 20;

      const inner = card.querySelector('.card-inner');
      if (inner) inner.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.03)`;
    });

    card.addEventListener('mouseleave', () => {
      const inner = card.querySelector('.card-inner');
      if (inner) inner.style.transform = `rotateX(0deg) rotateY(0deg) scale(1)`;
    });
  });
});
