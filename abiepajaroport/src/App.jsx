// App.jsx
import { useState, useEffect, useCallback } from "react";
import "./App.css";

const ASSETS = import.meta.glob("./assets/**/*", { eager: true, import: "default" });

function assetUrl(path) {
  if (!path) return "";
  if (/^(https?:|data:|blob:)/.test(path)) return path;
  const clean = path.replace(/^\.?\/+/, "");
  return ASSETS[`./${clean}`] || ASSETS[`./assets/${clean}`] || path;
}

const ARTIST = {
  name: "Roescen Abie S. Pajaro",
  tagline: "Digital Artist & Illustrator",
  email: "abiepajaro@gmail.com",
  avatar: "./assets/profile.jpg",
  bio: [
    "Hi! I'm a digital artist who loves turning ideas into colorful, expressive illustrations. I mostly draw characters, landscapes and concept art on a pen display.",
    "My work is inspired by everyday life, nature and storytelling. I'm open to commissions, collaborations and creative projects.",
  ],
  skills: ["Painting & Illustration", "Canva", "ibisPaint", "Krita", "XP-Pen"],
};

const LINKS = {
  xppen: "https://community.xp-pen.com/user/335561",
  facebook: "https://www.facebook.com/pajaroabie/",
  linkedin: "https://www.linkedin.com/in/yourname",
};

const ARTWORKS = [
  { id: 1, medium: "Digital Illustration", month: "August", year: 2026, image: "./assets/boy2.png", colors: ["#d4d4d4", "#a3a3a3"] },
  { id: 2, medium: "Digital Illustration", month: "September", year: 2026, image: "./assets/boy4.png", colors: ["#c7c7c7", "#999999"] },
  { id: 3, medium: "Digital Illustration", month: "September", year: 2026, image: "./assets/boy1.png", colors: ["#c7c7c7", "#999999"] },
  { id: 4, medium: "Character Design", month: "August", year: 2026, image: "./assets/Zero.png", colors: ["#bdbdbd", "#8a8a8a"] },
  { id: 5, medium: "Character Design", month: "August", year: 2026, image: "./assets/Null.png", colors: ["#d6d6d6", "#adadad"] },
  { id: 6, medium: "Character Design", month: "August", year: 2026, image: "./assets/Fenix.png", colors: ["#c2c2c2", "#949494"] },
  { id: 7, medium: "Digital Painting", month: "November", year: 2026, image: "./assets/The Forgotten (2).png", colors: ["#c2c2c2", "#949494"] },
  { id: 8, medium: "Digital Painting", month: "November", year: 2026, image: "./assets/Untitled377.png", colors: ["#c2c2c2", "#949494"] },
  { id: 9, medium: "Digital Painting", month: "November", year: 2026, image: "./assets/Untitled382 (1).png", colors: ["#c2c2c2", "#949494"] },

  { id: 10, medium: "Digital Art", month: "November", year: 2026, image: "./assets/queen.png", colors: ["#c2c2c2", "#949494"] },
  { id: 11, medium: "Digital Art", month: "November", year: 2026, image: "./assets/Untitled395.png", colors: ["#c2c2c2", "#949494"] },
];

const formatDate = (item) => [item.month, item.year].filter(Boolean).join(" ");

const AWARDS = [
  {
    id: "award-1",
    badge: "Bronze Award",
    title: "XPPen x ΤΟΡ ΤΟΥ Global Art Toy Design Contest",
    organization: "XP-Pen",
    image: "./assets/toptoy.png",
    colors: ["#d4d4d4", "#a3a3a3"],
  },
  {
    id: "award-2",
    badge: "Second Place",
    title: "Project: Projection",
    organization: "Gordon College",
    image: "./assets/Stella_Evergarden.jpg",
    colors: ["#c7c7c7", "#999999"],
  },
];

function ArtImage({ art, className = "" }) {
  const src = assetUrl(art.image);
  const label = art.title || art.medium || "Artwork";
  if (src) {
    return <img className={`art-img ${className}`} src={src} alt={label} loading="lazy" />;
  }
  return (
    <div
      className={`art-img art-placeholder ${className}`}
      style={{ background: `linear-gradient(135deg, ${art.colors[0]}, ${art.colors[1]})` }}
      role="img"
      aria-label={label}
    >
      <span>{label}</span>
    </div>
  );
}

function Carousel({ items, interval = 4500 }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => setIndex((i) => (i + 1) % items.length), [items.length]);
  const prev = () => setIndex((i) => (i - 1 + items.length) % items.length);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(next, interval);
    return () => clearInterval(t);
  }, [paused, next, interval]);

  return (
    <div
      className="carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="carousel-track" style={{ transform: `translateX(-${index * 100}%)` }}>
        {items.map((art) => (
          <figure className="carousel-slide" key={art.id}>
            <ArtImage art={art} />
            <figcaption>
              {art.title && <strong>{art.title}</strong>}
              <span>{art.medium} · {formatDate(art)}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <button className="carousel-btn left" onClick={prev} aria-label="Previous artwork">‹</button>
      <button className="carousel-btn right" onClick={next} aria-label="Next artwork">›</button>
      <div className="carousel-dots">
        {items.map((art, i) => (
          <button
            key={art.id}
            className={i === index ? "dot active" : "dot"}
            onClick={() => setIndex(i)}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

function Home({ goTo }) {
  return (
    <section className="page">
      <div className="hero">
        <p className="eyebrow">Portfolio</p>
        <h1>{ARTIST.name}</h1>
        <p className="tagline">{ARTIST.tagline}</p>
        <div className="hero-actions">
          <button className="btn primary" onClick={() => goTo("artworks")}>View Artworks</button>
          <button className="btn" onClick={() => goTo("contact")}>Get in Touch</button>
        </div>
      </div>
      <h2 className="section-title">Featured Work</h2>
      <Carousel items={ARTWORKS.slice(0, 6)} />
    </section>
  );
}

function About({ focusContact }) {
  useEffect(() => {
    if (!focusContact) return;
    const el = document.getElementById("contact");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [focusContact]);

  return (
    <section className="page narrow">
      <h2 className="section-title">About Me</h2>
      <div className="about-card">
        <img className="avatar" src={assetUrl(ARTIST.avatar)} alt={ARTIST.name} />
        <div>
          {ARTIST.bio.map((p, i) => <p key={i}>{p}</p>)}
          <h3>Skills &amp; Experience</h3>
          <ul className="chips">
            {ARTIST.skills.map((s) => <li key={s}>{s}</li>)}
          </ul>
        </div>
      </div>
      <ContactSection />
    </section>
  );
}

function Artworks() {
  const [active, setActive] = useState(null);
  const [fitScreen, setFitScreen] = useState(false);

  const openLightbox = (item, subtitle) => {
    setFitScreen(false);
    setActive({ ...item, subtitle });
  };

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setActive(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section className="page">
      <h2 className="section-title">Artworks</h2>
      <div className="grid">
        {ARTWORKS.map((art) => (
          <button
            type="button"
            className="card"
            key={art.id}
            onClick={() => openLightbox(art, `${art.medium} · ${formatDate(art)}`)}
          >
            <ArtImage art={art} />
            <div className="card-info">
              {art.title && <strong>{art.title}</strong>}
              <span>{art.medium} · {formatDate(art)}</span>
            </div>
          </button>
        ))}
      </div>
      <div className="awards-section">
        <h2 className="section-title">Awards</h2>
        <div className="awards-grid">
          {AWARDS.map((item) => (
            <button
              type="button"
              className="card award-card"
              key={item.id}
              onClick={() => openLightbox(item, `${item.badge} · ${item.organization}`)}
            >
              <ArtImage art={item} className="award-img" />
              <div className="award-info">
                <span className="award-badge">{item.badge}</span>
                <h3>{item.title}</h3>
                <p className="award-org">{item.organization}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
      {active && (
        <div className="lightbox" onClick={() => setActive(null)}>
          <div className="lightbox-controls" onClick={(e) => e.stopPropagation()}>
            {assetUrl(active.image) && (
              <button
                type="button"
                className="btn lightbox-toggle"
                onClick={() => setFitScreen((f) => !f)}
              >
                {fitScreen ? "Original size" : "Fit to screen"}
              </button>
            )}
            <button
              type="button"
              className="lightbox-close"
              onClick={() => setActive(null)}
              aria-label="Close"
            >
              ×
            </button>
          </div>
          <div className="lightbox-body" onClick={(e) => e.stopPropagation()}>
            <ArtImage
              art={active}
              className={fitScreen ? "lightbox-img fit" : "lightbox-img"}
            />
            {active.title && <h3>{active.title}</h3>}
            <p>{active.subtitle}</p>
          </div>
        </div>
      )}
    </section>
  );
}

function SocialLinks() {
  return (
    <div className="socials">
      <a href={LINKS.xppen} target="_blank" rel="noopener noreferrer">XP-Pen</a>
      <a href={LINKS.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
      <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
    </div>
  );
}

function ContactSection() {
  return (
    <div id="contact" className="contact-section">
      <h2 className="section-title">Contact</h2>
      <div className="contact-card">
        <p className="muted">Reach me directly via email:</p>
        <a className="btn primary email-btn" href={`mailto:${ARTIST.email}`}>
          {ARTIST.email}
        </a>
        <SocialLinks />
      </div>
    </div>
  );
}

const NAV = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "artworks", label: "Artworks" },
  { id: "contact", label: "Contact" },
];

function Header({ page, goTo }) {
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <button type="button" className="logo" onClick={() => goTo("home")}>
          {ARTIST.name}
        </button>
        <nav className="topnav" aria-label="Main navigation">
          {NAV.map((n) => (
            <button
              key={n.id}
              type="button"
              className={page === n.id ? "nav-item active" : "nav-item"}
              onClick={() => goTo(n.id)}
              aria-current={page === n.id ? "page" : undefined}
            >
              {n.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <SocialLinks />
      <p className="copy">© {new Date().getFullYear()} All rights reserved.</p>
    </footer>
  );
}

export default function App() {
  const [page, setPage] = useState("home");
  const goTo = (id) => {
    setPage(id);
    if (id !== "contact") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="app">
      <Header page={page} goTo={goTo} />
      <main>
        {page === "home" && <Home goTo={goTo} />}
        {(page === "about" || page === "contact") && <About focusContact={page === "contact"} />}
        {page === "artworks" && <Artworks />}
      </main>
      <Footer />
    </div>
  );
}