import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ProjectVisual, OrbitalProjectVisual, SmartEnvMiniVisual } from '../components/effects/ProjectCardVisuals';
import {
  FrontendRobotVisual,
  BackendPipelineVisual,
  DatabaseRackVisual,
} from '../components/effects/SkillCardVisuals';
import DeveloperFigure from '../components/effects/DeveloperFigure';
import ContactPointerFigure from '../components/effects/ContactPointerFigure';
import ContactPusherFigure from '../components/effects/ContactPusherFigure';
import '../assets/styles/dashboard.css';

gsap.registerPlugin(ScrollTrigger);

const NAV_LINKS = [
  { label: 'About', sectionId: 'about' },
  { label: 'Skills', sectionId: 'skills' },
  { label: 'Experience', sectionId: 'experience' },
  { label: 'Projects', sectionId: 'projects' },
  { label: 'Contact', sectionId: 'contact' },
];

const SKILL_GROUPS = [
  {
    id: 'frontend-stack',
    category: 'Frontend Development',
    tone: 'lime',
    summary: 'Responsive, clean user interfaces built with modern styling and interactive web technologies.',
    items: ['HTML', 'CSS', 'JavaScript', 'React.js'],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
  },
  {
    id: 'backend-stack',
    category: 'Backend & APIs',
    tone: 'violet',
    summary: 'Scalable server-side logic and reliable API services for production web applications.',
    items: ['Java', 'Spring Boot', 'Python', 'REST APIs'],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="20" height="6" rx="2" />
        <rect x="2" y="14" width="20" height="6" rx="2" />
        <circle cx="6" cy="7" r="1" />
        <circle cx="6" cy="17" r="1" />
      </svg>
    ),
  },
  {
    id: 'database-stack',
    category: 'Databases & Docker',
    tone: 'cyan',
    summary: 'Structured relational data management and containerized application environments.',
    items: ['MySQL', 'PostgreSQL', 'Docker'],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
        <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3" />
      </svg>
    ),
  },
];

const EXPERIENCE_ITEMS = [
  {
    period: 'Jan 17, 2026 — Present',
    role: 'Full Stack Developer',
    company: 'Devopslabs Pvt Ltd',
    description:
      'Working as a Full Stack Developer contributing to responsive web applications, clean Java backend services, and structured SQL databases—focused on writing maintainable code and shipping reliable user interfaces.',
    highlights: ['Java', 'SQL', 'JavaScript', 'HTML & CSS'],
  },
];

function FourPointStar({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 1.5C12.5 7.4 16.6 11.5 22.5 12C16.6 12.5 12.5 16.6 12 22.5C11.5 16.6 7.4 12.5 1.5 12C7.4 11.5 11.5 7.4 12 1.5Z" />
    </svg>
  );
}

const PROJECTS = [
  {
    id: 'smart-environment',
    number: '01',
    eyebrow: 'IOT & AUTOMATION',
    title: 'Smart Environment',
    summary:
      'An integrated smart-monitoring platform designed to keep farmers and households informed with real-time SMS alerts and automated safety tracking.',
    features: [
      {
        kind: 'weather',
        label: 'Weather Forecasting (Farmers)',
        detail:
          'Detects daily morning weather conditions and sends automated SMS updates to farmers, including instant alerts for sudden climate changes.',
      },
      {
        kind: 'power',
        label: 'Power Fluctuation Monitor',
        detail:
          'Connects to home power lines and notifies users immediately whenever high-voltage spikes or low-voltage drops occur.',
      },
      {
        kind: 'smoke',
        label: 'Population / Pollution Insights',
        detail:
          'Generates and presents local population and air-quality data directly to users for planning and awareness.',
      },
      {
        kind: 'drainage',
        label: 'Smart Drainage System',
        detail:
          'Tracks drainage tank fill percentage in real time and sends a cleaning alert once the tank reaches a preset threshold.',
      },
    ],
    tags: ['IoT', 'SMS Alerts', 'Sensors', 'Monitoring'],
    featured: false,
  },
  {
    id: 'easy-ev',
    number: '02',
    eyebrow: 'CLEAN TECH & MOBILITY',
    title: 'Easy EV Vehicle',
    summary:
      'A self-charging electric vehicle concept featuring an integrated rooftop solar panel designed to continuously harvest energy while driving or parked.',
    features: [
      {
        label: 'Built-In Rooftop Solar Panel',
        detail:
          'Captures sunlight on the move or when parked outdoors to extend battery range passively.',
      },
      {
        label: 'Ambient Indoor Light Harvesting',
        detail:
          'Capable of drawing minimal trickle energy from overhead artificial lighting in covered parking areas such as shopping malls.',
      },
    ],
    tags: ['Solar Energy', 'EV Concept', 'Sustainable Tech'],
    featured: false,
  },
  {
    id: 'acoustiguard-ai',
    number: '03',
    eyebrow: "EDGE AI & TINYML • MASTER'S PROJECT",
    title: 'AcoustiGuard AI',
    subtitle: 'Intelligent Forest-Boundary Edge & Dynamic Audio Wildlife Deterrent System',
    summary:
      'A solar-powered, 100% offline edge-native cyber-physical system built to protect mountain-bordering farmlands from crop raiding by Asian elephants, wild boars, spotted deer, and macaques without harming wildlife.',
    metrics: ['92.24% Accuracy', '118.4 ms Latency', '198 KB SRAM', 'LoRa Mesh', 'ESP32-S3'],
    features: [
      {
        label: 'Multi-Modal Sensor Fusion',
        detail:
          'Combines PIR thermal motion detection with SM-24 geophone seismic ground-vibration analysis (350 ms gating window) to suppress abiotic false alarms.',
      },
      {
        label: 'On-Device TinyML Inference',
        detail:
          'Runs an INT8-quantized MobileNetV2 CNN on an ESP32-S3 via TensorFlow Lite for Microcontrollers — achieving 92.24% accuracy (1,250 held-out images) in 118.4 ms using only 198 KB tensor arena SRAM.',
      },
      {
        label: 'Anti-Habituation Audio & Q-Learning',
        detail:
          'Synthesizes non-repeating dynamic acoustic deterrents (75–112 dB SPL) paired with an on-device Q-learning feedback loop driven by animal flee latency.',
      },
      {
        label: 'LoRa Mesh & Solar Autonomy',
        detail:
          'Relays alerts across ridge terrain via multi-hop Semtech SX1262 LoRa mesh to a local Raspberry Pi gateway and farmer web/PWA dashboard, powered by a 25W solar panel + LiFePO4 battery (<2 mA sleep current).',
      },
    ],
    tags: ['ESP32-S3', 'TinyML', 'MobileNetV2', 'LoRa', 'Python'],
    featured: true,
  },
];

const SKILL_CARD_META = {
  'frontend-stack': { modifier: 'frontend', Visual: FrontendRobotVisual },
  'backend-stack': { modifier: 'backend', Visual: BackendPipelineVisual },
  'database-stack': { modifier: 'database', Visual: DatabaseRackVisual },
};

/**
 * SkillsSection
 * Editorial 3-card stack grid with reversible directional scroll transitions
 * and a synchronized looping background story across all 3 cards.
 */
function SkillsSection() {
  const gridRef = useRef(null);
  const [skillsVisible, setSkillsVisible] = useState(false);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setSkillsVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setSkillsVisible(entry.isIntersecting);
        });
      },
      { threshold: 0.15, rootMargin: '-40px 0px -40px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="skills"
      className="editorial-section skills-section"
      aria-labelledby="skills-heading"
    >
      <div className="section-header">
        <p className="section-eyebrow">Capabilities &amp; Stack</p>
        <h2 id="skills-heading" className="section-title">
          Building production software <em>end to end.</em>
        </h2>
        <p className="section-lead">
          Developing and maintaining full-stack web applications across the entire
          lifecycle—from responsive React.js interfaces to Java Spring Boot and
          Python REST APIs backed by PostgreSQL, MySQL, and Docker.
        </p>
      </div>

      <div
        ref={gridRef}
        className={`skills-grid${skillsVisible ? ' is-visible' : ''}`}
      >
        {SKILL_GROUPS.map((group) => {
          const { modifier, Visual } = SKILL_CARD_META[group.id];
          return (
            <article key={group.id} className={`skill-card skill-card--${modifier}`}>
              <div className="skill-card__visual" aria-hidden="true">
                <Visual />
              </div>
              <div className="skill-card__content">
                <div className="skill-card__top">
                  <span className={`halo-card__badge halo-card__badge--${group.tone}`} aria-hidden="true">
                    {group.icon}
                  </span>
                  <h3 className="skill-card__title">{group.category}</h3>
                </div>
                <p className="skill-card__summary">{group.summary}</p>
                <ul className="skill-chips" aria-label={`${group.category} technologies`}>
                  {group.items.map((tech) => (
                    <li key={tech} className="skill-chip">
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

const PROJECT_TARGET_IDS = {
  'smart-environment': 'project-smart-environment',
  'easy-ev': 'project-easy-ev',
  'acoustiguard-ai': 'project-acoustiguard',
};

/**
 * ExperienceCard
 * Static `.experience-stage` wrapper observed by IntersectionObserver (reversible).
 * Card glides in from the left while the developer figure walks in from the right,
 * leans against the card's right border, and works on an open laptop.
 */
function ExperienceCard({ item }) {
  const stageRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setIsVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsVisible(entry.isIntersecting);
        });
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={stageRef}
      className={`experience-stage${isVisible ? ' is-visible' : ''}`}
    >
      <article className="experience-card">
        <span className="experience-card__period">{item.period}</span>
        <div className="experience-card__body">
          <h3 className="experience-card__role">{item.role}</h3>
          <p className="experience-card__company">{item.company}</p>
          <p className="experience-card__desc">{item.description}</p>
          <ul className="skill-chips" aria-label="Focus areas">
            {item.highlights.map((tag) => (
              <li key={tag} className="skill-chip">
                {tag}
              </li>
            ))}
          </ul>
        </div>
      </article>
      <DeveloperFigure />
    </div>
  );
}

/**
 * ProjectsSection
 * Two-phase editorial showcase:
 *   Phase 1 — 60fps rAF-driven 3D orbital carousel (continuous 30°/s spin; hovering any
 *             card smoothly glides it via shortest angular path to front-center & holds)
 *   Phase 2 — Single-column full-width vertical stack with all live animations intact
 */
function ProjectsSection() {
  const sectionRef = useRef(null);
  const stackRef = useRef(null);
  const ringRef = useRef(null);
  const cardRefs = useRef([]);
  const captionRefs = useRef([]);
  const angleRef = useRef(0);
  const isHoveredRef = useRef(false);
  const rafRef = useRef(null);
  const lastTimeRef = useRef(null);

  const [isVisible, setIsVisible] = useState(false);
  const [stackVisible, setStackVisible] = useState(false);

  // Continuous 60fps orbital loop via direct DOM transforms (pauses in place on hover)
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return undefined;

    const SLOT_ANGLES = [0, 120, 240];
    const SPIN_SPEED = 28; // degrees per second (~12.8s per full rotation)

    const animate = (time) => {
      if (lastTimeRef.current === null) lastTimeRef.current = time;
      const dt = Math.min((time - lastTimeRef.current) / 1000, 0.05);
      lastTimeRef.current = time;

      if (!isHoveredRef.current) {
        angleRef.current -= SPIN_SPEED * dt;
      }

      if (ringRef.current) {
        ringRef.current.style.transform = `rotateY(${angleRef.current}deg)`;
      }

      // Counter-rotate each card's inner wrapper so cards always face forward
      cardRefs.current.forEach((el, idx) => {
        if (el) {
          el.style.transform = `rotateY(${-(angleRef.current + SLOT_ANGLES[idx])}deg)`;
        }
      });

      // Keep the caption directly underneath synced to the front-facing card
      captionRefs.current.forEach((capEl, idx) => {
        if (capEl) {
          const rad = ((angleRef.current + SLOT_ANGLES[idx]) * Math.PI) / 180;
          const facing = Math.cos(rad);
          const normalized = Math.max(0, Math.min(1, (facing - 0.5) / 0.5));
          capEl.style.opacity = normalized.toFixed(3);
          capEl.style.transform = `translateY(${((1 - normalized) * 6).toFixed(2)}px)`;
        }
      });

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      lastTimeRef.current = null;
    };
  }, []);

  // Phase 1 visibility (activates section & live SVG animations)
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setIsVisible(true);
      setStackVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Phase 2 stack visibility (smooth handoff as user scrolls down below carousel)
  useEffect(() => {
    const el = stackRef.current;
    if (!el) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setStackVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setStackVisible(entry.isIntersecting);
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleCardClick = (projectId) => {
    const targetId = PROJECT_TARGET_IDS[projectId];
    const targetEl = targetId ? document.getElementById(targetId) : null;
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className={`editorial-section projects-section${isVisible ? ' is-visible' : ''}${stackVisible ? ' stack-in-view' : ''}`}
      aria-labelledby="projects-heading"
    >
      <div className="section-header">
        <p className="section-eyebrow">SELECTED WORK</p>
        <h2 id="projects-heading" className="section-title">
          Featured <em>projects.</em>
        </h2>
        <p className="section-lead">
          Real-world systems across IoT automation, solar mobility, and Edge-AI.
        </p>
      </div>

      {/* Phase 1 — Pure 60fps 3D Orbital Carousel (hover glides card to front-center) */}
      <div
        className="proj-orbital-wrap"
        aria-roledescription="carousel"
        aria-label="Featured projects orbital showcase"
      >
        <div className="proj-orbital-stage">
          <div ref={ringRef} className="proj-orbital-ring">
            {PROJECTS.map((project, idx) => (
              <div
                key={project.id}
                className={`proj-orbital-slot proj-orbital-slot--${idx + 1}`}
                onMouseEnter={() => {
                  isHoveredRef.current = true;
                }}
                onMouseLeave={() => {
                  isHoveredRef.current = false;
                }}
              >
                <button
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  type="button"
                  className={`proj-orbital-card proj-orbital-card--${project.id} proj-orbital-card--slot-${idx + 1}`}
                  onFocus={() => {
                    isHoveredRef.current = true;
                  }}
                  onBlur={() => {
                    isHoveredRef.current = false;
                  }}
                  onClick={() => handleCardClick(project.id)}
                  aria-label={`Jump to ${project.title} (${project.number})`}
                >
                  <div className="proj-orbital-card__visual" aria-hidden="true">
                    <OrbitalProjectVisual projectId={project.id} />
                  </div>
                  <div className="proj-orbital-card__body">
                    <div className="proj-orbital-card__meta">
                      <span className="proj-orbital-card__num">{project.number}</span>
                      <span className="proj-orbital-card__eyebrow">{project.eyebrow}</span>
                    </div>
                    <h3 className="proj-orbital-card__title">{project.title}</h3>
                    <div className="proj-orbital-card__chips">
                      {project.tags.slice(0, 3).map((tag) => (
                        <span key={tag} className="proj-orbital-card__chip">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="proj-orbital-footer">
          <div className="proj-orbital-caption-stack" aria-live="off">
            {PROJECTS.map((project, idx) => (
              <div
                key={project.id}
                ref={(el) => {
                  captionRefs.current[idx] = el;
                }}
                className={`proj-orbital-caption-item proj-orbital-caption-item--${idx + 1}`}
              >
                <p className="proj-orbital-caption__eyebrow">
                  {project.number} &mdash; {project.eyebrow}
                </p>
                <h3 className="proj-orbital-caption__title">{project.title}</h3>
              </div>
            ))}
          </div>

          <p className="proj-orbital-cue">
            Hover to pause &middot; Click any card to jump to details <span aria-hidden="true">&darr;</span>
          </p>
        </div>
      </div>

      {/* Phase 2 — Single-Column Full-Width Vertical Project Stack */}
      <div
        ref={stackRef}
        className={`projects-grid${stackVisible ? ' is-visible' : ''}`}
      >
        {PROJECTS.map((project, idx) => (
          <article
            key={project.id}
            id={PROJECT_TARGET_IDS[project.id]}
            className={`project-card${project.featured ? ' project-card--featured' : ''}`}
            style={{ '--card-idx': idx }}
          >
            <ProjectVisual projectId={project.id} />

            <div className="project-card__content">
              <div className="project-card__header">
                <p className="project-card__eyebrow">{project.eyebrow}</p>
                <span className="project-card__index" aria-hidden="true">
                  {project.number}
                </span>
              </div>

              <h3 className="project-card__title">{project.title}</h3>
              {project.subtitle && <p className="project-card__subtitle">{project.subtitle}</p>}
              <p className="project-card__summary">{project.summary}</p>

              {project.metrics && (
                <ul className="project-metrics" aria-label="Key technical metrics">
                  {project.metrics.map((metric) => (
                    <li key={metric} className="project-metric">
                      {metric}
                    </li>
                  ))}
                </ul>
              )}

              {project.id === 'smart-environment' ? (
                <div className="env-mini-grid">
                  {project.features.map((feat) => (
                    <div key={feat.label} className={`env-mini-card env-mini-card--${feat.kind}`}>
                      <SmartEnvMiniVisual kind={feat.kind} />
                      <div className="env-mini-card__content">
                        <h4 className="env-mini-card__title">{feat.label}</h4>
                        <p className="env-mini-card__detail">{feat.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <ul className={`project-features${project.featured ? ' project-features--grid' : ''}`}>
                  {project.features.map((feat) => (
                    <li key={feat.label} className="project-feature">
                      <strong className="project-feature__label">{feat.label}:</strong>{' '}
                      <span className="project-feature__detail">{feat.detail}</span>
                    </li>
                  ))}
                </ul>
              )}

              <ul className="skill-chips project-card__tags" aria-label={`${project.title} tags`}>
                {project.tags.map((tag) => (
                  <li key={tag} className="skill-chip">
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

const CONTACT_GMAIL_URL =
  'https://mail.google.com/mail/?view=cm&fs=1&to=dakshinravi.r@gmail.com&su=Opportunity%20for%20Dakshin%20R&body=Hi%20Dakshin,%0D%0A%0D%0AI%20saw%20your%20portfolio%20and%20would%20love%20to%20connect%20regarding%20';

/**
 * ContactSection
 * Editorial two-column contact card with:
 *  - One-shot IntersectionObserver scroll reveal (translateY + scale)
 *  - Staggered left typography & right horizontal line-draw animations
 *  - Click-to-copy email & phone rows with temporary "Copied ✓" badge
 *  - Hover arrow micro-interactions & subtle cursor-following ambient sheen
 */
function ContactSection({ onBackToTop }) {
  const stageRef = useRef(null);
  const cardRef = useRef(null);
  const copyTimerRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [copiedField, setCopiedField] = useState(null);
  const [isEmailHovered, setIsEmailHovered] = useState(false);

  // Reversible IntersectionObserver on the static outer wrapper
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setIsVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsVisible(entry.isIntersecting);
        });
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopy = async (value, field) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const temp = document.createElement('textarea');
      temp.value = value;
      temp.setAttribute('readonly', '');
      temp.style.position = 'absolute';
      temp.style.left = '-9999px';
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      document.body.removeChild(temp);
    }

    setCopiedField(field);
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => setCopiedField(null), 2000);
  };

  const handlePointerMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--spot-x', `${x}px`);
    card.style.setProperty('--spot-y', `${y}px`);
    card.style.setProperty('--spot-opacity', '1');
  };

  const handlePointerLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.setProperty('--spot-opacity', '0');
  };

  return (
    <section
      id="contact"
      className={`editorial-section contact-section${isVisible ? ' is-visible' : ''}`}
      aria-labelledby="contact-heading"
    >
      <div ref={stageRef} className="contact-card-stage">
        <div
          ref={cardRef}
          className="contact-card contact-card--split"
          onMouseMove={handlePointerMove}
          onMouseLeave={handlePointerLeave}
        >
          {/* Ambient drifting glow orbs + rotating compass ring behind content (z-index: 0) */}
          <div className="contact-ambient" aria-hidden="true">
            <span className="contact-orb contact-orb--sky" />
            <span className="contact-orb contact-orb--slate" />
            <svg className="contact-compass-svg" viewBox="0 0 260 260" fill="none">
              <circle
                cx="130"
                cy="130"
                r="108"
                stroke="rgba(17, 17, 17, 0.22)"
                strokeWidth="1"
                strokeDasharray="6 10"
              />
              <circle
                cx="130"
                cy="130"
                r="74"
                stroke="rgba(14, 165, 233, 0.28)"
                strokeWidth="1"
                strokeDasharray="24 14"
              />
              <circle cx="130" cy="22" r="3" fill="rgba(17, 17, 17, 0.28)" />
              <circle cx="130" cy="238" r="2.5" fill="rgba(14, 165, 233, 0.4)" />
            </svg>
          </div>

          {/* Subtle cursor-following ambient spotlight sheen */}
          <div className="contact-card__spotlight" aria-hidden="true" />

          {/* Left Column: Staggered Editorial Pitch & CTA Pills */}
          <div className="contact-card__left">
            <p className="section-eyebrow contact-eyebrow-live contact-stagger contact-stagger--1">
              <span className="contact-status-dot" aria-hidden="true" />
              <span>CAREER OPPORTUNITIES</span>
              <span className="contact-status-label">&middot; Open to Work</span>
            </p>
            <h2 id="contact-heading" className="section-title contact-stagger contact-stagger--2">
              Ready for the next <em>challenge.</em>
            </h2>
            <p className="section-lead contact-card__lead contact-stagger contact-stagger--3">
              Full-Stack Developer currently building production web apps. Open to discussing
              engineering roles and impactful opportunities.
            </p>
            <div className="contact-actions-wrap">
              {/* Layer 1 (Outer): Scroll-in / scroll-out translation ONLY */}
              <div className="contact-left-outer">
                {/* Layer 2 (Inner): Arrival drop bounce + continuous wave/4-tap loop ONLY */}
                <div className="contact-left-inner">
                  <ContactPointerFigure isEmailHovered={isEmailHovered} />
                  <a
                    href={CONTACT_GMAIL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-btn editorial-btn--primary contact-btn-email"
                    onMouseEnter={() => setIsEmailHovered(true)}
                    onMouseLeave={() => setIsEmailHovered(false)}
                    onFocus={() => setIsEmailHovered(true)}
                    onBlur={() => setIsEmailHovered(false)}
                  >
                    Send an Email <span className="btn-arrow btn-arrow--right" aria-hidden="true">&rarr;</span>
                  </a>
                </div>
              </div>
              <button
                type="button"
                className="editorial-btn editorial-btn--secondary contact-btn-top"
                onClick={onBackToTop}
              >
                Back to Top <span className="btn-arrow btn-arrow--up" aria-hidden="true">&uarr;</span>
              </button>
            </div>
          </div>

          {/* Right Column: Layer 1 (Outer) = Scroll-in / scroll-out ONLY */}
          <div className="contact-right-outer">
            {/* Layer 2 (Inner) = Continuous phone-call / happy jump loop ONLY */}
            <div className="contact-right-inner">
              <div className="contact-card__right" aria-label="Contact details">
            <div className="contact-row contact-row--name" style={{ '--row-idx': 0 }}>
              <span className="contact-row__value contact-row__name">Dakshin R</span>
              <span className="contact-row__line" aria-hidden="true" />
            </div>

            <div className="contact-row contact-row--interactive contact-row--email" style={{ '--row-idx': 1 }}>
              <a
                href={CONTACT_GMAIL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-row__value contact-row__email-link"
              >
                dakshinravi.r@gmail.com
              </a>
              <div className="contact-row__actions">
                <span
                  className={`contact-copied-badge${copiedField === 'email' ? ' is-shown' : ''}`}
                  aria-live="polite"
                >
                  Copied!
                </span>
                <button
                  type="button"
                  className={`contact-copy-btn${copiedField === 'email' ? ' is-copied' : ''}`}
                  onClick={() => handleCopy('dakshinravi.r@gmail.com', 'email')}
                  aria-label="Copy email address dakshinravi.r@gmail.com"
                  title={copiedField === 'email' ? 'Copied!' : 'Copy email'}
                >
                  {copiedField === 'email' ? (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                    </svg>
                  )}
                </button>
              </div>
              <span className="contact-row__line" aria-hidden="true" />
            </div>

            <button
              type="button"
              className="contact-row contact-row--interactive contact-row--phone"
              style={{ '--row-idx': 2 }}
              onClick={() => handleCopy('+91 6383273550', 'phone')}
              aria-label="Copy phone number +91 6383273550"
            >
              <span className="contact-row__value">+91 6383273550</span>
              <span
                className={`contact-copied-badge${copiedField === 'phone' ? ' is-shown' : ''}`}
                aria-live="polite"
              >
                Copied!
              </span>
              <span className="contact-row__line" aria-hidden="true" />
            </button>

              <a
                href="https://www.linkedin.com/in/dakshin-ravi-07486b417/"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-row contact-row--interactive contact-row--link"
                style={{ '--row-idx': 3 }}
              >
                <span className="contact-row__value">
                  LinkedIn <span className="contact-row__arrow" aria-hidden="true">&#8599;</span>
                </span>
                <span className="contact-row__line" aria-hidden="true" />
              </a>
            </div>
            <ContactPusherFigure />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * DashboardPage
 * Single clean 100vh editorial hero frame:
 *  - Fixed frosted-glass top navbar + IntersectionObserver Scroll Spy
 *  - Tightened headline, subheadline & CTA row above the uncropped full portrait
 *  - 4 high-contrast dark frosted-glass cards always visible at opacity: 1 around portrait
 *  - Smooth outward slide-out parallax via GSAP ScrollTrigger only when scrolling past hero
 *  - Seamless transition into Skills (CAPABILITIES & STACK), Experience & Contact
 */
function DashboardPage() {
  const navigate = useNavigate();
  const pageRef = useRef(null);
  const heroRef = useRef(null);
  const [activeTab, setActiveTab] = useState('About');
  const [isScrolled, setIsScrolled] = useState(false);

  const scrollToSection = (sectionId, label) => {
    const target = document.getElementById(sectionId);
    if (target) {
      if (label) setActiveTab(label);
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Fixed header scrolled state + top/bottom edge-case guards
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 18);

      if (window.scrollY < 80) {
        setActiveTab('About');
      } else if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        setActiveTab('Contact');
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll Spy via IntersectionObserver
  useEffect(() => {
    const sections = NAV_LINKS.map((link) => ({
      label: link.label,
      el: document.getElementById(link.sectionId),
    })).filter((entry) => entry.el);

    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const match = sections.find((s) => s.el === visible[0].target);
          if (match) setActiveTab(match.label);
        }
      },
      {
        rootMargin: '-28% 0px -48% 0px',
        threshold: [0.08, 0.2, 0.4, 0.65],
      }
    );

    sections.forEach(({ el }) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // GSAP ScrollTrigger: cards start fully visible at opacity: 1 and slide outward only when scrolling past hero
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !pageRef.current || !heroRef.current) return undefined;

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      mm.add('(min-width: 769px)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top+=60',
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });

        tl.to('.editorial-connectors', { opacity: 0, ease: 'power1.out' }, 0);
        tl.to('.note-slot--left', { x: -150, y: -16, rotation: -5, opacity: 0, ease: 'power2.out' }, 0);
        tl.to('.halo-slot--frontend', { x: -160, y: 8, rotation: -4, opacity: 0, ease: 'power2.out' }, 0);
        tl.to('.note-slot--right', { x: 150, y: -16, rotation: 5, opacity: 0, ease: 'power2.out' }, 0);
        tl.to('.halo-slot--motion', { x: 160, y: 8, rotation: 4, opacity: 0, ease: 'power2.out' }, 0);
      });
    }, pageRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <div ref={pageRef} className="editorial-page">
      {/* Fixed Frosted-Glass Top Navigation Header */}
      <header className={`editorial-header${isScrolled ? ' is-scrolled' : ''}`}>
        <div className="editorial-header__inner">
          <button
            type="button"
            className="editorial-brand"
            onClick={() => navigate('/')}
            aria-label="Back to landing"
          >
            DAKSHIN R
          </button>

          <nav className="editorial-pill-nav" aria-label="Primary navigation">
            {NAV_LINKS.map((item) => (
              <button
                key={item.label}
                type="button"
                className={`editorial-nav-link${activeTab === item.label ? ' is-active' : ''}`}
                onClick={() => scrollToSection(item.sectionId, item.label)}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <button
            type="button"
            className="editorial-hire-btn"
            onClick={() => scrollToSection('contact', 'Contact')}
          >
            Hire Me <span aria-hidden="true">&rarr;</span>
          </button>
        </div>
      </header>

      <main className="editorial-main">
        {/* --- Section 1: Single Clean 100vh Editorial Hero Frame --- */}
        <section id="about" ref={heroRef} className="editorial-hero" aria-label="About Dakshin R.">
          {/* Top-right rotating circular badge */}
          <div className="hero-corner hero-corner--tr" aria-hidden="true">
            <svg className="spin-badge-svg" viewBox="0 0 112 112">
              <defs>
                <path
                  id="roleBadgePath"
                  d="M 56,56 m -40,0 a 40,40 0 1,1 80,0 a 40,40 0 1,1 -80,0"
                />
              </defs>
              <text className="spin-badge-text">
                <textPath href="#roleBadgePath" startOffset="0%">
                  • FULL STACK • DEVELOPER •
                </textPath>
              </text>
            </svg>
            <FourPointStar className="spin-badge-star" />
          </div>

          {/* Bottom-left subtle editorial note with divider line */}
          <div className="hero-corner hero-corner--bl" aria-hidden="true">
            <span className="hero-corner__rule" />
            <p className="hero-corner__caption">Building fast, modern web apps.</p>
          </div>

          {/* Bottom-right tiny 4-point star + minimal two-line caption */}
          <div className="hero-corner hero-corner--br" aria-hidden="true">
            <FourPointStar className="hero-corner__star" />
            <p className="hero-corner__caption">
              Less clutter.
              <br />
              More craft.
            </p>
          </div>

          {/* Compact Editorial Headline, Subheadline & CTAs */}
          <div className="editorial-copy">
            <h1 className="editorial-headline">
              Curated <em>craft,</em>
              <br />
              <em>code &amp; systems.</em>
            </h1>

            <p className="editorial-subheadline">
              A collection of full-stack web apps, Edge-AI builds, and software
              experiments by Dakshin R.
            </p>

            <div className="editorial-cta-row">
              <button
                type="button"
                className="editorial-btn editorial-btn--primary"
                onClick={() => scrollToSection('projects', 'Projects')}
              >
                Explore Work <span aria-hidden="true">&rarr;</span>
              </button>
              <a
                href="/Dakshin_Resume_New.pdf"
                download="Dakshin_Resume_New.pdf"
                className="editorial-btn editorial-btn--secondary"
              >
                Download CV
              </a>
            </div>
          </div>

          {/* Full Uncropped B&W Portrait + 4 Visible Dark Frosted-Glass Orbital Cards */}
          <div className="portrait-stage" aria-label="Developer overview">
            {/* Thin 1px curved light-gray SVG connector lines linking outer cards to halo */}
            <svg
              className="editorial-connectors"
              viewBox="0 0 1280 500"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M 248 112 C 306 112, 326 196, 376 238"
                stroke="#c5cad3"
                strokeWidth="1.15"
              />
              <circle cx="376" cy="238" r="3" fill="#141418" />

              <path
                d="M 1032 112 C 974 112, 954 196, 904 238"
                stroke="#c5cad3"
                strokeWidth="1.15"
              />
              <circle cx="904" cy="238" r="3" fill="#141418" />
            </svg>

            {/* Outer Left Dark Frosted-Glass Card */}
            <div className="note-slot note-slot--left">
              <aside className="editorial-note editorial-note--left">
                <p className="editorial-note__title">End-to-end development.</p>
                <p className="editorial-note__sub">Clean Java backends &amp; responsive UIs.</p>
              </aside>
            </div>

            {/* Outer Right Dark Frosted-Glass Card */}
            <div className="note-slot note-slot--right">
              <aside className="editorial-note editorial-note--right">
                <p className="editorial-note__title">Database-driven systems.</p>
                <p className="editorial-note__sub">Structured SQL &amp; scalable web apps.</p>
              </aside>
            </div>

            {/* Full Head, Neck & Shoulders B&W Portrait blended into #f9f9f7 */}
            <div className="portrait-frame">
              <img
                src="/images/portrait.jpg"
                alt="Portrait of Dakshin R."
                className="portrait-img"
                draggable="false"
              />
            </div>

            {/* Curved Orbital Arc — 2 Inner Dark Frosted-Glass Cards */}
            <div className="glass-halo-grid">
              <div className="halo-slot halo-slot--frontend">
                <article className="halo-card halo-card--frontend">
                  <span className="halo-card__badge halo-card__badge--lime" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="16 18 22 12 16 6" />
                      <polyline points="8 6 2 12 8 18" />
                    </svg>
                  </span>
                  <div className="halo-card__text">
                    <h2 className="halo-card__title">Frontend</h2>
                    <p className="halo-card__sub">JavaScript, HTML, CSS</p>
                  </div>
                </article>
              </div>

              <div className="halo-slot halo-slot--motion">
                <article className="halo-card halo-card--motion">
                  <span className="halo-card__badge halo-card__badge--orange" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 2L2 7l10 5 10-5-10-5z" />
                      <path d="M2 17l10 5 10-5" />
                      <path d="M2 12l10 5 10-5" />
                    </svg>
                  </span>
                  <div className="halo-card__text">
                    <h2 className="halo-card__title">Backend &amp; Data</h2>
                    <p className="halo-card__sub">Java, SQL</p>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* --- Section 2: Skills --- */}
        <SkillsSection />

        {/* --- Section 3: Experience --- */}
        <section id="experience" className="editorial-section experience-section" aria-labelledby="experience-heading">
          <div className="section-header">
            <p className="section-eyebrow">Track Record</p>
            <h2 id="experience-heading" className="section-title">
              Selected <em>experience.</em>
            </h2>
            <p className="section-lead">
              Building production software across frontend interfaces, backend APIs, and
              containerized database systems.
            </p>
          </div>

          <div className="experience-list">
            {EXPERIENCE_ITEMS.map((item) => (
              <ExperienceCard key={item.role} item={item} />
            ))}
          </div>
        </section>

        {/* --- Section 4: Projects --- */}
        <ProjectsSection />

        {/* --- Section 5: Contact --- */}
        <ContactSection onBackToTop={() => scrollToSection('about', 'About')} />
      </main>
    </div>
  );
}

export default DashboardPage;
