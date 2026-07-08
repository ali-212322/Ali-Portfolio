# Ali Almaghrabi — Portfolio

A premium, production-ready personal portfolio for **Ali Almaghrabi** — Electronics Engineer, Project Manager & Software Engineer.

Built with **React + TypeScript + Vite + Tailwind CSS + Framer Motion**, featuring dark/light mode, scroll-driven animations, glassmorphism, animated statistics, and full SEO / Open Graph metadata.

---

## ✨ Features

- ⚡️ Vite + React 18 + TypeScript
- 🎨 Tailwind CSS with a custom premium theme (slate / blue / emerald palette)
- 🌗 Dark & light mode (system-aware, persisted, no flash-of-theme)
- 🎬 Framer Motion section transitions, scroll reveals & micro-interactions
- 📊 Animated statistics counters
- 🧊 Glassmorphism cards
- 🧭 Sticky navbar with active-section scroll-spy + mobile menu
- ⬆️ Back-to-top button, preloader, smooth scrolling
- 📱 Mobile-first, fully responsive
- 🔍 SEO meta tags, Open Graph, Twitter cards, JSON-LD structured data
- ♿ Accessible: skip-link, focus rings, reduced-motion support
- 📄 Downloadable CV (placeholder included)

---

## 📁 Folder Structure

```
Ali-Portfolio/
├── index.html                  # SEO meta, OG tags, fonts, theme anti-flash
├── package.json
├── vite.config.ts              # Vite config + @ alias + manual chunks
├── tsconfig.json
├── tailwind.config.js          # Custom theme tokens & animations
├── postcss.config.js
├── vercel.json                 # Vercel SPA config
├── public/
│   ├── favicon.svg
│   ├── og-image.svg
│   ├── robots.txt
│   ├── site.webmanifest
│   └── Ali-Almaghrabi-CV.pdf   # ← replace with your real CV
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── index.css               # Tailwind layers + component utilities
    ├── types/index.ts          # Shared TypeScript interfaces
    ├── context/ThemeContext.tsx
    ├── hooks/useScrollSpy.ts
    ├── lib/
    │   ├── utils.ts            # cn() classname helper
    │   └── motion.ts           # Shared Framer Motion variants
    ├── data/                   # All real content (no lorem ipsum)
    │   ├── personal.ts
    │   ├── navigation.ts
    │   ├── stats.ts
    │   ├── about.ts
    │   ├── experience.ts
    │   ├── projects.ts
    │   ├── skills.ts
    │   ├── education.ts
    │   └── certifications.ts
    └── components/
        ├── ui/                 # Button, Section, SectionHeading, Badge, AnimatedCounter
        ├── layout/             # Navbar, Footer, ThemeToggle, BackToTop, Preloader
        └── sections/           # Hero, About, Experience, Projects, Skills, Education, Contact
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation
```bash
npm install
```

### Run (development)
```bash
npm run dev
```
Open http://localhost:5173

### Build (production)
```bash
npm run build
```
Outputs static files to `dist/`.

### Preview the production build
```bash
npm run preview
```

### Lint
```bash
npm run lint
```

---

## ✏️ Customizing Content

All content lives in `src/data/` — edit those files to update text, with **no component changes required**:

- **`personal.ts`** — name, titles, tagline, email, location, **LinkedIn / GitHub URLs**, CV path
- **`stats.ts`** — the four animated hero statistics
- **`about.ts`** — biography paragraphs + about timeline
- **`experience.ts`** — the four experience cards
- **`projects.ts`** — featured projects (add `links: { demo, repo }` to show buttons)
- **`skills.ts`** — skill categories & proficiency levels
- **`education.ts`** / **`certifications.ts`** — education & certs

> **Replace `public/Ali-Almaghrabi-CV.pdf`** with your real résumé, and update the social links in `src/data/personal.ts`.

---

## ☁️ Deploy to Vercel

### Option A — Dashboard (recommended)
1. Push this project to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Vercel auto-detects Vite. Confirm:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy**. `vercel.json` is already included for SPA routing & asset caching.

### Option B — Vercel CLI
```bash
npm i -g vercel
vercel          # preview deployment
vercel --prod   # production deployment
```

> After deploying, update the canonical / Open Graph URLs in `index.html` to your live domain.

---

## 🧰 Tech Stack

| Area        | Choice                       |
|-------------|------------------------------|
| Framework   | React 18 + TypeScript        |
| Build tool  | Vite 5                       |
| Styling     | Tailwind CSS 3               |
| Animation   | Framer Motion 11             |
| Icons       | Lucide React                 |
| Deployment  | Vercel                       |

---

© Ali Almaghrabi. Built with React, TypeScript & Tailwind CSS.
