import React, { useState, useEffect, useRef } from "react";

// --- DATA ---
const PROPERTIES = [
  { id: 1, name: "Villa Orenthal", location: "Clifton, Cape Town", price: "R 68,000,000", status: "FOR SALE", img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1200&auto=format&fit=crop" },
  { id: 2, name: "Maison du Lac", location: "Constantia, Cape Town", price: "R 42,000,000", status: "OFF-MARKET", img: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1200&auto=format&fit=crop" },
  { id: 3, name: "The Meridian Penthouse", location: "Waterfront, Cape Town", price: "SOLD", status: "SOLD", img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200&auto=format&fit=crop" }
];

const LOCATIONS = [
  { id: "cpt", city: "Cape Town", country: "South Africa", count: 23, gradient: "linear-gradient(135deg, #1e3c5a 0%, #0a192f 100%)" },
  { id: "dxb", city: "Dubai", country: "United Arab Emirates", count: 18, gradient: "linear-gradient(135deg, #a67c00 0%, #594300 100%)" },
  { id: "lis", city: "Lisbon", country: "Portugal", count: 14, gradient: "linear-gradient(135deg, #9c4a30 0%, #4a1f12 100%)" }
];

// --- CSS INJECTION ---
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Jost:wght@300;400;500;600&display=swap');

:root {
  --bg: #faf8f4;
  --surface: #ffffff;
  --text: #1c1917;
  --text-muted: #9b9186;
  --accent: #8b6914;
  --accent-light: #f5ecd7;
  --dark: #1c1917;
  --border: rgba(28, 25, 23, 0.1);
  --font-serif: 'Cormorant Garamond', serif;
  --font-sans: 'Jost', sans-serif;
  --ease-slow: cubic-bezier(0.22, 1, 0.36, 1);
}

* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: var(--font-sans); background: var(--bg); color: var(--text); -webkit-font-smoothing: antialiased; overflow-x: hidden; font-weight: 400; }

/* Scroll Reveals */
.reveal { opacity: 0; transform: translateY(30px); transition: opacity 0.8s var(--ease-slow), transform 0.8s var(--ease-slow); }
.reveal.visible { opacity: 1; transform: translateY(0); }
.d-1 { transition-delay: 0.1s; } .d-2 { transition-delay: 0.2s; } .d-3 { transition-delay: 0.3s; }

/* Typography */
h1, h2, h3, .serif { font-family: var(--font-serif); font-weight: 300; color: var(--text); }
.italic { font-style: italic; }
.label { font-family: var(--font-sans); font-size: 10px; text-transform: uppercase; letter-spacing: 0.2em; color: var(--accent); font-weight: 500; }
p { line-height: 1.6; color: var(--text-muted); font-size: 15px; }

/* Navigation */
.nav { position: fixed; top: 0; width: 100%; padding: 1.5rem 5vw; display: flex; justify-content: space-between; align-items: center; background: rgba(255, 255, 255, 0.95); backdrop-filter: blur(10px); border-bottom: 1px solid var(--border); z-index: 100; transition: box-shadow 0.4s ease; }
.nav.scrolled { box-shadow: 0 4px 20px rgba(28,25,23,0.03); }
.logo { font-size: 14px; font-weight: 600; letter-spacing: 0.15em; color: var(--text); text-decoration: none; display: flex; align-items: baseline; gap: 2px; }
.logo-dot { width: 4px; height: 4px; background: var(--accent); border-radius: 50%; display: inline-block; }
.nav-links { display: none; }
@media (min-width: 768px) { .nav-links { display: flex; gap: 3rem; font-size: 13px; font-weight: 400; } }
.nav-link { text-decoration: none; color: var(--text); transition: color 0.3s ease; }
.nav-link:hover { color: var(--accent); }
.nav-contact { font-size: 13px; color: var(--text-muted); display: flex; align-items: center; gap: 0.5rem; text-decoration: none; transition: color 0.3s ease; }
.nav-contact:hover { color: var(--text); }

/* Hero Section */
.hero { min-height: 100vh; padding: 140px 5vw 80px; display: flex; flex-direction: column; }
@media (min-width: 1024px) { .hero { flex-direction: row; align-items: center; justify-content: space-between; } }
.hero-left { flex: 0 0 50%; padding-right: 4vw; display: flex; flex-direction: column; justify-content: center; z-index: 2; }
.hero-title { font-size: clamp(3.5rem, 7vw, 7.5rem); line-height: 0.95; margin: 2rem 0; color: var(--text); }
.hero-title .solid { font-style: normal; font-weight: 600; }
.hero-desc { max-width: 420px; margin-bottom: 3rem; }
.text-cta { display: inline-block; color: var(--accent); text-decoration: none; font-size: 14px; position: relative; padding-bottom: 4px; width: fit-content; transition: color 0.3s ease; }
.text-cta::after { content: ''; position: absolute; bottom: 0; left: 0; width: 0; height: 1px; background: var(--accent); transition: width 0.4s var(--ease-slow); }
.text-cta:hover::after { width: 100%; }

.hero-stats { display: flex; gap: 2.5rem; margin-top: 5rem; border-top: 1px solid var(--border); padding-top: 2rem; }
.stat-col { position: relative; padding-right: 2.5rem; }
.stat-col:not(:last-child)::after { content: ''; position: absolute; right: 0; top: 10%; height: 80%; width: 1px; background: var(--border); }
.stat-num { font-size: 48px; color: var(--accent); line-height: 1; margin-bottom: 0.4rem; font-style: italic; }
.stat-label { color: var(--text-muted); font-size: 10px; }

.hero-right { flex: 0 0 45%; position: relative; height: 600px; display: none; }
@media (min-width: 1024px) { .hero-right { display: block; } }
.img-stack { position: absolute; width: 80%; height: 80%; border-radius: 4px; box-shadow: 0 24px 80px rgba(28,25,23,0.12); object-fit: cover; transition: transform 0.1s linear; }
.img-1 { top: 0; left: 0; z-index: 1; width: 75%; height: 75%; }
.img-2 { top: 10%; left: 15%; z-index: 2; width: 80%; height: 80%; }
.img-3 { top: 20%; left: 30%; z-index: 3; width: 85%; height: 85%; }

/* Featured Properties */
.featured { padding: 120px 5vw; background: var(--surface); }
.section-header { margin-bottom: 4rem; }
.section-title { font-size: clamp(2.5rem, 4vw, 4rem); line-height: 1.1; margin-top: 1rem; }
.section-title .solid { font-style: normal; font-weight: 600; }
.prop-grid { display: grid; grid-template-columns: 1fr; gap: 3rem 2rem; }
@media (min-width: 768px) { .prop-grid { grid-template-columns: repeat(3, 1fr); } }
.prop-card { cursor: pointer; position: relative; }
.prop-img-wrap { width: 100%; aspect-ratio: 3/2; overflow: hidden; border-radius: 4px; margin-bottom: 1.5rem; position: relative; border: 1px solid transparent; transition: border-color 0.4s var(--ease-slow); }
.prop-img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.6s var(--ease-slow); }
.prop-card:hover .prop-img { transform: scale(1.04); }
.prop-card:hover .prop-img-wrap { border-color: var(--accent); }
.prop-badge { position: absolute; top: 1rem; right: 1rem; background: var(--accent); color: white; font-family: var(--font-sans); font-size: 9px; text-transform: uppercase; padding: 4px 10px; border-radius: 2px; letter-spacing: 0.1em; z-index: 2; }
.prop-name { font-size: 22px; margin-bottom: 0.3rem; transition: color 0.3s ease; }
.prop-card:hover .prop-name { color: var(--accent); }
.prop-meta { font-size: 13px; color: var(--text-muted); margin-bottom: 0.8rem; }
.prop-price { font-family: var(--font-sans); font-size: 14px; font-weight: 500; color: var(--accent); }

/* Editorial Feature */
.editorial { background: var(--dark); color: white; display: flex; flex-direction: column; }
@media (min-width: 1024px) { .editorial { flex-direction: row; } }
.ed-img { flex: 0 0 35%; min-height: 50vh; object-fit: cover; }
.ed-content { flex: 0 0 65%; padding: 80px 5vw; display: flex; flex-direction: column; justify-content: center; }
.ed-title { font-size: clamp(2.5rem, 4vw, 52px); color: white; line-height: 1.1; margin: 1.5rem 0 3rem; }
.ed-title .solid { font-style: normal; font-weight: 300; }
.specs-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem 3rem; margin-bottom: 3rem; max-width: 400px; }
.spec-item { font-size: 13px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 0.5rem; }
.spec-label { color: var(--text-muted); margin-right: 0.5rem; }
.btn-outline { background: transparent; border: 1px solid var(--accent); color: var(--accent); padding: 16px 32px; font-family: var(--font-sans); font-size: 11px; text-transform: uppercase; letter-spacing: 0.12em; cursor: pointer; transition: all 0.3s ease; width: fit-content; }
.btn-outline:hover { background: var(--accent); color: var(--dark); }

/* Locations */
.locations { padding: 120px 5vw; background: var(--bg); }
.loc-grid { display: grid; grid-template-columns: 1fr; gap: 1rem; margin-top: 4rem; }
@media (min-width: 768px) { .loc-grid { grid-template-columns: repeat(3, 1fr); } }
.loc-card { height: 400px; border-radius: 4px; padding: 2.5rem; display: flex; flex-direction: column; justify-content: flex-end; position: relative; overflow: hidden; cursor: pointer; }
.loc-bg { position: absolute; inset: 0; z-index: 0; transition: transform 0.6s var(--ease-slow); }
.loc-overlay { position: absolute; inset: 0; background: rgba(0,0,0,0.2); z-index: 1; transition: background 0.4s ease; }
.loc-card:hover .loc-overlay { background: rgba(0,0,0,0.4); }
.loc-card:hover .loc-bg { transform: scale(1.05); }
.loc-content { position: relative; z-index: 2; color: white; }
.loc-city { font-size: 2.5rem; margin-bottom: 0.2rem; }
.loc-country { font-family: var(--font-sans); font-size: 10px; text-transform: uppercase; color: rgba(255,255,255,0.7); letter-spacing: 0.1em; margin-bottom: 1.5rem; }
.loc-count { font-size: 12px; font-family: var(--font-sans); }
.loc-explore { position: absolute; top: 2.5rem; right: 2.5rem; font-family: var(--font-sans); font-size: 12px; color: white; opacity: 0; transform: translateX(-10px); transition: all 0.4s var(--ease-slow); z-index: 2; }
.loc-card:hover .loc-explore { opacity: 1; transform: translateX(0); }

/* Testimonial */
.testimonial { padding: 120px 5vw; background: #f5f1ea; text-align: center; display: flex; flex-direction: column; align-items: center; }
.quote-mark { font-family: var(--font-serif); font-size: 120px; color: var(--accent); line-height: 0.5; margin-bottom: 2rem; opacity: 0.4; }
.quote-text { font-size: clamp(1.8rem, 2.5vw, 2.2rem); max-width: 760px; color: var(--text); margin-bottom: 2.5rem; }
.quote-attr { font-size: 13px; color: var(--text-muted); margin-bottom: 1.5rem; }
.quote-line { width: 40px; height: 1px; background: var(--accent); margin: 0 auto 1.5rem; }
.stars { display: flex; gap: 4px; justify-content: center; }
.star { color: var(--accent); font-size: 16px; }

/* Contact */
.contact { padding: 120px 5vw; background: var(--surface); display: flex; flex-direction: column; gap: 4rem; }
@media (min-width: 900px) { .contact { flex-direction: row; justify-content: space-between; } }
.contact-info { flex: 0 0 40%; }
.contact-form { flex: 0 0 50%; }
.contact-details { margin-top: 3rem; display: flex; flex-direction: column; gap: 1.2rem; }
.cd-row { display: flex; gap: 1rem; font-size: 14px; color: var(--text-muted); align-items: flex-start; }

.form-group { margin-bottom: 1.5rem; }
.form-input { width: 100%; padding: 16px 0; border: none; border-bottom: 1px solid var(--border); background: transparent; font-family: var(--font-sans); font-size: 14px; color: var(--text); transition: border-color 0.3s ease; }
.form-input:focus { outline: none; border-color: var(--accent); }
.form-input::placeholder { color: #ccc; }
textarea.form-input { resize: vertical; min-height: 80px; }
.btn-submit { width: 100%; padding: 18px; background: var(--accent); color: white; border: none; border-radius: 2px; font-family: var(--font-sans); font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em; cursor: pointer; transition: background 0.3s ease; margin-top: 1rem; }
.btn-submit:hover { background: #755810; }
.error-msg { color: #a94442; font-size: 11px; margin-top: 4px; }

.success-card { background: var(--bg); border: 1px solid var(--border); padding: 3rem; text-align: center; border-radius: 4px; box-shadow: 0 10px 30px rgba(0,0,0,0.03); }

/* Footer */
.footer { background: var(--dark); color: white; padding: 80px 5vw 40px; }
.footer-top { display: grid; grid-template-columns: 1fr; gap: 3rem; margin-bottom: 6rem; border-bottom: 1px solid rgba(255,255,255,0.05); padding-bottom: 4rem; }
@media (min-width: 768px) { .footer-top { grid-template-columns: 1fr 1fr 1fr; } }
.f-logo { color: white; font-size: 18px; text-decoration: none; display: flex; align-items: baseline; gap: 2px; margin-bottom: 1rem; letter-spacing: 0.15em; }
.f-tagline { color: var(--text-muted); font-size: 14px; }
.f-links { display: flex; flex-direction: column; gap: 1rem; }
.f-link { color: var(--text-muted); text-decoration: none; font-size: 13px; transition: color 0.2s; }
.f-link:hover { color: white; }
.f-locs { font-family: var(--font-serif); font-style: italic; font-size: 18px; color: white; margin-bottom: 1.5rem; }
.f-social { display: flex; gap: 1.5rem; }
.f-bot { color: var(--text-muted); font-size: 11px; text-align: center; display: flex; flex-direction: column; gap: 0.5rem; }
`;

// --- ANIMATED COUNTER HOOK ---
function useCounter(end, duration = 1500) {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !hasStarted) {
        setHasStarted(true);
        let startTime = null;
        const step = (timestamp) => {
          if (!startTime) startTime = timestamp;
          const progress = Math.min((timestamp - startTime) / duration, 1);
          // Ease out expo
          const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
          setCount(Math.floor(easeProgress * end));
          if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }
    }, { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end, duration, hasStarted]);

  return [count, ref];
}

// --- MAIN APP ---
export default function AurumApp() {
  const [scrolled, setScrolled] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [form, setForm] = useState({ name: "", email: "", phone: "", interest: "", budget: "", message: "" });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // Counters
  const [c1, r1] = useCounter(63);
  const [c2, r2] = useCounter(2);
  const [c3, r3] = useCounter(14);

  // Scroll Listeners
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    // Intersection Observer for .reveal classes
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, []);

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.name.trim()) errs.name = "Name is required.";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) errs.email = "Valid email is required.";
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    try {
      if (window.storage) await window.storage.set("aurum:lead:" + Date.now(), JSON.stringify(form));
      else localStorage.setItem("aurum:lead:" + Date.now(), JSON.stringify(form));
    } catch {}

    setSubmitted(true);
  };

  return (
    <div>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      {/* NAVIGATION */}
      <nav className={`nav ${scrolled ? 'scrolled' : ''}`}>
        <a href="#" className="logo">AURUM<span className="logo-dot"></span></a>
        <div className="nav-links">
          <a href="#properties" className="nav-link">Properties</a>
          <a href="#editorial" className="nav-link">Journal</a>
          <a href="#locations" className="nav-link">Locations</a>
        </div>
        <a href="#contact" className="nav-contact">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
          +27 21 000 0000
        </a>
      </nav>

      <main>
        {/* HERO */}
        <section className="hero">
          <div className="hero-left">
            <div className="label reveal">AURUM RESIDENCES</div>
            <h1 className="hero-title serif italic reveal d-1">
              Homes that <span className="solid">outlast</span><br/>
              the people who<br/>
              build them.
            </h1>
            <p className="hero-desc reveal d-2">
              We curate architectural masterpieces across the globe for a clientele that requires absolute discretion and unparalleled design.
            </p>
            <div className="reveal d-2">
              <a href="#properties" className="text-cta">Explore Properties →</a>
            </div>

            <div className="hero-stats reveal d-3">
              <div className="stat-col">
                <div className="stat-num serif" ref={r1}>{c1}</div>
                <div className="stat-label">PROPERTIES SOLD</div>
              </div>
              <div className="stat-col">
                <div className="stat-num serif" ref={r2}>R{c2}.4B+</div>
                <div className="stat-label">TOTAL VALUE</div>
              </div>
              <div className="stat-col">
                <div className="stat-num serif" ref={r3}>{c3}</div>
                <div className="stat-label">YEARS EXPERIENCE</div>
              </div>
            </div>
          </div>

          <div className="hero-right reveal">
            <img src="https://images.unsplash.com/photo-1613490900233-08ddc64b5e28?q=80&w=800&auto=format&fit=crop" alt="Architecture" className="img-stack img-1" style={{ transform: `translateY(${scrollY * 0.15}px)` }} />
            <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop" alt="Interior" className="img-stack img-2" style={{ transform: `translateY(${scrollY * 0.08}px)` }} />
            <img src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=800&auto=format&fit=crop" alt="Detail" className="img-stack img-3" style={{ transform: `translateY(${scrollY * 0.02}px)` }} />
          </div>
        </section>

        {/* FEATURED PROPERTIES */}
        <section id="properties" className="featured">
          <div className="section-header reveal">
            <div className="label">SELECTED PORTFOLIO</div>
            <h2 className="section-title serif italic">
              Architecture worth <span className="solid">investing in.</span>
            </h2>
          </div>

          <div className="prop-grid">
            {PROPERTIES.map((p, i) => (
              <div key={p.id} className={`prop-card reveal d-${i+1}`}>
                <div className="prop-img-wrap">
                  <div className="prop-badge">{p.status}</div>
                  <img src={p.img} alt={p.name} className="prop-img" loading="lazy" />
                </div>
                <h3 className="prop-name serif">{p.name}</h3>
                <div className="prop-meta">{p.location}</div>
                <div className="prop-price">{p.price}</div>
              </div>
            ))}
          </div>
        </section>

        {/* EDITORIAL FEATURE */}
        <section id="editorial" className="editorial">
          <img src="https://images.unsplash.com/photo-1513584684374-8bab748fbf90?q=80&w=1200&auto=format&fit=crop" alt="Luxury Estate" className="ed-img reveal" />
          <div className="ed-content">
            <div className="label reveal">FEATURED LISTING</div>
            <h2 className="ed-title serif italic reveal d-1">
              Perched above the Atlantic.<br/>
              <span className="solid">Below only the sky.</span>
            </h2>
            <div className="specs-grid reveal d-2">
              <div className="spec-item"><span className="spec-label">Bedrooms:</span> 5</div>
              <div className="spec-item"><span className="spec-label">Bathrooms:</span> 6</div>
              <div className="spec-item"><span className="spec-label">Size:</span> 840m²</div>
              <div className="spec-item"><span className="spec-label">Stand:</span> 1,240m²</div>
              <div className="spec-item"><span className="spec-label">Garage:</span> 4 cars</div>
              <div className="spec-item"><span className="spec-label">Pool:</span> Heated Infinity</div>
            </div>
            <button className="btn-outline reveal d-3" onClick={() => document.getElementById('contact').scrollIntoView({behavior: 'smooth'})}>Request Private Viewing</button>
          </div>
        </section>

        {/* LOCATIONS */}
        <section id="locations" className="locations">
          <h2 className="serif italic reveal" style={{ fontSize: '3rem', textAlign: 'center' }}>Where we operate</h2>
          <div className="loc-grid">
            {LOCATIONS.map((loc, i) => (
              <div key={loc.id} className={`loc-card reveal d-${i+1}`}>
                <div className="loc-bg" style={{ background: loc.gradient }}></div>
                <div className="loc-overlay"></div>
                <div className="loc-explore">Explore →</div>
                <div className="loc-content">
                  <h3 className="loc-city serif">{loc.city}</h3>
                  <div className="loc-country">{loc.country}</div>
                  <div className="loc-count">{loc.count} properties</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* TESTIMONIAL */}
        <section className="testimonial reveal">
          <div className="quote-mark">“</div>
          <div className="quote-text serif italic">
            Aurum didn't just sell us a house. They found us a life we didn't know we wanted.
          </div>
          <div className="quote-attr">— Private Client, Clifton 2024</div>
          <div className="quote-line"></div>
          <div className="stars">
            {[...Array(5)].map((_, i) => <span key={i} className="star">★</span>)}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="contact">
          <div className="contact-info reveal">
            <h2 className="serif italic" style={{ fontSize: '3rem', marginBottom: '1rem' }}>Begin your search.</h2>
            <p>Our advisors operate with absolute discretion. Reach out to discuss your portfolio requirements.</p>
            
            <div className="contact-details">
              <div className="cd-row"><span>📍</span> 12 Portside Tower, Cape Town</div>
              <div className="cd-row"><span>📞</span> +27 21 000 0100</div>
              <div className="cd-row"><span>✉</span> hello@aurumresidences.co.za</div>
              <div className="cd-row"><span>🕐</span> Mon–Fri, 08:00–17:00</div>
            </div>
          </div>

          <div className="contact-form reveal d-1">
            {submitted ? (
              <div className="success-card">
                <div className="serif italic" style={{ fontSize: '2rem', color: 'var(--accent)', marginBottom: '1rem' }}>Thank you.</div>
                <p>Your enquiry has been received securely. An advisor will be in touch within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                  <div className="form-group">
                    <input type="text" className="form-input" placeholder="Full Name *" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
                    {errors.name && <div className="error-msg">{errors.name}</div>}
                  </div>
                  <div className="form-group">
                    <input type="email" className="form-input" placeholder="Email Address *" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
                    {errors.email && <div className="error-msg">{errors.email}</div>}
                  </div>
                </div>
                
                <div className="form-group">
                  <input type="tel" className="form-input" placeholder="Phone Number" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                  <div className="form-group">
                    <select className="form-input" value={form.interest} onChange={e => setForm({...form, interest: e.target.value})} style={{ color: form.interest ? 'var(--text)' : '#ccc' }}>
                      <option value="" disabled>Interested in...</option>
                      <option value="buy">Buying</option>
                      <option value="sell">Selling</option>
                      <option value="invest">Investment</option>
                      <option value="val">Valuation</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <select className="form-input" value={form.budget} onChange={e => setForm({...form, budget: e.target.value})} style={{ color: form.budget ? 'var(--text)' : '#ccc' }}>
                      <option value="" disabled>Budget Range...</option>
                      <option value="5-15">R5M – R15M</option>
                      <option value="15-30">R15M – R30M</option>
                      <option value="30-60">R30M – R60M</option>
                      <option value="60+">R60M+</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <textarea className="form-input" placeholder="Message / Specific Requirements" value={form.message} onChange={e => setForm({...form, message: e.target.value})}></textarea>
                </div>

                <button type="submit" className="btn-submit">Submit Enquiry</button>
              </form>
            )}
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer reveal">
        <div className="footer-top">
          <div>
            <a href="#" className="f-logo">AURUM<span className="logo-dot"></span></a>
            <div className="f-tagline">Where architecture becomes legacy.</div>
          </div>
          <div className="f-links">
            <a href="#" className="f-link">Properties</a>
            <a href="#" className="f-link">About Us</a>
            <a href="#" className="f-link">Locations</a>
            <a href="#" className="f-link">Journal</a>
            <a href="#" className="f-link">Contact</a>
          </div>
          <div>
            <div className="f-locs">Cape Town · Dubai · Lisbon</div>
            <div className="f-social">
              <a href="#" className="f-link">Instagram</a>
              <a href="#" className="f-link">LinkedIn</a>
              <a href="#" className="f-link">WhatsApp</a>
            </div>
          </div>
        </div>
        <div className="f-bot">
          <div>© 2026 Aurum Residences (Pty) Ltd.</div>
          <div>PPRA Registered. FFC: 0000000</div>
        </div>
      </footer>
    </div>
  );
}