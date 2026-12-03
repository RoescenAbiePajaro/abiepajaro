// App.jsx
import { useState, useEffect, useRef } from "react";
import { ARTWORKS } from "./data/artworks";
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
  ],
  skills: ["Painting & Illustration", "Canva", "Figma", "ibisPaint", "Krita", "XP-Pen"],
  education: {
    degree: "Bachelor of Science in Computer Science",
    school: "College Graduate at Gordon College",
  },
};

const LINKS = {
  xppen: "https://community.xp-pen.com/user/335561",
  facebook: "https://www.facebook.com/pajaroabie/",
  linkedin: "https://www.linkedin.com/in/roescen-abie-s-pajaro-813848344/",
};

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

const CATEGORIES = [
  ...Array.from(
    ARTWORKS.reduce((map, art) => {
      if (!map.has(art.medium)) {
        map.set(art.medium, art);
      }
      return map;
    }, new Map()),
    ([label, cover]) => ({ label, cover })
  ),
  ...(AWARDS.length ? [{ label: "Awards", cover: AWARDS[0] }] : []),
];

function SmoothImage({
  src,
  alt,
  frameClassName = "",
  imgClassName = "",
  loading = "lazy",
  fallback = null,
  overlay = null,
}) {
  const [status, setStatus] = useState("loading");
  const imgRef = useRef(null);

  useEffect(() => {
    const img = imgRef.current;
    if (!img || !src) return;
    if (img.complete && img.naturalWidth > 0) {
      let cancelled = false;
      const markLoaded = () => {
        if (!cancelled) setStatus("loaded");
      };
      if (typeof img.decode === "function") {
        img.decode().then(markLoaded, markLoaded);
      } else {
        requestAnimationFrame(markLoaded);
      }
      return () => {
        cancelled = true;
      };
    }
  }, [src]);

  if (!src || status === "error") {
    return fallback;
  }

  const handleLoad = (e) => {
    const img = e.currentTarget;
    if (typeof img.decode === "function") {
      img.decode().then(
        () => setStatus("loaded"),
        () => setStatus("loaded")
      );
    } else {
      setStatus("loaded");
    }
  };

  const isLoaded = status === "loaded";

  return (
    <div className={`art-frame ${frameClassName} ${isLoaded ? "is-loaded" : "is-loading"}`}>
      <div className={`art-skeleton ${isLoaded ? "is-hidden" : ""}`} aria-hidden="true" />
      <img
        ref={imgRef}
        className={`art-img ${imgClassName} ${isLoaded ? "is-loaded" : ""}`}
        src={src}
        alt={alt}
        loading={loading}
        decoding="async"
        onLoad={handleLoad}
        onError={() => setStatus("error")}
      />
      {overlay}
    </div>
  );
}

function ArtImage({ art, className = "", loading = "lazy", showViewBadge = false }) {
  const src = assetUrl(art.image);
  const label = art.title || art.medium || "Artwork";
  const fallback = (
    <div
      className={`art-img art-placeholder ${className}`}
      style={{ background: `linear-gradient(135deg, ${art.colors[0]}, ${art.colors[1]})` }}
      role="img"
      aria-label={label}
    >
      <span>{label}</span>
    </div>
  );

  const overlay = showViewBadge ? (
    <span className="art-view-badge" aria-hidden="true">
      View <span className="art-view-arrow">↗</span>
    </span>
  ) : null;

  return (
    <SmoothImage
      key={src || label}
      src={src}
      alt={label}
      frameClassName={className}
      loading={loading}
      fallback={fallback}
      overlay={overlay}
    />
  );
}

function GalleryGrid({ items, onSelect }) {
  return (
    <div className="grid">
      {items.map((art) => (
        <button
          type="button"
          className="card"
          key={art.id}
          onClick={() => onSelect(art)}
        >
          <ArtImage art={art} showViewBadge />
          <div className="card-info">
            {art.title && <strong>{art.title}</strong>}
            <span>{art.medium} · {formatDate(art)}</span>
          </div>
        </button>
      ))}
    </div>
  );
}

function Lightbox({ active, onClose }) {
  useEffect(() => {
    if (!active) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [active, onClose]);

  if (!active) return null;

  return (
    <div className="lightbox" onClick={onClose} role="dialog" aria-modal="true">
      <button
        type="button"
        className="lightbox-close"
        onClick={onClose}
        aria-label="Close"
      >
        ×
      </button>
      <div className="lightbox-body" onClick={(e) => e.stopPropagation()}>
        <ArtImage art={active} className="lightbox-frame" loading="eager" />
        {active.title && <h3>{active.title}</h3>}
        <p>{active.subtitle}</p>
      </div>
    </div>
  );
}

function Home({ goTo }) {
  const [active, setActive] = useState(null);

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
      <GalleryGrid
        items={ARTWORKS.slice(0, 6)}
        onSelect={(art) => setActive({ ...art, subtitle: `${art.medium} · ${formatDate(art)}` })}
      />
      <Lightbox active={active} onClose={() => setActive(null)} />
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
        <SmoothImage
          src={assetUrl(ARTIST.avatar)}
          alt={ARTIST.name}
          frameClassName="avatar-frame"
          imgClassName="avatar"
          loading="eager"
        />
        <div>
          {ARTIST.bio.map((p, i) => <p key={i}>{p}</p>)}
          <h3>Skills &amp; Experience</h3>
          <ul className="chips">
            {ARTIST.skills.map((s) => <li key={s}>{s}</li>)}
          </ul>
          <h3>Education</h3>
          <p className="edu-degree">{ARTIST.education.degree}</p>
          <p className="edu-school">{ARTIST.education.school}</p>
        </div>
      </div>
      <ContactSection />
    </section>
  );
}

function Artworks() {
  const [active, setActive] = useState(null);
  const [selectedTag, setSelectedTag] = useState(null);

  const showAwardsOnly = selectedTag === "Awards";
  const visibleArtworks = selectedTag && !showAwardsOnly
    ? ARTWORKS.filter((art) => art.medium === selectedTag)
    : ARTWORKS;

  const renderAwardsGrid = () => (
    <div className="awards-grid">
      {AWARDS.map((item) => (
        <button
          type="button"
          className="card award-card"
          key={item.id}
          onClick={() => setActive({ ...item, subtitle: `${item.badge} · ${item.organization}` })}
        >
          <ArtImage art={item} className="award-img" showViewBadge />
          <div className="award-info">
            <span className="award-badge">{item.badge}</span>
            <h3>{item.title}</h3>
            <p className="award-org">{item.organization}</p>
          </div>
        </button>
      ))}
    </div>
  );

  return (
    <section className="page">
      <div className="tag-grid" aria-label="Artwork categories">
        {CATEGORIES.map(({ label, cover }) => (
          <button
            type="button"
            key={label}
            className={selectedTag === label ? "tag-card active" : "tag-card"}
            onClick={() => setSelectedTag((t) => (t === label ? null : label))}
            aria-pressed={selectedTag === label}
          >
            <ArtImage art={cover} className="tag-cover" />
            <span className="tag-label">{label}</span>
          </button>
        ))}
      </div>
      <div className="featured-header">
        {selectedTag && (
          <button
            type="button"
            className="btn tag-reset"
            onClick={() => setSelectedTag(null)}
            aria-label="Back to Artworks"
            title="Back to Artworks"
          >
            ←
          </button>
        )}
        <h2 className="section-title">{selectedTag || "Artworks"}</h2>
      </div>
      {showAwardsOnly ? (
        renderAwardsGrid()
      ) : (
        <GalleryGrid
          items={visibleArtworks}
          onSelect={(art) => setActive({ ...art, subtitle: `${art.medium} · ${formatDate(art)}` })}
        />
      )}
      {!selectedTag && (
        <div className="awards-section">
          <h2 className="section-title">Awards</h2>
          {renderAwardsGrid()}
        </div>
      )}
      <Lightbox active={active} onClose={() => setActive(null)} />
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
        <a
          className="btn primary email-btn"
          href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(ARTIST.email)}`}
          target="_blank"
          rel="noopener noreferrer"
        >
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
      <p className="copy">© {new Date().getFullYear()} AbiePajaro All rights reserved.</p>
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