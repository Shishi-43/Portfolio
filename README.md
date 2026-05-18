# Daniel Owusu Otis — Portfolio

A minimalist "Shades of White" portfolio built with **Vite + React + Tailwind CSS**.

## Stack
- React 18, Vite 5
- Tailwind CSS 3
- lucide-react icons
- Fonts: Inter (sans), Fraunces (display) via Google Fonts

## Getting started

```bash
npm install
npm run dev
```

Open the URL printed by Vite (usually http://localhost:5173).

## Build

```bash
npm run build
npm run preview
```

## Project structure

```
images/              # Source images (intern*, PanAfrica*, HappyFarm, 3iSummit*, profile)
public/              # Static assets (favicon)
src/
  App.jsx            # Single-page portfolio
  main.jsx           # React entry
  index.css          # Tailwind layers + small utilities
index.html
tailwind.config.js
postcss.config.js
vite.config.js
```

Images in `images/` are imported directly by `src/App.jsx`, so Vite bundles and fingerprints them at build time.

## Sections
- Hero — greeting, tagline, focus on mathematical DS & Explainable AI
- About
- Experience & Research — RAIL internship (Parkinson's, Twi NLP), Pan African AI Conference, 3i Africa Summit
- Projects — HappyFarmer, StudyHubb, Local Hearing Aid, HCI Home Decor
- Skills — Technical & Research competencies
- Contact — email + GitHub
