import type { ReactNode } from "react";
import { email, personal, profiles } from "./data";

const connections: { name: string; href: string; icon: ReactNode }[] = [
  {
    name: "GitHub",
    href: profiles.GitHub,
    icon: <path fill="currentColor" d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.86c-2.78.6-3.36-1.18-3.36-1.18-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.56 9.56 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65a3.86 3.86 0 0 1 1.03 2.68c0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />,
  },
  {
    name: "LinkedIn",
    href: profiles.LinkedIn,
    icon: <path fill="currentColor" d="M5.2 3.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM3.5 9h3.4v11.5H3.5V9Zm5.7 0h3.3v1.6c.7-1.2 1.9-1.9 3.6-1.9 3.1 0 4.4 1.8 4.4 5.1v6.7h-3.4v-6c0-1.7-.5-2.8-2-2.8-1.8 0-2.5 1.2-2.5 3v5.8H9.2V9Z" />,
  },
  {
    name: "LeetCode",
    href: profiles.LeetCode,
    icon: (
      <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m14.5 3.5-8 8a4 4 0 0 0 0 5.7l2.8 2.8a4 4 0 0 0 5.7 0l2.6-2.6M6.3 11.8l3.8-3.7a4 4 0 0 1 5.7 0l2 2" />
        <path d="M12 14.1h9" />
      </g>
    ),
  },
  {
    name: "Email",
    href: `mailto:${email}`,
    icon: (
      <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m4 7 8 6 8-6" />
      </g>
    ),
  },
];

export default function HeroConnections() {
  return (
    <div className="hero-connections">
      <span className="hero-availability">
        <span className="hero-availability-dot" aria-hidden="true" />
        {personal.availability}
      </span>
      <div className="hero-profiles" role="group" aria-label="Social and contact links">
        {connections.map(({ name, href, icon }) => (
          <a
            key={name}
            href={href}
            aria-label={name}
            title={name}
            target={name === "Email" ? undefined : "_blank"}
            rel={name === "Email" ? undefined : "noreferrer"}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">{icon}</svg>
          </a>
        ))}
      </div>
    </div>
  );
}
