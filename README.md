# Chay SengHap — Developer Portfolio

A responsive, dark, indigo-accented full-stack developer portfolio built with React, Vite, Tailwind CSS v3, Framer Motion, and Lucide React.

## Requirements

- Node.js 18+ (a current LTS release is recommended)
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

## Personalize before publishing

1. Open `src/data/projects.js`.
2. Replace the example project names and descriptions with your real projects.
3. Add verified repository and live-demo URLs.
4. Add your public email, GitHub URL, and LinkedIn URL to `profile`.
5. Review the skills and focus areas in `src/components/BentoGrid.jsx` so they accurately represent your experience.
6. Replace the CSS-style project preview in `ProjectCard.jsx` with actual screenshots if you have them.

The project cards intentionally do not fabricate achievements, analytics, project links, or contact details. The terminal is a simulated UI and does not execute system commands.

## Structure

```text
src/
  components/   Navbar, Hero, BentoGrid, ProjectCard, TerminalCard, Footer
  data/         Portfolio profile and project content
  utils/        Reusable Framer Motion variants
  App.jsx       Main page composition
  main.jsx      Vite entry point
  index.css     Tailwind directives and global styles
```

## Stack note

This starter uses Tailwind CSS v3 configuration (`tailwind.config.js` and `postcss.config.js`) to match the requested setup.
# Senghab-portfolio
