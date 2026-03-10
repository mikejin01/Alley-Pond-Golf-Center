import { useEffect, useRef } from 'react';
import '../../style.css'; // Import the legacy design CSS directly

const LegacyDesign = () => {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Prevent hydration/setup if ref isn't ready
        if (!containerRef.current) return;

        // --- Animation Logic from original main.js ---

        // Hero Entrance
        setTimeout(() => {
            const hero = containerRef.current?.querySelector('#hero');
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

        const reveals = containerRef.current.querySelectorAll('.reveal');
        reveals.forEach(el => observer.observe(el));

        // Header Scroll Effect
        const handleScroll = () => {
            const header = containerRef.current?.querySelector('#header');
            if (header) {
                if (window.scrollY > 50) {
                    header.classList.add('scrolled');
                } else {
                    header.classList.remove('scrolled');
                }
            }
        };
        window.addEventListener('scroll', handleScroll);

        // 3D Tilt Effect for Service Cards
        const cards = containerRef.current.querySelectorAll('.service-card') as NodeListOf<HTMLElement>;
        const mouseMoveHandlers = new Map();
        const mouseLeaveHandlers = new Map();

        cards.forEach(card => {
            const handleMouseMove = (e: MouseEvent) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                const centerX = rect.width / 2;
                const centerY = rect.height / 2;

                const rotateX = (y - centerY) / 20;
                const rotateY = (centerX - x) / 20;

                const inner = card.querySelector('.card-inner') as HTMLElement;
                if (inner) inner.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.03)`;
            };

            const handleMouseLeave = () => {
                const inner = card.querySelector('.card-inner') as HTMLElement;
                if (inner) inner.style.transform = `rotateX(0deg) rotateY(0deg) scale(1)`;
            };

            card.addEventListener('mousemove', handleMouseMove);
            card.addEventListener('mouseleave', handleMouseLeave);

            mouseMoveHandlers.set(card, handleMouseMove);
            mouseLeaveHandlers.set(card, handleMouseLeave);
        });

        // Cleanup phase
        return () => {
            reveals.forEach(el => observer.unobserve(el));
            window.removeEventListener('scroll', handleScroll);
            cards.forEach(card => {
                if (mouseMoveHandlers.has(card)) {
                    card.removeEventListener('mousemove', mouseMoveHandlers.get(card));
                }
                if (mouseLeaveHandlers.has(card)) {
                    card.removeEventListener('mouseleave', mouseLeaveHandlers.get(card));
                }
            });
        };
    }, []);

    return (
        <div ref={containerRef} className="legacy-design-wrapper">
            <header id="header">
                <div className="container header-content">
                    <div className="logo">
                        <a href="/" className="logo-text">ALLEY POND GOLF CENTER</a>
                    </div>
                    <nav className="main-nav">
                        <div className="nav-links">
                            <a href="#tradition">Tradition</a>
                            <a href="#offerings">Offerings</a>
                            <a href="/3d-view-2" style={{ color: "var(--color-secondary)", fontWeight: 700 }}>3D Experience</a>
                            <a href="#vision">Vision</a>
                            <a href="#footer">Contact</a>
                        </div>
                    </nav>
                    <div className="header-cta">
                        <a href="tel:+17182259187">Book a Tee Time</a>
                    </div>
                </div>
            </header>

            <main>
                <section id="hero">
                    <div className="hero-bg"></div>
                    <div className="container hero-content">
                        <div className="hero-text">
                            <h1 className="hero-title reveal">Tradition <br /><span className="italic">on the tee.</span></h1>
                            <p className="hero-subtitle reveal delay-1">New York's Elite Golf Destination</p>
                        </div>

                        <a href="/3d-view-2" className="hero-preview reveal delay-2">
                            <div className="preview-inner">
                                <div className="preview-bg" style={{ backgroundImage: "url('/dashboard-preview.webp')", filter: "brightness(0.8) contrast(1.1)" }}></div>
                                <div className="preview-overlay">
                                    <div className="play-btn">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="white"><path d="M8 5v14l11-7z" /></svg>
                                    </div>
                                    <div className="preview-info">
                                        <span className="preview-label">INTERACTIVE LAYER</span>
                                        <h3 className="preview-title">Explore Course <span className="italic">3D Map</span></h3>
                                    </div>
                                </div>
                            </div>
                        </a>
                    </div>
                </section>

                <section id="tradition" className="section">
                    <div className="container offset-grid">
                        <div className="image-shifter reveal">
                            <img src="/range-hero.jpg" className="main-img" alt="The Range" />
                            <img src="/aerial-green.jpg" className="sub-img" alt="Pristine Green" />
                        </div>
                        <div className="tradition-text reveal delay-1">
                            <h2>Focused on <br /><span className="italic">tradition.</span></h2>
                            <p>Tradition is treated as a working standard. Decisions are made with reference to what has proven durable over time. Alley Pond Golf Center represents the intersection of classic NYC golf history and modern high-tech facilities.</p>
                            <div style={{ marginTop: "40px", marginBottom: "20px" }}>
                                <div className="header-cta"><a href="#offerings">Discover More</a></div>
                            </div>
                        </div>
                    </div>
                </section>

                <section id="vision">
                    <div className="container vision-wrap">
                        <p className="reveal">"The purpose here is continuity. Play is approached as something sustained over time, not refreshed for effect."</p>
                        <div className="reveal delay-1" style={{ height: "2px", width: "60px", background: "var(--color-secondary)", margin: "40px auto" }}></div>
                    </div>
                </section>

                <section id="offerings" className="section">
                    <div className="container">
                        <h2 className="reveal" style={{ fontSize: "3.5rem", textAlign: "center", marginBottom: "80px" }}>The <span className="italic">Offerings.</span></h2>
                        <div className="services-grid">
                            <div className="service-card reveal">
                                <div className="card-inner">
                                    <div className="card-front" style={{ backgroundImage: "url('/range-hero.jpg')" }}>
                                        <div className="card-content">
                                            <h3>Driving Range</h3>
                                            <p>State-of-the-art double-decker facility with 70+ stalls.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="service-card reveal delay-1">
                                <div className="card-inner">
                                    <div className="card-front" style={{ backgroundImage: "url('/mini-golf-premium.jpg')" }}>
                                        <div className="card-content">
                                            <h3>Miniature Golf</h3>
                                            <p>18 holes of beautifully landscaped, architectural fun.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="service-card reveal delay-2">
                                <div className="card-inner">
                                    <div className="card-front" style={{ backgroundImage: "url('/lifestyle-detail.jpg')" }}>
                                        <div className="card-content">
                                            <h3>Pro Shop</h3>
                                            <p>Certified PGA professionals and premium gear.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section id="lifestyle" className="section">
                    <div className="container">
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "4px" }}>
                            <img src="/gallery1.jpg" style={{ width: "100%", aspectRatio: "16/9", objectFit: "cover" }} className="reveal" />
                            <img src="/gallery4.jpg" style={{ width: "100%", aspectRatio: "16/9", objectFit: "cover" }} className="reveal delay-1" />
                        </div>
                    </div>
                </section>
            </main>

            <footer id="footer">
                <div className="container">
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "40px" }}>
                        <div style={{ maxWidth: "300px" }}>
                            <h4 className="logo-text">ALLEY POND GOLF CENTER</h4>
                            <p style={{ marginTop: "20px", fontSize: "0.9rem", opacity: 0.6 }}>232-01 Northern Blvd <br /> Douglaston, NY 11362</p>
                        </div>
                        <div>
                            <h4 style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "2px", marginBottom: "20px" }}>Support</h4>
                            <p style={{ fontSize: "0.9rem", opacity: 0.6, marginBottom: "10px" }}>General: +1 718-225-9187</p>
                            <p style={{ fontSize: "0.9rem", opacity: 0.6 }}>Lessons: inquiry@alleypond.com</p>
                        </div>
                    </div>
                    <div className="footer-bottom">
                        <p>&copy; 2026 Alley Pond Golf Center. All Rights Reserved.</p>
                        <p>Design by AG</p>
                        <div style={{ display: "flex", gap: "20px" }}>
                            <a href="#">Instagram</a>
                            <a href="#">Facebook</a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default LegacyDesign;
