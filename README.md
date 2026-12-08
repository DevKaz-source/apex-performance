[Português](README.pt-BR.md)

# Apex Performance

A premium, responsive commercial website for a fictional automotive detailing company, built as a portfolio project to demonstrate end-to-end web delivery — from visual direction to implementation.

> **Concept project:** Apex Performance, its contact details, address, performance indicators, and testimonials are fictional and exist exclusively for portfolio demonstration purposes.

![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![ESLint](https://img.shields.io/badge/ESLint-configured-4B32C3?style=flat-square&logo=eslint&logoColor=white)

## Live demo

**[Visit Apex Performance →](https://apex-performance-ashen.vercel.app/)**

## Interface

[![Apex Performance desktop hero](./docs/screenshots/apex-desktop-hero.png)](https://apex-performance-ashen.vercel.app/)

### Desktop experience

![Apex Performance services section](./docs/screenshots/apex-desktop-services.png)

![Interactive before-and-after results comparison](./docs/screenshots/apex-desktop-results.png)

### Mobile experience

<p align="center">
  <img src="./docs/screenshots/apex-mobile-hero.png" alt="Apex Performance responsive hero" width="360">
  <img src="./docs/screenshots/apex-mobile-location.png" alt="Apex Performance location section on a mobile device" width="360">
</p>

## Project vision

The goal was to create a convincing digital presence for a premium automotive brand while avoiding the appearance of a generic template. The result combines editorial art direction, high-impact typography, strong contrast, and restrained interactions to communicate precision, technology, and exclusivity.

The project was also structured as a reusable foundation for future commercial websites targeting clinics, law firms, restaurants, barbershops, gyms, and other local businesses.

## Key features

- Responsive navigation bar with an accessible mobile menu
- Premium hero section with subtle entrance animation
- Services and company differentiators
- Interactive before-and-after comparison
- Four-step customer service process
- Demonstration testimonials clearly identified as fictional
- Accessible FAQ using native HTML elements
- Demonstration location with an embedded map
- Contact form with native validation and a local preview using sample selections only
- Floating WhatsApp shortcut
- Complete footer with navigation and concept-project disclaimer
- Metadata, favicon, visible focus states, and reduced-motion support
- Layout optimized for desktop, tablet, and mobile devices

## Tech stack

- **Next.js 16** — App Router, image optimization, and static generation
- **React** — interface composition and isolated interactive components
- **TypeScript** — type safety and maintainable code
- **Tailwind CSS 4** — visual system, responsive design, and design tokens
- **Lucide React** — lightweight and consistent icons
- **ESLint** — static analysis and code consistency

## Technical decisions

### Centralized content

Services, metrics, differentiators, process steps, testimonials, FAQ entries, and contact information are centralized in `src/config/site.ts`. This reduces repetition and makes the project easier to adapt to other business segments.

### Responsibility-based component architecture

Sections, layout components, shared elements, and interactive components are separated according to their responsibilities. Client-side components are used only where real interaction is required, such as the mobile menu, comparison slider, and contact form.

### Contact form without data storage

The contact form uses sample selections only. It renders a local preview without opening WhatsApp or collecting personal details. An explicit link may open the sample in WhatsApp with no recipient; nothing is sent by the site. The map is illustrative.

### Fictional company and search indexing

Because this is a conceptual case study, search engine indexing remains disabled. This prevents Apex Performance from being interpreted as a real business. For a real commercial project, this configuration would be updated and complemented with a custom domain, social metadata, and local SEO.

### Accessibility

- Semantic HTML
- Skip link to the main content
- Keyboard navigation
- Visible focus states
- Alternative text for images
- Labels associated with form controls
- Dynamic messages announced through `aria-live`
- Support for `prefers-reduced-motion`
- Keyboard-accessible comparison controls

## Project structure

```text
src/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── brand/
│   ├── forms/
│   ├── layout/
│   ├── sections/
│   └── shared/
└── config/
    └── site.ts
```

## Running locally

### Requirements

- Node.js 24 LTS (used in CI)
- npm

### Installation

```bash
git clone https://github.com/DevKaz-source/apex-performance.git
cd apex-performance
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available scripts

```bash
npm run dev
npm run lint
npm run build
npm run start
```

## Validation

The project was validated through:

- ESLint with no errors
- Successful TypeScript verification
- Successful production build
- Static prerendering of the main page
- Manual interaction testing on desktop and mobile devices

## Status

The visual and functional MVP is completed and deployed.

Next deliverables:

- Performance and accessibility audit
- GitHub social preview image
- Commercial case study and platform presentation copy

## Author

Developed by [DevKaz-source](https://github.com/DevKaz-source) as a professional portfolio project.

## Automated checks

Run `npm ci`, `npm run lint`, `npm run typecheck`, `npm run build`,
`npx playwright install chromium`, then `npm run test:e2e`. Chromium tests cover keyboard focus, mobile touch,
contact preview and fictional labels without calling third-party services.

[Technical validation results (Portuguese)](docs/validacao-tecnica.md)
