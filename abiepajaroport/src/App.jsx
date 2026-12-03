// App.jsx
import { useState, useEffect, useCallback } from "react";
import profileImg from "./assets/profile.jpg";
import "./App.css";

const ARTIST = {
  name: "Roescen Abie S. Pajaro",
  tagline: "Digital Artist & Illustrator",
  email: "abiepajaro@gmail.com",
  bio: [
    "Hi! I'm a digital artist who loves turning ideas into colorful, expressive illustrations. I mostly draw characters, landscapes and concept art on a pen display.",
    "My work is inspired by everyday life, nature and storytelling. I'm open to commissions, collaborations and creative projects.",
  ],
  tools: ["XP-Pen", "Krita", "Ibis Paint X"],
};

const LINKS = {
  xppen: "https://community.xp-pen.com/user/335561",
  facebook: "https://www.facebook.com/pajaroabie/",
  linkedin: "https://www.linkedin.com/in/yourname",
};

const ARTWORKS = [
  { id: 1, title: "Sunset Dreams", medium: "Digital painting", year: 2026, image: "", colors: ["#d4d4d4", "#a3a3a3"] },
  { id: 2, title: "Forest Spirit", medium: "Digital illustration", year: 2026, image: "", colors: ["#c7c7c7", "#999999"] },
  { id: 3, title: "Ocean Whisper", medium: "Concept art", year: 2025, image: "", colors: ["#bdbdbd", "#8a8a8a"] },
  { id: 4, title: "Golden Hour", medium: "Digital painting", year: 2025, image: "", colors: ["#d6d6d6", "#adadad"] },
  { id: 5, title: "Lavender Night", medium: "Character design", year: 2025, image: "", colors: ["#c2c2c2", "#949494"] },
  { id: 6, title: "Coral Garden", medium: "Digital illustration", year: 2024, image: "", colors: ["#cfcfcf", "#a8a8a8"] },
];

function ArtImage({ art, className = "" }) {
  if (art.image) {
    return <img className={`art-img ${className}`} src={art.image} alt={art.title} loading="lazy" />;
  }
  return (
    <div
      className={`art-img art-placeholder ${className}`}
      style={{ background: `linear-gradient(135deg, ${art.colors[0]}, ${art.colors[1]})` }}
      role="img"
      aria-label={art.title}
    >
      <span>{art.title}</span>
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
              <strong>{art.title}</strong>
              <span>{art.medium} · {art.year}</span>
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
      <Carousel items={ARTWORKS.slice(0, 5)} />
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
        <img className="avatar" src={profileImg} alt={ARTIST.name} />
        <div>
          {ARTIST.bio.map((p, i) => <p key={i}>{p}</p>)}
          <h3>Tools I use</h3>
          <ul className="chips">
            {ARTIST.tools.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </div>
      </div>
      <ContactSection />
    </section>
  );
}

function Artworks() {
  const [active, setActive] = useState(null);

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
          <button className="card" key={art.id} onClick={() => setActive(art)}>
            <ArtImage art={art} />
            <div className="card-info">
              <strong>{art.title}</strong>
              <span>{art.medium} · {art.year}</span>
            </div>
          </button>
        ))}
      </div>
      {active && (
        <div className="lightbox" onClick={() => setActive(null)}>
          <div className="lightbox-body" onClick={(e) => e.stopPropagation()}>
            <button className="lightbox-close" onClick={() => setActive(null)} aria-label="Close">×</button>
            <ArtImage art={active} className="lightbox-img" />
            <h3>{active.title}</h3>
            <p>{active.medium} · {active.year}</p>
          </div>
        </div>
      )}
    </section>
  );
}

function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} (${form.email})`);
    window.location.href = `mailto:${ARTIST.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div id="contact" className="contact-section">
      <h2 className="section-title">Contact</h2>
      <p className="center muted contact-intro">
        Interested in a commission or collaboration? Email me at{" "}
        <a className="email-link" href={`mailto:${ARTIST.email}`}>{ARTIST.email}</a>{" "}
        or send a message below.
      </p>
      <form className="form" onSubmit={submit}>
        <label>Name<input name="name" value={form.name} onChange={update} required /></label>
        <label>Email<input type="email" name="email" value={form.email} onChange={update} required /></label>
        <label>Message<textarea name="message" rows="5" value={form.message} onChange={update} required /></label>
        <button className="btn primary" type="submit">Send Message</button>
      </form>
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
      <div className="socials">
        <a href={LINKS.xppen} target="_blank" rel="noopener noreferrer">XP-Pen</a>
        <a href={LINKS.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
        <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
      </div>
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