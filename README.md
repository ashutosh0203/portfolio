# Ashutosh Mishra — Portfolio

A responsive Next.js and TypeScript portfolio with custom CSS animations, interactive work previews, and editable personal content.

## Run locally

```sh
npm install
npm run dev
```

Open http://localhost:3000. Run `npm run lint` and `npm run build` to validate changes.

## Personalize the content

Edit `components/data.ts` to update the headline, biography, skills, project descriptions, social links, and experience.

- Replace `personal.portrait` with a path such as `/portrait.jpg` after adding the image to `public/`.
- For each project, set `previewImage` to a screenshot path such as `/chatapp.jpg` to replace its illustrative preview. Set `caseStudy` to the actual story and results of the project.
- Update the experience dates and remove or replace the placeholder role when you have the information.
- Replace `public/resume.pdf` with your latest résumé.

The layout is in `components/Portfolio.tsx` and `components/PortfolioStaticSections.tsx`. Follow `DESIGN.md` for styling. `app/nexus.css` defines the design tokens and `app/reference.css` contains the reference-inspired visual treatment. Scroll and interaction animations are in `app/motion.css` and `components/usePortfolioMotion.ts`. The navigation theme toggle remembers the visitor’s preference.


## Search and social sharing

Set `SITE_URL` in the production environment to your actual public site origin before building. On Vercel, the production project URL is also supported. This enables canonical URLs, the sitemap, and the social share image. A local build omits public URLs until a deployment origin is configured.

## Contact form email delivery

The contact form posts to `/api/contact`, validates the submission on the server, and sends a plain-text email through SMTP with the visitor’s address as Reply-To.

1. Copy `.env.example` to `.env.local`.
2. Enter your SMTP provider’s host, port, credentials, and authorized sender address. For Gmail, use your SMTP-enabled account and its app password as `SMTP_PASS`.
3. Set `CONTACT_TO_EMAIL` to the inbox receiving the contact messages and restart the application. The same environment variables are needed in production.

Keep the SMTP credentials server-side. The form returns a delivery-unavailable message if SMTP is missing, and preserves the visitor’s inputs if sending fails.
