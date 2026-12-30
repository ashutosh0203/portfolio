import Image from "next/image";
import AvatarSurface from "./AvatarSurface";
import AnimatedMetric from "./AnimatedMetric";
import { personal, experience, email, projects, skills, codingStats, type ExperienceEntry } from "./data";

export function AboutSection() {
  const statistics = [
    { value: projects.length, label: "Featured projects" },
    { value: codingStats.problemsSolved, suffix: "+", label: "Problems solved" },
    { value: codingStats.peakLeetCodeRating, label: "Peak LeetCode rating" },
    { value: skills.length, label: "Skill categories" },
  ];

  return (
    <section id="about" className="about-section" tabIndex={-1}>
      <div className="section-wrap about-inner">
        <AvatarSurface className="portrait-placeholder">
          {personal.portrait ? (
            <Image
              src={personal.portrait}
              fill
              alt={personal.name}
              sizes="(max-width: 800px) 100vw, 35vw"
            />
          ) : (
            <Image
              className="portrait-avatar"
              src="/ashutosh-developer-avatar.webp"
              width={512}
              height={512}
              alt="Illustrated avatar of Ashutosh Mishra"
              sizes="(max-width: 800px) 230px, 300px"
            />
          )}
        </AvatarSurface>
        <div className="about-copy">
          <span className="section-label">About me</span>
          <h2>
            Hey, I’m
            <br /> Ashutosh<span>.</span>
          </h2>
          <p className="about-lead">{personal.about}</p>
          <p>{personal.currently}</p>
          <div className="about-stats" role="group" aria-label="Portfolio statistics">
            {statistics.map(({ value, suffix, label }) => (
              <div className="about-stat" key={label}>
                <AnimatedMetric value={value} suffix={suffix} />
                <span className="about-stat-label">{label}</span>
              </div>
            ))}
          </div>
          <a className="text-link" href="#contact">
            Get in touch <span aria-hidden="true">→</span>
          </a>
        </div>
        <dl className="about-details" aria-label="Personal information">
          <div className="about-detail">
            <dt>Name</dt>
            <dd>{personal.name}</dd>
          </div>
          <div className="about-detail">
            <dt>Location</dt>
            <dd>{personal.location}</dd>
          </div>
          <div className="about-detail">
            <dt>Background</dt>
            <dd>{personal.background}</dd>
          </div>
          <div className="about-detail">
            <dt>Availability</dt>
            <dd className="about-detail-availability"><span aria-hidden="true" />{personal.availability}</dd>
          </div>
          <div className="about-detail about-detail-email">
            <dt>Email</dt>
            <dd><a href={`mailto:${email}`}>{email} <span aria-hidden="true">↗</span></a></dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

export function EducationSection() {
  return (
    <section id="education" className="experience-section section-wrap" tabIndex={-1}>
      <div className="section-heading">
        <div>
          <h2>Education</h2>
          <p>My academic background.</p>
        </div>
        <a href="/resume.pdf" download className="text-link">
          Full résumé <span aria-hidden="true">↓</span>
        </a>
      </div>
      <div className="timeline">
        <article>
          <div className="timeline-marker" />
          <span>2022 — 2026</span>
          <div>
            <h3>Indian Institute of Information Technology, Design and Manufacturing, Kurnool</h3>
            <p>B.Tech, Computer Science & Engineering</p>
          </div>
        </article>
      </div>
    </section>
  );
}

function ExperienceGroup({ title, entries }: { title: string; entries: ExperienceEntry[] }) {
  return (
    <div className="experience-group">
      <h3 className="experience-group-title">{title}</h3>
      {entries.length > 0 ? (
        <div className="timeline experience-timeline">
          {entries.map((item) => (
            <article key={item.organization}>
              <div className="timeline-marker" aria-hidden="true" />
              <div>
                {item.period && <p className="experience-period">{item.period}</p>}
                <h4>{item.organization}</h4>
                <strong>{item.title}</strong>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <p className="experience-empty">No experience listed yet.</p>
      )}
    </div>
  );
}

export function ExperienceSection() {
  return (
    <section id="experience" className="experience-section section-wrap" tabIndex={-1}>
      <div className="section-heading">
        <div>
          <h2>Experience</h2>
          <p>Building, leading and working with people.</p>
        </div>
      </div>
      <ExperienceGroup title="Technical" entries={experience.technical} />
      <ExperienceGroup title="Non-technical" entries={experience.nonTechnical} />
    </section>
  );
}

export function PortfolioFooter() {
  return (
    <footer className="footer section-wrap">
      <span>© 2026 {personal.name}</span>
      <span>Designed with curiosity.</span>
      <a href="#home">Back to top ↑</a>
    </footer>
  );
}
