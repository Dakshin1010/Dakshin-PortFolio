import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import '../assets/styles/dashboard.css';

gsap.registerPlugin(ScrollTrigger);

const NAV_LINKS = [
  { label: 'About', sectionId: 'about' },
  { label: 'Skills', sectionId: 'skills' },
  { label: 'Experience', sectionId: 'experience' },
  { label: 'Contact', sectionId: 'contact' },
];

const HALO_CARDS = [
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'React, Next.js, Tailwind',
    tone: 'lime',
    slotClass: 'halo-slot halo-slot--fl',
    posClass: 'halo-card--fl',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
  },
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'Node.js, APIs, Databases',
    tone: 'orange',
    slotClass: 'halo-slot halo-slot--bl',
    posClass: 'halo-card--bl',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
        <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3" />
      </svg>
    ),
  },
  {
    id: 'motion',
    title: '3D & Motion',
    subtitle: 'Three.js, GSAP, Framer',
    tone: 'violet',
    slotClass: 'halo-slot halo-slot--fr',
    posClass: 'halo-card--fr',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    ),
  },
  {
    id: 'ui',
    title: 'UI Engineering',
    subtitle: 'Responsive & High-FPS',
    tone: 'cyan',
    slotClass: 'halo-slot halo-slot--br',
    posClass: 'halo-card--br',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M3 9h18" />
        <path d="M9 21V9" />
      </svg>
    ),
  },
];

const SKILL_GROUPS = [
  {
    id: 'frontend-stack',
    category: 'Frontend Engineering',
    tone: 'lime',
    summary: 'Component-driven interfaces with crisp typography, responsive layouts, and accessible interactions.',
    items: ['React', 'Next.js', 'TypeScript', 'JavaScript (ES6+)', 'Tailwind CSS', 'HTML5 & CSS3'],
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
    tone: 'orange',
    summary: 'Reliable server architectures, clean RESTful services, and resilient authentication workflows.',
    items: ['Node.js', 'Express.js', 'REST APIs', 'GraphQL', 'JWT Auth', 'WebSockets'],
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
    category: 'Databases & Cloud',
    tone: 'cyan',
    summary: 'Structured and document data modeling with fast indexing, caching, and modern deployment pipelines.',
    items: ['PostgreSQL', 'MongoDB', 'MySQL', 'Redis', 'Docker', 'Vercel / AWS'],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
        <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3" />
      </svg>
    ),
  },
  {
    id: 'motion-stack',
    category: '3D, Motion & Polish',
    tone: 'violet',
    summary: 'GPU-accelerated micro-interactions, scroll-linked choreography, and interactive WebGL experiences.',
    items: ['Three.js', 'React Three Fiber', 'GSAP & ScrollTrigger', 'Framer Motion', 'SVG Animation', 'Vite'],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    ),
  },
];

const EXPERIENCE_ITEMS = [
  {
    period: '2024 — Present',
    role: 'Full Stack Developer',
    company: 'Independent & Product Engineering',
    description:
      'Designing and shipping end-to-end web applications using React, Next.js, Node.js, and modern relational/NoSQL databases with a focus on performance and refined UI craft.',
    highlights: ['React & Next.js', 'Node.js APIs', '3D & Motion'],
  },
  {
    period: '2023 — 2024',
    role: 'Frontend & UI Engineer',
    company: 'Interactive Web Projects',
    description:
      'Built responsive dashboards, design systems, and scroll-choreographed landing pages engineered for crisp rendering and 60fps interactions across desktop and mobile.',
    highlights: ['Design Systems', 'GSAP', 'Tailwind CSS'],
  },
];

/**
 * DashboardPage
 * Light editorial portfolio featuring:
 *  - Fixed frosted-glass navigation bar with Scroll Spy active pill highlight
 *  - Enlarged blended B&W portrait anchored in the bottom-center hero
 *  - GSAP ScrollTrigger outward slide-out parallax for all 6 floating side cards
 *  - Cohesive Skills, Experience, and Contact sections below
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

  // Fixed header subtle divider state
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 18);

      // Edge-case guards for very top and very bottom of the document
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
        rootMargin: '-32% 0px -48% 0px',
        threshold: [0.1, 0.25, 0.5, 0.75],
      }
    );

    sections.forEach(({ el }) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // GSAP ScrollTrigger outward slide-out animation for the 6 floating cards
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
            end: 'bottom top+=100',
            scrub: 0.65,
            invalidateOnRefresh: true,
          },
        });

        // Subtle fade out for connector lines
        tl.to('.editorial-connectors', { opacity: 0, ease: 'power1.out' }, 0);

        // Left side cards — slide outward left, gently curve & fade out
        tl.to('.note-slot--left', { x: -185, y: -32, rotation: -6, opacity: 0, ease: 'power2.out' }, 0);
        tl.to('.halo-slot--fl', { x: -220, y: -12, rotation: -8, opacity: 0, ease: 'power2.out' }, 0);
        tl.to('.halo-slot--bl', { x: -160, y: 22, rotation: -5, opacity: 0, ease: 'power2.out' }, 0);

        // Right side cards — slide outward right, gently curve & fade out
        tl.to('.note-slot--right', { x: 185, y: -32, rotation: 6, opacity: 0, ease: 'power2.out' }, 0);
        tl.to('.halo-slot--fr', { x: 220, y: -12, rotation: 8, opacity: 0, ease: 'power2.out' }, 0);
        tl.to('.halo-slot--br', { x: 160, y: 22, rotation: 5, opacity: 0, ease: 'power2.out' }, 0);
      });
    }, pageRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <div ref={pageRef} className="editorial-page">
      {/* Subtle minimal side corner accents */}
      <span className="corner-accent corner-accent--left" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
          <path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4" />
        </svg>
      </span>
      <span className="corner-accent corner-accent--right" aria-hidden="true" />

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
        {/* --- Section 1: About / Hero --- */}
        <section id="about" ref={heroRef} className="editorial-hero" aria-label="About Dakshin R.">
          <div className="editorial-copy">
            <h1 className="editorial-headline">
              Building <em>seamless</em>
              <br />
              <em>digital experiences.</em>
            </h1>

            <p className="editorial-subheadline">
              Full Stack Developer crafting cinematic, high-performance web applications
              with React, Three.js, and Node.js.
            </p>

            <div className="editorial-cta-row">
              <button
                type="button"
                className="editorial-btn editorial-btn--primary"
                onClick={() => scrollToSection('experience', 'Experience')}
              >
                Explore Work <span aria-hidden="true">&rarr;</span>
              </button>
              <a
                href="/resume.pdf"
                download="Dakshin-R-CV.pdf"
                className="editorial-btn editorial-btn--secondary"
              >
                Download CV
              </a>
            </div>
          </div>

          {/* Portrait & 3D Curved Frosted Glass Halo Stage */}
          <div className="portrait-stage" aria-label="Developer overview">
            {/* Thin curved SVG connector lines linking the two editorial side notes */}
            <svg
              className="editorial-connectors"
              viewBox="0 0 1200 560"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M 245 148 C 330 148, 360 220, 420 265"
                stroke="rgba(17, 17, 17, 0.14)"
                strokeWidth="1.2"
                strokeDasharray="4 4"
              />
              <circle cx="420" cy="265" r="3" fill="rgba(17, 17, 17, 0.25)" />

              <path
                d="M 955 148 C 870 148, 840 220, 780 265"
                stroke="rgba(17, 17, 17, 0.14)"
                strokeWidth="1.2"
                strokeDasharray="4 4"
              />
              <circle cx="780" cy="265" r="3" fill="rgba(17, 17, 17, 0.25)" />
            </svg>

            {/* Floating editorial side note cards inside dedicated GSAP scroll-out slots */}
            <div className="note-slot note-slot--left">
              <aside className="editorial-note editorial-note--left">
                <p className="editorial-note__title">Turn ideas into reality.</p>
                <p className="editorial-note__sub">Clean architecture &amp; smooth UX.</p>
              </aside>
            </div>

            <div className="note-slot note-slot--right">
              <aside className="editorial-note editorial-note--right">
                <p className="editorial-note__title">Code, anywhere, anytime.</p>
                <p className="editorial-note__sub">Scalable full-stack systems.</p>
              </aside>
            </div>

            {/* Enlarged Central B&W Portrait blended seamlessly into #f8f9fa */}
            <div className="portrait-frame">
              <img
                src="/images/portrait.jpg"
                alt="Portrait of Dakshin R."
                className="portrait-img"
                draggable="false"
              />
            </div>

            {/* 3D Curved Orbital Halo of Translucent Frosted Glass Skill Cards */}
            <div className="glass-halo-grid">
              {HALO_CARDS.map((card) => (
                <div key={card.id} className={card.slotClass}>
                  <article className={`halo-card ${card.posClass}`}>
                    <span className={`halo-card__badge halo-card__badge--${card.tone}`} aria-hidden="true">
                      {card.icon}
                    </span>
                    <div className="halo-card__text">
                      <h2 className="halo-card__title">{card.title}</h2>
                      <p className="halo-card__sub">{card.subtitle}</p>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* --- Section 2: Skills --- */}
        <section id="skills" className="editorial-section skills-section" aria-labelledby="skills-heading">
          <div className="section-header">
            <p className="section-eyebrow">Capabilities &amp; Stack</p>
            <h2 id="skills-heading" className="section-title">
              Tools crafted for <em>modern</em> engineering.
            </h2>
            <p className="section-lead">
              A balanced full-stack toolkit spanning responsive interfaces, scalable APIs,
              data systems, and high-FPS motion design.
            </p>
          </div>

          <div className="skills-grid">
            {SKILL_GROUPS.map((group) => (
              <article key={group.id} className="skill-card">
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
              </article>
            ))}
          </div>
        </section>

        {/* --- Section 3: Experience --- */}
        <section id="experience" className="editorial-section experience-section" aria-labelledby="experience-heading">
          <div className="section-header">
            <p className="section-eyebrow">Track Record</p>
            <h2 id="experience-heading" className="section-title">
              Selected <em>experience.</em>
            </h2>
            <p className="section-lead">
              Hands-on building across product interfaces, full-stack architecture, and interactive web experiences.
            </p>
          </div>

          <div className="experience-list">
            {EXPERIENCE_ITEMS.map((item) => (
              <article key={item.role} className="experience-card">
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
            ))}
          </div>
        </section>

        {/* --- Section 4: Contact --- */}
        <section id="contact" className="editorial-section contact-section" aria-labelledby="contact-heading">
          <div className="contact-card">
            <p className="section-eyebrow">Let&apos;s Collaborate</p>
            <h2 id="contact-heading" className="section-title">
              Have a project in <em>mind?</em>
            </h2>
            <p className="section-lead contact-card__lead">
              Open to full-stack engineering roles, freelance product builds, and interactive web collaborations.
            </p>
            <div className="editorial-cta-row">
              <a href="mailto:dakshin@example.com" className="editorial-btn editorial-btn--primary">
                Send an Email <span aria-hidden="true">&rarr;</span>
              </a>
              <button
                type="button"
                className="editorial-btn editorial-btn--secondary"
                onClick={() => scrollToSection('about', 'About')}
              >
                Back to Top &uarr;
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default DashboardPage;
