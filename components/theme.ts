export const themeStorageKey = "portfolio-theme";

// Run before the first paint so a saved dark theme does not flash the light palette.
export const themeBootstrap = `(() => {
  let saved;
  try { saved = localStorage.getItem(${JSON.stringify(themeStorageKey)}); } catch {}
  const dark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  document.documentElement.dataset.theme = saved === 'light' || saved === 'dark' ? saved : dark ? 'dark' : 'light';
})();`;
