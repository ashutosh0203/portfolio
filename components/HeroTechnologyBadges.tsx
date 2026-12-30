import type { ReactNode } from "react";

const technologies: { name: string; icon: ReactNode }[] = [
  {
    name: "Node.js",
    icon: (
      <>
        <path d="M12 2 21 7v10l-9 5-9-5V7Z" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <text x="12" y="15" fontSize="8.5" fontWeight="700" textAnchor="middle" fill="currentColor">JS</text>
      </>
    ),
  },
  {
    name: "React.js",
    icon: (
      <>
        <g fill="none" stroke="currentColor" strokeWidth="1.4">
          <ellipse cx="12" cy="12" rx="10" ry="4" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
        </g>
        <circle cx="12" cy="12" r="2" fill="currentColor" />
      </>
    ),
  },
  {
    name: "TypeScript",
    icon: (
      <>
        <rect x="2" y="2" width="20" height="20" rx="2" fill="currentColor" />
        <path d="M5 10h8v2H10v7H8v-7H5Zm14 2c-.6-.4-1.1-.5-1.8-.5-.8 0-1.2.3-1.2.7 0 1.2 4 .7 4 3.6 0 1.8-1.4 3-3.5 3-1.3 0-2.3-.4-3.1-1l.9-1.6c.7.5 1.5.8 2.2.8.9 0 1.3-.3 1.3-.8 0-1.1-4-.8-4-3.6 0-1.7 1.3-2.9 3.4-2.9 1 0 1.8.2 2.6.7Z" fill="var(--hero-tech-icon-contrast, #fff)" />
      </>
    ),
  },
  {
    name: "MongoDB",
    icon: (
      <>
        <path d="M12 1c.7 3.6 6 7.2 6 12 0 3.8-2.2 6.4-6 8-3.8-1.6-6-4.2-6-8 0-4.8 5.3-8.4 6-12Z" fill="currentColor" />
        <path d="M12 9v14" stroke="var(--hero-tech-icon-contrast, #fff)" strokeWidth="1.2" strokeLinecap="round" />
      </>
    ),
  },
];

export default function HeroTechnologyBadges({ onSelect }: { onSelect: (name: string) => void }) {
  return (
    <div className="hero-tech-badges" role="group" aria-label="Explore featured technologies">
      {technologies.map(({ name, icon }) => (
        <a
          key={name}
          href="#skills"
          className="hero-tech-badge"
          aria-label={`Explore ${name} skills`}
          title={`Explore ${name} skills`}
          onClick={() => onSelect(name)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">{icon}</svg>
          <span>{name}</span>
        </a>
      ))}
    </div>
  );
}
