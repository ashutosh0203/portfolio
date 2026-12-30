# Repository Guidelines

## Agent Instructions

Whatever action you can do yourself, please do yourself. This includes starting apps, running commands, and verifying results. Complete available implementation and validation steps before handing work back to the user.

## UI Design & Motion

Read `DESIGN.md` before making any UI change. Treat it as the source of truth for colors, typography, surfaces, borders, component styling, and visual direction. Apply its design system consistently across light and dark modes.

Preserve the existing page structure, section order, layouts, responsive behavior, animations, and interactive effects unless the user explicitly requests a change to them. Verify visual changes in the running application across desktop and mobile viewports.

## Project Structure & Module Organization

This repository is a planned React.js and Next.js portfolio. Use the Next.js App Router and organize the application as follows:

- `app/` for routes, layouts, and global styles.
- `components/` for reusable interface elements and portfolio sections.
- `public/` for images, icons, and other static assets.
- `tests/` for automated tests when a test framework is introduced.

Keep About Me, Skills, Projects, Experience, and Contact modular. Maintain a clean, modern, responsive interface with smooth, accessible animations.

## Build, Test, and Development Commands

Once the Next.js application is initialized, use the following npm commands:

- `npm install` installs dependencies.
- `npm run dev` starts the local development server.
- `npm run build` compiles the production application.
- `npm start` serves the production build.
- `npm run lint` checks code quality once the lint script is configured.

## Coding Style & Naming Conventions

Use functional React components, two-space indentation, and descriptive names. Name components in PascalCase (`ProjectCard`), functions and variables in camelCase, and route folders in lowercase. Prefer TypeScript for new application code. Follow the configured ESLint and formatting rules once available. Use client components for browser-dependent interactions.

## Testing Guidelines

A testing framework and coverage target have yet to be established. Use `*.test.tsx` for component tests once testing is configured. Verify navigation, responsive layouts, keyboard accessibility, reduced-motion behavior, and contact interactions. Run the production build and applicable checks before completing changes.

## Commit & Pull Request Guidelines

Git history is not yet available. Use concise, imperative commit messages such as `Add responsive project cards`. Pull requests should summarize changes, describe verification, link relevant issues, and include screenshots for visual changes. Keep credentials and environment-specific secrets out of source control.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
