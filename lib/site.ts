/** The public deployment origin is configured at build time. */
export function getSiteUrl(): URL | undefined {
  const configured = process.env.SITE_URL?.trim() || process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (!configured) return undefined;
  try {
    const url = new URL(configured.includes("://") ? configured : `https://${configured}`);
    if (!["https:", "http:"].includes(url.protocol) || /^(localhost|127\.0\.0\.1|\[::1\])$/.test(url.hostname)) return undefined;
    return new URL(url.origin);
  } catch {
    return undefined;
  }
}

export const siteTitle = "Ashutosh Mishra | Software Developer";
export const siteDescription = "Explore Ashutosh Mishra's software engineering portfolio, including full-stack applications, distributed systems, applied AI projects, technical skills and experience.";
