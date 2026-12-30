"use client";

import { useSyncExternalStore } from "react";
import { themeStorageKey } from "./theme";

type Theme = "light" | "dark";
const changeEvent = "portfolio-theme-change";
const systemQuery = "(prefers-color-scheme: dark)";
let sessionPreference: Theme | null = null;

function storedTheme(): Theme | null {
  if (sessionPreference) return sessionPreference;
  try {
    const value = localStorage.getItem(themeStorageKey);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return sessionPreference;
  }
}

function systemTheme(): Theme {
  return window.matchMedia(systemQuery).matches ? "dark" : "light";
}

function getTheme(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  window.dispatchEvent(new Event(changeEvent));
}

function subscribe(listener: () => void) {
  const preference = window.matchMedia(systemQuery);
  const onSystemChange = () => {
    if (!storedTheme()) applyTheme(systemTheme());
  };
  const onStorage = (event: StorageEvent) => {
    if (event.key === themeStorageKey || event.key === null) {
      sessionPreference = null;
      applyTheme(storedTheme() ?? systemTheme());
    }
  };
  window.addEventListener(changeEvent, listener);
  window.addEventListener("storage", onStorage);
  preference.addEventListener("change", onSystemChange);
  return () => {
    window.removeEventListener(changeEvent, listener);
    window.removeEventListener("storage", onStorage);
    preference.removeEventListener("change", onSystemChange);
  };
}

function toggleTheme() {
  const next = getTheme() === "dark" ? "light" : "dark";
  try {
    localStorage.setItem(themeStorageKey, next);
    sessionPreference = null;
  } catch {
    sessionPreference = next;
    // Keep the choice for this tab when storage is unavailable.
  }
  applyTheme(next);
}

export default function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getTheme, () => "light");

  return (
    <button
      type="button"
      className="theme-toggle"
      aria-label="Dark mode"
      aria-pressed={theme === "dark"}
      title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      onClick={toggleTheme}
    >
      <span className="theme-thumb" aria-hidden="true" />
      <span className="theme-symbol light-symbol" aria-hidden="true">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4" />
        </svg>
      </span>
      <span className="theme-symbol dark-symbol" aria-hidden="true">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M20.5 14.5A8.7 8.7 0 0 1 9.5 3.5a8.7 8.7 0 1 0 11 11Z" />
        </svg>
      </span>
    </button>
  );
}
