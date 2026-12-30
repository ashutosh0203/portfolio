# Ashutosh Mishra | Software Developer

[**View live portfolio**](https://ashutoshmishradev.vercel.app/) · [Résumé](https://ashutoshmishradev.vercel.app/resume.pdf) · [LinkedIn](https://www.linkedin.com/in/ashutosh-mishra-500003247/) · [GitHub](https://github.com/ashutosh0203)

My personal developer portfolio showcases my work in full-stack development, distributed systems, backend engineering, and applied AI. It is built with Next.js, React, and TypeScript and deployed on Vercel.

## Featured projects

| Project | Overview |
| --- | --- |
| [ChatApp](https://github.com/ashutosh0203/ChatApp) | Real-time messaging platform with User, Chat, and Mail microservices. |
| [DocSpeak](https://github.com/ashutosh0203/DocSpeak) | Voice-enabled document Q&A using retrieval-augmented generation and semantic search. |
| [QuickMart](https://github.com/ashutosh0203/QuickMart) | E-commerce platform with product discovery, checkout, and an admin dashboard. |
| [Finance Dashboard Backend](https://github.com/ashutosh0203/financial-dashboard-backend) | Role-based finance API with dashboard analytics. |
| [URL Shortener](https://github.com/ashutosh0203/URL_Shortner) | REST API for short links and click analytics. |
| [Password Generator](https://github.com/ashutosh0203/PasswordGenerator) | Responsive React utility with customizable passwords and clipboard copying. |

## Portfolio features

- Responsive layouts, animated hero and section transitions, and interactive project previews.
- Light and dark themes with a persistent preference and reduced-motion support.
- Project filtering, skill categories, education, experience, and downloadable résumé.
- Validated contact form with server-side SMTP email delivery.
- Canonical URLs, XML sitemap, and Open Graph metadata for search and sharing.

## Technology stack

- **Frontend** — Next.js App Router, React, TypeScript, and CSS.
- **Backend** — Next.js route handlers and Nodemailer.
- **Deployment** — Vercel with automatic deployments from `main`.
- **Code quality** — ESLint and TypeScript.

## Run locally

```sh
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Use `npm run lint` to check code quality and `npm run build` to validate the production build.

For contact form delivery, copy `.env.example` to `.env.local` and configure `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`, and `CONTACT_TO_EMAIL`. Gmail requires an app password for SMTP authentication. Keep credentials in local or production environment variables. Set `SITE_URL` to `https://ashutoshmishradev.vercel.app` for production SEO metadata.

To personalize the site, edit `components/data.ts` for profile information, projects, and experience. Set a project's `previewImage` and `caseStudy` to update its preview and details, and replace `public/resume.pdf` when the résumé changes.

## Project structure

| Path | Purpose |
| --- | --- |
| `app/` | App Router, global styles, SEO routes, and contact API. |
| `components/` | Portfolio sections, interactive components, animations, and editable content in `data.ts`. |
| `lib/` | Contact validation and site configuration. |
| `public/` | Avatars, fonts, project images, résumé, and social preview. |

See [DESIGN.md](DESIGN.md) for the visual system and [AGENTS.md](AGENTS.md) for contributor guidelines.
