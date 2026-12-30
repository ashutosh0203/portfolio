import type { CSSProperties } from "react";

// Fixed positions keep the server and client render identical.
const particles = [
  { x: 12, y: 9, size: 2, delay: -2, duration: 8 },
  { x: 31, y: 12, size: 3, delay: -5, duration: 10 },
  { x: 72, y: 7, size: 3, delay: -1, duration: 9 },
  { x: 89, y: 22, size: 2, delay: -4, duration: 7 },
  { x: 23, y: 30, size: 3, delay: -3, duration: 9 },
  { x: 8, y: 39, size: 4, delay: -6, duration: 11 },
  { x: 87, y: 39, size: 4, delay: -2, duration: 10 },
  { x: 96, y: 49, size: 2, delay: -1, duration: 8 },
  { x: 19, y: 52, size: 2, delay: -7, duration: 11 },
  { x: 77, y: 55, size: 3, delay: -5, duration: 8 },
  { x: 6, y: 80, size: 2, delay: -4, duration: 10 },
  { x: 29, y: 83, size: 3, delay: -6, duration: 9 },
  { x: 90, y: 86, size: 3, delay: -3, duration: 11 },
  { x: 67, y: 91, size: 2, delay: -5, duration: 7 },
];

export default function HeroAtmosphere() {
  return (
    <div className="hero-atmosphere" aria-hidden="true">
      {particles.map(({ x, y, size, delay, duration }) => (
        <span
          key={`${x}-${y}`}
          className="hero-particle"
          style={{
            "--particle-x": `${x}%`,
            "--particle-y": `${y}%`,
            "--particle-size": `${size}px`,
            "--particle-delay": `${delay}s`,
            "--particle-duration": `${duration}s`,
          } as CSSProperties}
        />
      ))}
    </div>
  );
}
