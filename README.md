# Raju Kumar — Developer Portfolio

A full-stack software engineering portfolio built with **React 19**, **TypeScript**, **Vite**, **Tailwind CSS v4**, and an **Express + Resend** backend for instant contact notifications.

---

## Key Features

- **Hero & Interactive Astrolabe Chronograph (`AstrolabeClock.tsx`)**: Asymmetric 12-column hero with a DPR-scaled 7-layer HTML5 `<canvas>` astrolabe dial featuring mouse parallax, hover speed boost, and a live 1-second IST clock (`Asia/Kolkata`).
- **Cursor-Spotlight Cards (`SpotlightCard.tsx`)**: Reusable glassmorphism card wrapper with pointer-tracking radial spotlight sheen across **About**, **Technical Stack**, and **What I Build**.
- **Scroll-Linked Experience Timeline**: Alternating centered timeline ordered Latest → Earliest with a scroll-driven progress spine and organization monogram nodes.
- **Shipped Projects & Architectural Case Studies (`ProjectModal.tsx`)**: Filterable 3-column project grid (`All`, `Full-Stack`, `Blockchain`) with macOS-style window frames, live/admin/GitHub links, and click-to-open case study modals.
- **3D Coverflow Credentials & In-Page PDF Viewers (`ResumeModal.tsx`)**: Interactive credential deck with category filters, keyboard navigation, and in-page `<iframe>` PDF previews for both certificates and the resume.
- **Instant Contact Alerts (Resend + WhatsApp)**: Modal collaboration form that dispatches structured email alerts via the Express + Resend backend (`POST /api/contact`) and opens a pre-filled WhatsApp message.
- **Technical SEO**: Open Graph, Twitter Cards, JSON-LD `@graph` (`WebSite` + `Person`), `robots.txt`, and `sitemap.xml`.

---

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite 8, Tailwind CSS 4, Lucide React, React Icons
- **Backend**: Node.js, Express 4, Resend SDK, CORS, dotenv
- **Media & Assets**: Centralized in `frontend/src/data/mediaAndLinks.ts`, `frontend/public/images/projects/`, and `frontend/public/certificates/`

---

## Local Development

1. **Install dependencies**
   ```bash
   npm install --prefix backend
   npm install --prefix frontend
   ```
2. **Start the backend** (`http://localhost:5000`)
   ```bash
   npm start --prefix backend
   ```
3. **Start the frontend** (`http://localhost:5173`)
   ```bash
   npm run dev --prefix frontend
   ```
4. **Production build**
   ```bash
   npm run build --prefix frontend
   ```
