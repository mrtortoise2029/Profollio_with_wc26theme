import { lazy, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { animated, useSpring } from "@react-spring/web";
import gsap from "gsap";
import Lenis from "lenis";
import AdminPortal from "./components/AdminPortal";
import CareerNav from "./components/CareerNav";
import IntroGate from "./components/IntroGate";
import { defaultPortfolioContent } from "./data/content";
import { usePerformanceMode } from "./hooks/usePerformanceMode";

const StadiumScene = lazy(() => import("./components/StadiumScene"));

const STORAGE_KEY = "stadium-portfolio-content-v1";
const ADMIN_SESSION_KEY = "stadium-admin-session-v1";
const ADMIN_EMAIL = "adminf@gamil.com";
const ADMIN_PASSWORD = "test@#12";

function mergeContent(defaults, saved) {
  if (Array.isArray(defaults)) {
    return Array.isArray(saved) ? saved : defaults;
  }

  if (defaults && typeof defaults === "object") {
    const result = { ...defaults };
    Object.keys(defaults).forEach((key) => {
      result[key] = mergeContent(defaults[key], saved?.[key]);
    });
    return result;
  }

  return saved ?? defaults;
}

function calculateOverall(stats = []) {
  if (!stats.length) {
    return 0;
  }

  const total = stats.reduce((sum, stat) => sum + (Number(stat.value) || 0), 0);
  return Math.max(0, Math.min(99, Math.round(total / stats.length)));
}

function AdminLoginModal({
  email,
  error,
  onChange,
  onClose,
  onSubmit,
  open,
  password,
}) {
  if (!open) {
    return null;
  }

  return (
    <div className="admin-login">
      <div className="admin-login__backdrop" onClick={onClose} />
      <div className="admin-login__panel">
        <p className="eyebrow">Restricted Tunnel</p>
        <h2>Admin access required</h2>
        <p className="admin-login__copy">
          This control room is locked for visitors. Sign in to manage stadium
          content, projects, achievements, and the CV section.
        </p>
        <form className="admin-login__form" onSubmit={onSubmit}>
          <label className="admin-field">
            <span>Email</span>
            <input
              autoComplete="username"
              className="admin-input"
              name="email"
              onChange={onChange}
              type="email"
              value={email}
            />
          </label>
          <label className="admin-field">
            <span>Password</span>
            <input
              autoComplete="current-password"
              className="admin-input"
              name="password"
              onChange={onChange}
              type="password"
              value={password}
            />
          </label>
          {error ? <p className="admin-login__error">{error}</p> : null}
          <div className="admin-login__actions">
            <button
              type="button"
              className="secondary-button"
              onClick={onClose}
            >
              Cancel
            </button>
            <button type="submit" className="primary-button">
              Login
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function useSectionTracking(enabled) {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    if (!enabled) {
      return undefined;
    }

    const sections = Array.from(document.querySelectorAll("[data-section]"));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target?.id) {
          setActiveSection(visible.target.id);
        }
      },
      { threshold: [0.3, 0.55, 0.75] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [enabled]);

  return activeSection;
}

function Section({ id, children, className = "" }) {
  return (
    <section id={id} data-section className={`section ${className}`.trim()}>
      {children}
    </section>
  );
}

function VenueFrame({ label, title, children, accent = "var(--cyan)" }) {
  return (
    <div className="venue-frame" style={{ "--frame-accent": accent }}>
      <div className="venue-frame__header">
        <span>{label}</span>
        <div className="venue-frame__line" />
      </div>
      <div className="venue-frame__body">
        <h2>{title}</h2>
        {children}
      </div>
    </div>
  );
}

function StatCard({ label, value, active }) {
  const nodeRef = useRef(null);

  useEffect(() => {
    if (!active || !nodeRef.current) {
      return undefined;
    }

    const counter = { value: 0 };
    const tween = gsap.to(counter, {
      value,
      duration: 1.6,
      ease: "power3.out",
      onUpdate: () => {
        nodeRef.current.textContent = `${Math.round(counter.value)}`;
      },
    });

    return () => tween.kill();
  }, [active, value]);

  return (
    <div className="stat-card">
      <span>{label}</span>
      <strong ref={nodeRef}>0</strong>
      <em>OVR</em>
    </div>
  );
}

function MuseumCard({ item }) {
  const [hovered, setHovered] = useState(false);
  const spring = useSpring({
    transform: hovered
      ? "perspective(1200px) rotateX(8deg) rotateY(-10deg) scale(1.02)"
      : "perspective(1200px) rotateX(0deg) rotateY(0deg) scale(1)",
    boxShadow: hovered
      ? `0 30px 70px color-mix(in srgb, ${item.accent} 45%, transparent)`
      : "0 18px 45px rgba(0, 0, 0, 0.35)",
    config: { mass: 1.2, tension: 220, friction: 18 },
  });

  return (
    <animated.article
      style={spring}
      className="museum-card"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="museum-card__beam" style={{ background: item.accent }} />
      <div className="museum-card__artifact">
        <div className="museum-sculpture" style={{ "--accent": item.accent }} />
      </div>
      <p className="eyebrow">{item.type}</p>
      <h3>{item.title}</h3>
      <strong>{item.role || "Unlocked In The Stadium Museum"}</strong>
      <p>{item.summary}</p>
      <span className="museum-card__hud">Museum spotlight active</span>
    </animated.article>
  );
}

function SkillBar({ skill, active }) {
  return (
    <div className="skill-bar">
      <div className="skill-bar__label">
        <span>{skill.name}</span>
        <strong>{skill.score}</strong>
      </div>
      <div className="skill-bar__track">
        <motion.div
          className="skill-bar__fill"
          initial={{ width: 0 }}
          animate={{ width: active ? `${skill.score}%` : 0 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          style={{ background: skill.tone }}
        />
      </div>
    </div>
  );
}

function CursorGlow({ enabled }) {
  useEffect(() => {
    if (!enabled) {
      return undefined;
    }

    const root = document.documentElement;
    const update = (event) => {
      root.style.setProperty("--cursor-x", `${event.clientX}px`);
      root.style.setProperty("--cursor-y", `${event.clientY}px`);
    };

    window.addEventListener("pointermove", update);
    return () => window.removeEventListener("pointermove", update);
  }, [enabled]);

  return <div className="cursor-glow" aria-hidden="true" />;
}

function MatchCenter({ match, onNavigate }) {
  const plays = match.plays ?? [];
  const [currentPlay, setCurrentPlay] = useState(0);
  const [commentary, setCommentary] = useState(match.introCommentary);
  const [revealedFacts, setRevealedFacts] = useState([]);

  useEffect(() => {
    setCurrentPlay(0);
    setCommentary(match.introCommentary);
    setRevealedFacts([]);
  }, [match]);

  const isComplete = plays.length === 0 || currentPlay >= plays.length;
  const expectedId = isComplete ? null : plays[currentPlay]?.id;
  const progress = (currentPlay / Math.max(plays.length, 1)) * 100;

  const actions = useMemo(
    () =>
      plays.map((play, index) => ({
        id: play.id || `play-${index}`,
        label: play.actionLabel || play.label || `Play ${index + 1}`,
      })),
    [plays],
  );

  const handlePlay = (actionId) => {
    if (isComplete) {
      setCommentary(
        plays.length === 0
          ? "No match actions are configured yet. Add them in the admin portal."
          : match.completionCommentary,
      );
      return;
    }

    if (actionId === expectedId) {
      const play = plays[currentPlay];
      setRevealedFacts((facts) => [...facts, play]);
      setCurrentPlay((value) => value + 1);
      setCommentary(`${play.label} successful. ${play.factTitle} revealed.`);
      return;
    }

    setCommentary(
      "That move breaks the rhythm. Try the right football action to continue the play.",
    );
  };

  return (
    <div className="match-layout">
      <article className="match-board">
        <div className="match-board__topline">
          <span>Home</span>
          <strong>{String(Math.min(currentPlay, plays.length))}</strong>
          <span>Away</span>
          <strong>0</strong>
        </div>
        <div className="match-board__pitch">
          <div className="match-board__lane" />
          <motion.div
            className="match-board__ball"
            animate={{ left: isComplete ? "86%" : `${10 + progress * 0.72}%` }}
            transition={{ type: "spring", stiffness: 120, damping: 18 }}
          />
          <div className="match-board__goal">GOAL</div>
        </div>
        <p className="match-board__commentary">{commentary}</p>
        <div className="match-actions">
          {actions.map((action) => (
            <button
              key={action.id}
              type="button"
              className={expectedId === action.id ? "match-action is-expected" : "match-action"}
              onClick={() => handlePlay(action.id)}
            >
              {action.label}
            </button>
          ))}
        </div>
        {isComplete && (
          <button type="button" className="primary-button" onClick={() => onNavigate("about")}>
            {match.completionCta}
          </button>
        )}
      </article>

      <div className="match-facts">
        {plays.map((play, index) => (
          <article
            key={`${play.id}-${index}`}
            className={index < revealedFacts.length ? "fact-card is-revealed" : "fact-card"}
          >
            <span>{play.label}</span>
            <h3>{index < revealedFacts.length ? play.factTitle : "Locked Insight"}</h3>
            <p>
              {index < revealedFacts.length
                ? play.fact
                : "Complete the right move on the pitch to reveal the next personal insight."}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const [entered, setEntered] = useState(false);
  const [pulseKey, setPulseKey] = useState(0);
  const [content, setContent] = useState(defaultPortfolioContent);
  const [contentReady, setContentReady] = useState(false);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [adminLoginOpen, setAdminLoginOpen] = useState(false);
  const [adminCredentials, setAdminCredentials] = useState({
    email: "",
    password: "",
  });
  const [adminError, setAdminError] = useState("");
  const appRef = useRef(null);
  const { isLite } = usePerformanceMode();
  const activeSection = useSectionTracking(entered);
  const { scrollYProgress } = useScroll();
  const heroShift = useTransform(scrollYProgress, [0, 0.25], [0, -120]);

  useEffect(() => {
    try {
      setIsAdminAuthenticated(
        window.sessionStorage.getItem(ADMIN_SESSION_KEY) === "granted",
      );
    } catch (error) {
      console.error("Failed to read admin session", error);
    }
  }, []);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setContent(mergeContent(defaultPortfolioContent, JSON.parse(saved)));
      }
    } catch (error) {
      console.error("Failed to read admin content", error);
    } finally {
      setContentReady(true);
    }
  }, []);

  useEffect(() => {
    if (!contentReady) {
      return;
    }

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
    } catch (error) {
      console.error("Failed to save admin content", error);
    }
  }, [content, contentReady]);

  useEffect(() => {
    const lenis = new Lenis({
      duration: isLite ? 0.9 : 1.25,
      smoothWheel: true,
    });

    let frameId = 0;
    const raf = (time) => {
      lenis.raf(time);
      frameId = window.requestAnimationFrame(raf);
    };

    frameId = window.requestAnimationFrame(raf);
    return () => {
      window.cancelAnimationFrame(frameId);
      lenis.destroy();
    };
  }, [isLite]);

  const navigateTo = (id) => {
    const section = document.getElementById(id);
    if (section) {
      setPulseKey((current) => current + 1);
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const museumItems = [...content.museum.projects, ...content.museum.achievements];
  const navItems = useMemo(
    () => [
      { id: "home", icon: content.hero.eyebrow, label: "Home" },
      { id: "match", icon: content.match.label, label: "Match" },
      { id: "about", icon: content.about.label, label: "About" },
      { id: "museum", icon: content.museum.label, label: "Museum" },
      { id: "skills", icon: content.skills.label, label: "Skills" },
      { id: "cv", icon: content.cv.label, label: "CV" },
      { id: "contact", icon: content.contact.label, label: "Contact" },
    ],
    [content],
  );
  const playerOverall = useMemo(
    () => calculateOverall(content.identity.stats),
    [content.identity.stats],
  );

  const openAdminPortal = () => {
    if (isAdminAuthenticated) {
      setAdminOpen(true);
      return;
    }

    setAdminError("");
    setAdminLoginOpen(true);
  };

  const closeAdminLogin = () => {
    setAdminLoginOpen(false);
    setAdminError("");
    setAdminCredentials({ email: "", password: "" });
  };

  const handleAdminFieldChange = (event) => {
    const { name, value } = event.target;
    setAdminCredentials((current) => ({ ...current, [name]: value }));
  };

  const handleAdminLogin = (event) => {
    event.preventDefault();

    const normalizedEmail = adminCredentials.email.trim().toLowerCase();
    const password = adminCredentials.password;

    if (normalizedEmail === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      setIsAdminAuthenticated(true);
      setAdminOpen(true);
      setAdminError("");
      setAdminLoginOpen(false);
      setAdminCredentials({ email: "", password: "" });

      try {
        window.sessionStorage.setItem(ADMIN_SESSION_KEY, "granted");
      } catch (error) {
        console.error("Failed to save admin session", error);
      }

      return;
    }

    setAdminError("Incorrect admin email or password.");
  };

  const handleAdminLogout = () => {
    setAdminOpen(false);
    setIsAdminAuthenticated(false);
    closeAdminLogin();

    try {
      window.sessionStorage.removeItem(ADMIN_SESSION_KEY);
    } catch (error) {
      console.error("Failed to clear admin session", error);
    }
  };

  return (
    <div className={isLite ? "app app--lite" : "app"} ref={appRef}>
      <CursorGlow enabled={!isLite} />
      <div className="scene-shell">
        <Suspense fallback={<div className="scene-fallback" />}>
          <StadiumScene activeSection={activeSection} entered={entered} isLite={isLite} />
        </Suspense>
      </div>
      <div className="app-noise" />
      <div className="stadium-overlay" />
      <div className="transition-pulse" key={pulseKey} />
      <IntroGate entered={entered} onEnter={() => setEntered(true)} />
      <CareerNav
        activeSection={activeSection}
        items={navItems}
        onNavigate={navigateTo}
        visible={entered}
      />
      <AdminLoginModal
        email={adminCredentials.email}
        error={adminError}
        onChange={handleAdminFieldChange}
        onClose={closeAdminLogin}
        onSubmit={handleAdminLogin}
        open={adminLoginOpen}
        password={adminCredentials.password}
      />
      <button
        type="button"
        className="admin-launch"
        onClick={openAdminPortal}
      >
        {isAdminAuthenticated ? "Admin Portal" : "Admin Login"}
      </button>
      <AdminPortal
        content={content}
        open={adminOpen}
        onClose={() => setAdminOpen(false)}
        onLogout={handleAdminLogout}
        onSave={(nextContent) => setContent(nextContent)}
        onReset={() => setContent(defaultPortfolioContent)}
      />

      <main className={entered ? "content is-visible" : "content"}>
        <Section id="home" className="section--hero">
          <motion.div className="hero-copy" style={{ y: heroShift }}>
            <p className="eyebrow">{content.hero.eyebrow}</p>
            <div className="hero-marquee">
              {content.hero.marquee.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
            <h2>
              {content.hero.titleLines.map((line, index) => (
                <span key={`${line}-${index}`}>
                  {line}
                  {index < content.hero.titleLines.length - 1 && <br />}
                </span>
              ))}
            </h2>
            <p className="hero-description">{content.hero.description}</p>
            <div className="hero-actions">
              <button type="button" className="primary-button" onClick={() => navigateTo("match")}>
                {content.hero.primaryCta}
              </button>
              <button type="button" className="secondary-button" onClick={() => navigateTo("museum")}>
                {content.hero.secondaryCta}
              </button>
            </div>
            <div className="hero-note-grid">
              {content.hero.stadiumZones.map((note) => (
                <article key={note} className="hero-note">
                  <span>Stadium Zone</span>
                  <strong>{note}</strong>
                </article>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="player-card"
            initial={{ rotateY: -18, opacity: 0, scale: 0.88 }}
            animate={entered ? { rotateY: 0, opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1.15, delay: 0.35 }}
          >
            <div className="player-card__glow" />
            <div className="player-card__scanline" />
            <div className="player-card__identity">
              <span className="player-card__rating">{playerOverall}</span>
              <div>
                <p>{content.identity.tag}</p>
                <h3>{content.identity.name}</h3>
                <strong>{content.identity.role}</strong>
              </div>
            </div>
            <div className="player-card__stats">
              {content.identity.stats.map((stat) => (
                <StatCard key={stat.label} label={stat.label} value={stat.value} active={activeSection === "home"} />
              ))}
            </div>
            <div className="player-card__orbit">
              {content.identity.orbitTags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </motion.div>
        </Section>

        <Section id="match">
          <VenueFrame
            label={content.match.label}
            title={content.match.title}
            accent="var(--lime)"
          >
            <MatchCenter match={content.match} onNavigate={navigateTo} />
          </VenueFrame>
        </Section>

        <Section id="about">
          <VenueFrame
            label={content.about.label}
            title={content.about.title}
          >
            <div className="about-grid">
              {content.about.traits.map((trait) => (
                <article key={trait.title} className="glass-panel glass-panel--spotlight">
                  <h3>{trait.title}</h3>
                  <p>{trait.text}</p>
                </article>
              ))}
            </div>
          </VenueFrame>
        </Section>

        <Section id="museum">
          <VenueFrame
            label={content.museum.label}
            title={content.museum.title}
            accent="var(--gold)"
          >
            <div className="museum-grid">
              {museumItems.map((item) => (
                <MuseumCard key={`${item.type}-${item.title}`} item={item} />
              ))}
            </div>
          </VenueFrame>
        </Section>

        <Section id="skills">
          <VenueFrame
            label={content.skills.label}
            title={content.skills.title}
          >
            <div className="skills-layout">
              <div className="glass-panel glass-panel--spotlight">
                <p>{content.skills.description}</p>
              </div>
              <div className="skills-list">
                {content.skills.items.map((skill) => (
                  <SkillBar key={skill.name} skill={skill} active={activeSection === "skills"} />
                ))}
              </div>
            </div>
          </VenueFrame>
        </Section>

        <Section id="cv">
          <VenueFrame
            label={content.cv.label}
            title={content.cv.title}
            accent="var(--red)"
          >
            <div className="cv-layout">
              <article className="cv-card cv-card--feature">
                <div className="cv-card__header">
                  <p className="eyebrow">{content.cv.summaryEyebrow}</p>
                  <a className="download-link" href="/fahiz-ahmed-cv.txt" download>
                    {content.cv.downloadLabel}
                  </a>
                </div>
                <h3>{content.cv.summaryTitle}</h3>
                <p>{content.cv.summaryText}</p>
                <div className="cv-highlight-grid">
                  {content.cv.highlights.map((item) => (
                    <article key={`${item.title}-${item.value}`} className="cv-highlight">
                      <span>{item.title}</span>
                      <strong>{item.value}</strong>
                      <p>{item.detail}</p>
                    </article>
                  ))}
                </div>
              </article>

              <div className="cv-journey">
                {content.cv.journey.map((entry) => (
                  <article key={`${entry.period}-${entry.title}`} className="cv-entry">
                    <span>{entry.period}</span>
                    <h3>{entry.title}</h3>
                    <strong>{entry.meta}</strong>
                    <p>{entry.detail}</p>
                  </article>
                ))}
              </div>
            </div>
          </VenueFrame>
        </Section>

        <Section id="contact">
          <VenueFrame
            label={content.contact.label}
            title={content.contact.title}
          >
            <div className="contact-grid">
              <article className="glass-panel">
                <h3>Sound Design Placeholders</h3>
                <div className="sound-list">
                  {content.contact.sounds.map((sound) => (
                    <button key={sound} type="button" className="sound-chip">
                      {sound}
                    </button>
                  ))}
                </div>
              </article>
              <form className="contact-card">
                <label>
                  Name
                  <input type="text" placeholder="Your name" />
                </label>
                <label>
                  Email
                  <input type="email" placeholder="you@example.com" />
                </label>
                <label>
                  Project brief
                  <textarea rows="4" placeholder="Tell me about the match plan" />
                </label>
                <button type="button" className="primary-button">
                  {content.contact.submitLabel}
                </button>
              </form>
            </div>
          </VenueFrame>
        </Section>
      </main>
    </div>
  );
}
