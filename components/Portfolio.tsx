"use client";

import Image from "next/image";
import ThemeToggle from "./ThemeToggle";
import ContactForm from "./ContactForm";
import AvatarSurface from "./AvatarSurface";
import HeroTechnologyBadges from "./HeroTechnologyBadges";
import HeroAtmosphere from "./HeroAtmosphere";
import HeroRoleTitle from "./HeroRoleTitle";
import HeroConnections from "./HeroConnections";
import AnimatedMetric from "./AnimatedMetric";
import { flushSync } from "react-dom";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import {
  usePortfolioMotion,
  moveSurface,
  resetSurface,
} from "./usePortfolioMotion";
import {
  email,
  profiles,
  projects,
  skills,
  personal,
  codingStats,
} from "./data";

type Project = (typeof projects)[number];
const projectFilters = [
  "All",
  ...new Set(projects.map((project) => project.category)),
];
const navigation = [
  ["Work", "projects"],
  ["About", "about"],
  ["Skills", "skills"],
  ["Education", "education"],
  ["Experience", "experience"],
  ["Contact", "contact"],
];
const [givenName, ...surname] = personal.name.split(" ");
const projectAnimations = new WeakMap<HTMLElement, Animation>();

function animateProjectFilter(update: () => void) {
  if (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !Element.prototype.animate
  ) {
    update();
    return;
  }
  const previous = new Map<HTMLElement, DOMRect>();
  for (const card of document.querySelectorAll<HTMLElement>(
    ".work-grid .work-item",
  )) {
    previous.set(card, card.getBoundingClientRect());
    projectAnimations.get(card)?.cancel();
  }
  // Update the controls and content synchronously, then animate retained cards into position.
  flushSync(update);
  for (const card of document.querySelectorAll<HTMLElement>(
    ".work-grid .work-item",
  )) {
    const first = previous.get(card);
    if (!first) continue;
    const last = card.getBoundingClientRect();
    const x = Math.max(-220, Math.min(220, first.left - last.left));
    const y = Math.max(-220, Math.min(220, first.top - last.top));
    if (Math.abs(x) < 1 && Math.abs(y) < 1) continue;
    const animation = card.animate(
      [
        { transform: `translate3d(${x}px, ${y}px, 0)` },
        { transform: "translate3d(0, 0, 0)" },
      ],
      { duration: 450, easing: "cubic-bezier(0.16, 1, 0.3, 1)" },
    );
    projectAnimations.set(card, animation);
  }
}

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true">{diagonal ? "↗" : "→"}</span>;
}

function ChatPreview() {
  return (
    <div className="mock-window chat-window">
      <div className="window-top">
        <span className="window-dots">
          <i />
          <i />
          <i />
        </span>
        <span>ChatApp</span>
        <span>⌘ K</span>
      </div>
      <div className="chat-shell">
        <div className="chat-sidebar">
          <strong>Messages</strong>
          <div className="mock-search">⌕ Search</div>
          {["Design team", "Alex Morgan", "Engineering", "Maya Patel"].map(
            (name, i) => (
              <div
                key={name}
                className={`chat-person ${i === 0 ? "chosen" : ""}`}
              >
                <span className={`avatar avatar-${i}`}>{name[0]}</span>
                <div>
                  <b>{name}</b>
                  <small>{i === 0 ? "Let's ship it!" : "Conversation"}</small>
                </div>
              </div>
            ),
          )}
        </div>
        <div className="chat-content">
          <div className="chat-title">
            <span className="avatar avatar-0">D</span>
            <div>
              <b>Design team</b>
              <small>● Online</small>
            </div>
            <span className="mock-more">•••</span>
          </div>
          <div className="message-area">
            <span className="chat-date">Today, 10:24 AM</span>
            <div className="bubble incoming">Hey! The new build is ready.</div>
            <div className="bubble outgoing">
              Amazing. Let’s test it together.
            </div>
            <div className="bubble incoming">All systems looking good 🚀</div>
            <span className="read-receipt">Seen just now</span>
          </div>
          <div className="composer">
            Write a message...<span>➤</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function DocPreview() {
  return (
    <div className="mock-window doc-window">
      <div className="window-top">
        <span className="window-dots">
          <i />
          <i />
          <i />
        </span>
        <span>DocSpeak</span>
        <span>✦</span>
      </div>
      <div className="doc-body">
        <div className="doc-icon">Aa</div>
        <strong>Ask your documents.</strong>
        <small>Find answers in your own knowledge.</small>
        <div className="doc-file">
          <span>▤</span> research-notes.pdf <b>✓</b>
        </div>
        <div className="doc-question">Summarize the key findings.</div>
        <div className="doc-answer">
          <span>✳</span>
          <div>
            <b>Here are the highlights</b>
            <i />
            <i />
            <i />
          </div>
        </div>
      </div>
      <div className="doc-input">
        Ask a question...<span>↗</span>
      </div>
    </div>
  );
}

function ShopPreview() {
  return (
    <div className="mock-window shop-window">
      <div className="window-top">
        <span className="window-dots">
          <i />
          <i />
          <i />
        </span>
        <span>QuickMart</span>
        <span>Cart (2)</span>
      </div>
      <div className="shop-body">
        <div className="shop-nav">
          <b>QuickMart.</b>
          <span>Discover&nbsp; &nbsp; Shop</span>
        </div>
        <div className="shop-banner">
          <div>
            <small>New collection</small>
            <strong>
              Everyday
              <br /> essentials.
            </strong>
          </div>
          <div className="shop-object">
            <i />
            <i />
            <i />
          </div>
        </div>
        <div className="product-list">
          {["Studio mug", "Desk lamp", "Canvas tote"].map((name, i) => (
            <div key={name}>
              <div className={`product-image product-${i}`}>
                <span />
              </div>
              <b>{name}</b>
              <small>Product preview</small>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function FinancePreview() {
  return (
    <div className="mock-window api-window">
      <div className="window-top">
        <span className="window-dots">
          <i />
          <i />
          <i />
        </span>
        <span>Finance API</span>
        <span>REST · v1</span>
      </div>
      <div className="api-body">
        <div className="api-heading">
          <div>
            <small>Role-based access</small>
            <strong>Finance dashboard API</strong>
          </div>
          <span>JWT</span>
        </div>
        <div className="api-roles">
          <div>
            <small>Viewer</small>
            <b>Read records</b>
          </div>
          <div>
            <small>Analyst</small>
            <b>Analyze trends</b>
          </div>
          <div>
            <small>Admin</small>
            <b>Manage data</b>
          </div>
        </div>
        <div className="api-routes">
          <div>
            <span>GET</span>
            <code>/api/dashboard/summary</code>
            <small>All roles</small>
          </div>
          <div>
            <span>GET</span>
            <code>/api/dashboard/trends</code>
            <small>Analyst+</small>
          </div>
          <div>
            <span className="post-method">POST</span>
            <code>/api/records</code>
            <small>Admin</small>
          </div>
        </div>
      </div>
    </div>
  );
}

function UrlPreview() {
  return (
    <div className="mock-window url-window">
      <div className="window-top">
        <span className="window-dots">
          <i />
          <i />
          <i />
        </span>
        <span>URL Shortener</span>
        <span>REST API</span>
      </div>
      <div className="url-body">
        <small>Create a short link</small>
        <strong>One link. Less length.</strong>
        <div className="url-address">
          <span>https://example.com/articles/get-started</span>
          <b>↗</b>
        </div>
        <div className="url-route">
          <span>POST /url</span>
          <span aria-hidden="true">↓</span>
        </div>
        <div className="short-result">
          <code>/a1b2c3d4</code>
          <span>8 characters</span>
        </div>
        <div className="url-analytics">
          <span>GET /url/analytics/:shortId</span>
          <div>
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>
          <small>Visit history</small>
        </div>
      </div>
    </div>
  );
}

function PasswordPreview() {
  return (
    <div className="mock-window password-window">
      <strong>Password generator</strong>
      <div className="short-result">
        <code>••••••••••••••••</code>
        <span>Copy</span>
      </div>
      <small>Length · Numbers · Characters</small>
    </div>
  );
}

const projectPreviews = {
  chat: ChatPreview,
  doc: DocPreview,
  shop: ShopPreview,
  finance: FinancePreview,
  url: UrlPreview,
  password: PasswordPreview,
};

function Preview({ project }: { project: Project }) {
  const Visual = projectPreviews[project.previewKind];
  return (
    <div
      className={`project-art ${project.previewKind}-art`}
      aria-hidden="true"
      onPointerMove={moveSurface}
      onPointerLeave={resetSurface}
    >
      {project.previewImage ? (
        <>
          <div
            className={`project-screenshot-frame ${project.previewImage === "/projects/password-generator.png" ? "password-repository-crop" : ""}`}
          >
            <Image
              src={project.previewImage}
              alt={`${project.name} project screenshot`}
              fill
              sizes="(max-width: 800px) 100vw, 70vw"
              className="project-screenshot"
            />
          </div>
          <span className="preview-note">Repository screenshot</span>
        </>
      ) : (
        <>
          <Visual />
          <span className="preview-note">Concept preview</span>
        </>
      )}
    </div>
  );
}

function ProjectDetails({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (project && !element.open) element.showModal();
    if (!project && element.open) element.close();
  }, [project]);
  return (
    <dialog
      ref={dialog}
      className="case-dialog"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      aria-labelledby="case-title"
    >
      {project && (
        <div className="case-content">
          <button
            className="close-case"
            onClick={() => dialog.current?.close()}
            aria-label="Close project"
          >
            ×
          </button>
          <Preview project={project} />
          <div className="case-copy">
            <p className="subtle">{project.type}</p>
            <h2 id="case-title">{project.name}</h2>
            <p>{project.summary}</p>
            <h3>How it works</h3>
            <ul>
              {project.details.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
            <div className="technology-list">
              {project.stack.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
            {project.caseStudy ? (
              <p className="case-narrative">{project.caseStudy}</p>
            ) : (
              <p className="placeholder-text">
                Case study placeholder — add the problem, design decisions,
                screenshots and results here.
              </p>
            )}
            <div className="action-row">
              <a
                className="pill primary"
                target="_blank"
                rel="noreferrer"
                href={project.github}
              >
                View source <Arrow diagonal />
              </a>
              {"live" in project && (
                <a
                  className="pill outline"
                  target="_blank"
                  rel="noreferrer"
                  href={project.live}
                >
                  Live demo <Arrow diagonal />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}

export default function Portfolio({ aboutSection, educationSection, experienceSection, footer }: { aboutSection: ReactNode; educationSection: ReactNode; experienceSection: ReactNode; footer: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState("All");
  const [projectView, setProjectView] = useState<"gallery" | "list">("gallery");
  const [project, setProject] = useState<Project | null>(null);
  const [copied, setCopied] = useState(false);
  const [activeSkill, setActiveSkill] = useState(0);
  const activeSection = usePortfolioMotion();
  const opener = useRef<HTMLButtonElement | null>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2500);
    return () => window.clearTimeout(timer);
  }, [copied]);
  useEffect(() => {
    if (!open) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }
  function closeProject() {
    setProject(null);
    opener.current?.focus();
  }
  const filtered = projects.filter(
    (item) => filter === "All" || item.category === filter,
  );

  return (
    <>
      <a href="#main" className="skip-link" onClick={() => document.getElementById("main")?.focus({ preventScroll: true })}>
        Skip to content
      </a>
      <header className="topbar">
        <div className="reading-progress" aria-hidden="true">
          <span />
        </div>
        <div className="topbar-inner">
          <a href="#home" className="brand" aria-label={`${personal.name} home`}>
            {personal.name}
          </a>
          <button
            type="button"
            className="menu-toggle"
            ref={menuButton}
            aria-expanded={open}
            aria-controls="nav"
            onClick={() => setOpen(!open)}
          >
            {open ? "Close" : "Menu"}
            <span aria-hidden="true">{open ? "×" : "☰"}</span>
          </button>
          <nav
            id="nav"
            className={open ? "navigation open" : "navigation"}
            aria-label="Main navigation"
          >
            {navigation.map(([name, id]) => (
              <a
                href={`#${id}`}
                key={id}
                aria-current={activeSection === id ? "location" : undefined}
                onClick={() => {
                  setOpen(false);
                  document.getElementById(id)?.focus({ preventScroll: true });
                }}
              >
                {name}
              </a>
            ))}
          </nav>
          <div className="topbar-actions">
            <ThemeToggle />
            <a href="#contact" className="top-contact">
              Let’s talk <Arrow diagonal />
            </a>
          </div>
        </div>
      </header>
      <main id="main" tabIndex={-1}>
        <section id="home" className="hero section-wrap" tabIndex={-1}>
          <div className="hero-message">
            <div className="hero-identity">
              <span className="identity-dot" aria-hidden="true" />
              Hello, I&apos;m {personal.name} <span className="hero-place">· Based in {personal.location}</span>
            </div>
            <h1 className="ts-title">
              <span className="hero-line">
                <span>{givenName} <span className="hero-name-accent">{surname.join(" ")}</span></span>
              </span>
              <span className="hero-line">
                <HeroRoleTitle />
              </span>
            </h1>
            <p>I&apos;m a software developer working across full-stack applications, distributed systems, and applied AI.</p>
            <div className="action-row">
              <a href="#projects" className="pill primary ts-button">Explore my work <Arrow diagonal /></a>
              <a className="pill outline" href="/resume.pdf" download>Download résumé <span aria-hidden="true">↓</span></a>
            </div>
            <HeroConnections />
          </div>
          <AvatarSurface className="hero-portrait">
            <HeroAtmosphere />
            <div className="hero-portrait-inner">
              <Image
                src={personal.portrait ?? "/ashutosh-hero-avatar.webp"}
                alt={personal.portrait ? personal.name : "Illustrated avatar of Ashutosh Mishra"}
                width={800}
                height={800}
                sizes="(max-width: 700px) 76vw, (max-width: 1000px) 40vw, 420px"
                loading="eager"
                fetchPriority="high"
                className="hero-portrait-image"
              />
            </div>
            <HeroTechnologyBadges onSelect={(name) => {
              const index = skills.findIndex((skill) => skill.items.includes(name));
              if (index !== -1) setActiveSkill(index);
              document.getElementById("skills")?.focus({ preventScroll: true });
            }} />
          </AvatarSurface>
          <a className="hero-scroll" href="#projects">Scroll to selected work <span aria-hidden="true">↓</span></a>
        </section>
        <section id="projects" className="work-section section-wrap" tabIndex={-1}>
          <div className="section-heading">
            <div>
              <h2>
                Selected work
              </h2>
              <p>Applications, backend systems and tools from my GitHub.</p>
            </div>
            <div className="project-tools">
              <div className="filters" role="group" aria-label="Filter projects">
                {projectFilters.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => {
                      if (filter !== item)
                        animateProjectFilter(() => setFilter(item));
                    }}
                    aria-pressed={filter === item}
                  >
                    {item}
                  </button>
                ))}
              </div>
              <div className="project-view-controls">
                <span role="status">
                  {filtered.length} {filtered.length === 1 ? "project" : "projects"}
                </span>
                <div className="project-view-switch" role="group" aria-label="Project view">
                  {(["gallery", "list"] as const).map((view) => (
                    <button
                      type="button"
                      key={view}
                      aria-pressed={projectView === view}
                      onClick={() => {
                        if (projectView !== view)
                          animateProjectFilter(() => setProjectView(view));
                      }}
                    >
                      {view === "gallery" ? "Gallery" : "List"}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="work-grid" data-view={projectView}>
            {filtered.map((item, index) => (
              <article
                className={`work-item ${item.previewKind === "chat" ? "work-featured" : ""} ${filter === "All" && item.previewKind === "finance" ? "work-wide" : ""}`}
                key={item.name}
                style={{ "--project-delay": `${(index % 2) * 75}ms` } as CSSProperties}
              >
                <button
                  type="button"
                  className="work-button"
                  onClick={(event) => {
                    opener.current = event.currentTarget;
                    setProject(item);
                  }}
                  aria-haspopup="dialog"
                >
                  <Preview project={item} />
                  <div className="work-caption">
                    <div>
                      <span>{item.type}</span>
                      <h3>{item.name}</h3>
                      <p>{item.summary}</p>
                      <div className="project-fact">
                        <strong>{item.metric}</strong>
                        <span>{item.metricLabel}</span>
                      </div>
                      <div className="project-stack" aria-label="Selected technologies">
                        {item.stack.slice(0, 4).map((technology) => (
                          <span key={technology}>{technology}</span>
                        ))}
                      </div>
                    </div>
                    <span className="project-arrow">
                      <Arrow diagonal />
                    </span>
                  </div>
                </button>
                <a
                  className="project-source text-link"
                  href={item.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`GitHub repository for ${item.name}`}
                >
                  GitHub <Arrow diagonal />
                </a>
              </article>
            ))}
          </div>
          <div className="work-footer">
            <span>More experiments, prototypes and code live on GitHub.</span>
            <a
              href={profiles.GitHub}
              target="_blank"
              rel="noreferrer"
              className="text-link"
            >
              Explore GitHub <Arrow diagonal />
            </a>
          </div>
        </section>
        {aboutSection}
        <section id="skills" className="section-wrap skill-section" tabIndex={-1}>
          <div className="section-heading">
            <div>
              <h2>
                Technical toolkit
              </h2>
              <p>Tools for turning an idea into something real.</p>
            </div>
          </div>
          <div className="skill-explorer">
            <div
              role="group"
              aria-label="Skill categories"
              className="skill-navigation"
            >
              {skills.map((skill, index) => (
                <button
                  type="button"
                  key={skill.name}
                  aria-pressed={activeSkill === index}
                  onClick={() => setActiveSkill(index)}
                >
                  {skill.name}
                  <span aria-hidden="true">
                    {activeSkill === index ? "↗" : "→"}
                  </span>
                </button>
              ))}
            </div>
            <span className="sr-only" role="status">{skills[activeSkill].name}: {skills[activeSkill].items.join(", ")}</span>
            <div className="skill-display" key={activeSkill}>
              <span>{skills[activeSkill].name}</span>
              <div className="skill-tiles">
                {skills[activeSkill].items.map((item, index) => (
                  <div
                    key={item}
                    style={{ "--delay": `${index * 45}ms` } as CSSProperties}
                  >
                    <span className="tech-symbol" aria-hidden="true">
                      {item.replace(/[^a-zA-Z+]/g, "").slice(0, 2)}
                    </span>
                    <strong>{item}</strong>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
        <section id="approach" className="approach-section section-wrap">
          <div className="section-heading"><div><h2>From interface to infrastructure.</h2><p>Three perspectives on how I build software.</p></div></div>
          <div className="approach-list">
            <article><h3>Make it usable.</h3><p>Responsive interfaces, clear feedback and practical interaction patterns.</p><a className="text-link" href="#projects" onClick={() => setFilter("Full stack")}>Full-stack work <Arrow diagonal /></a></article>
            <article><h3>Make it reliable.</h3><p>Separate responsibilities, validate inputs and build predictable APIs.</p><a className="text-link" href="#projects" onClick={() => setFilter("Backend")}>Backend work <Arrow diagonal /></a></article>
            <article><h3>Make it useful.</h3><p>Explore retrieval, language models and tools that solve concrete problems.</p><a className="text-link" href="#projects" onClick={() => setFilter("AI / ML")}>AI projects <Arrow diagonal /></a></article>
          </div>
        </section>
        {educationSection}
        {experienceSection}
        <section className="highlights section-wrap">
          <div>
            <h2>
              Always
              <br /> learning<span>.</span>
            </h2>
            <p>Curiosity carries beyond projects.</p>
          </div>
          <div className="highlight-facts">
            <div>
              <AnimatedMetric value={codingStats.problemsSolved} suffix="+" />
              <span>Algorithm problems solved</span>
            </div>
            <div>
              <AnimatedMetric value={codingStats.peakLeetCodeRating} />
              <span>Peak LeetCode rating</span>
            </div>
            <a
              href={profiles.LeetCode}
              target="_blank"
              rel="noreferrer"
              className="text-link"
            >
              View coding profile <Arrow diagonal />
            </a>
          </div>
        </section>
        <section id="contact" className="contact-section" tabIndex={-1}>
          <div className="section-wrap contact-inner">
            <div className="contact-info">
              <span className="section-label">Have something in mind?</span>
              <h2>
                Let’s make
                <br /> something<span>.</span>
              </h2>
              <p>
                Open to interesting ideas, meaningful work and new
                conversations.
              </p>
              <div className="action-row">
                <a href={`mailto:${email}`} className="pill primary">
                  Email directly <Arrow diagonal />
                </a>
                <button
                  type="button"
                  className="pill outline"
                  onClick={copyEmail}
                >
                  {copied ? "Copied ✓" : "Copy email"}
                </button>
                <span className="sr-only" role="status">
                  {copied ? "Email copied to clipboard" : ""}
                </span>
              </div>
              <div className="contact-socials">
                <a href={`mailto:${email}`}>
                  {email}
                  <Arrow diagonal />
                </a>
                {Object.entries(profiles).map(([name, url]) => (
                  <a href={url} target="_blank" rel="noreferrer" key={name}>
                    {name}
                    <Arrow diagonal />
                  </a>
                ))}
              </div>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>
      {footer}
      <ProjectDetails project={project} onClose={closeProject} />
    </>
  );
}
