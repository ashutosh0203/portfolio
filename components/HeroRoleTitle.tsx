"use client";

import { useEffect, useState } from "react";
import { personal } from "./data";

const roles = [personal.role, ...personal.roleAlternatives];

export default function HeroRoleTitle() {
  const [text, setText] = useState(roles[0]);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let roleIndex = 0;
    let characterCount = roles[0].length;
    let deleting = true;
    let timer: number;

    function advance() {
      const role = roles[roleIndex];
      characterCount += deleting ? -1 : 1;
      setText(role.slice(0, characterCount));

      if (deleting && characterCount === 0) {
        roleIndex = (roleIndex + 1) % roles.length;
        deleting = false;
        timer = window.setTimeout(advance, 250);
      } else if (!deleting && characterCount === role.length) {
        deleting = true;
        timer = window.setTimeout(advance, 2400);
      } else {
        timer = window.setTimeout(advance, deleting ? 42 : 85);
      }
    }

    function reset() {
      window.clearTimeout(timer);
      roleIndex = 0;
      characterCount = roles[0].length;
      deleting = true;
      setText(roles[0]);
      if (!preference.matches && !document.hidden) {
        timer = window.setTimeout(advance, 2600);
      }
    }

    if (!preference.matches && !document.hidden) {
      timer = window.setTimeout(advance, 2600);
    }
    preference.addEventListener("change", reset);
    document.addEventListener("visibilitychange", reset);
    return () => {
      window.clearTimeout(timer);
      preference.removeEventListener("change", reset);
      document.removeEventListener("visibilitychange", reset);
    };
  }, []);

  return (
    <span className="hero-role-line">
      <span className="sr-only">{personal.role}</span>
      <span className="hero-typed-role" aria-hidden="true">
        {text}<span className="hero-role-cursor" />
      </span>
    </span>
  );
}
