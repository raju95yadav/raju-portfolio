# Shivam Kumar — Developer Portfolio (`shivamfolio`)

A full-stack software engineering portfolio built with **React 19**, **TypeScript**, **Vite**, **Tailwind CSS v4**, and an **Express + Resend** backend for instant contact notifications.

Live Site: [https://shivamfolio.onrender.com/](https://shivamfolio.onrender.com/)

---

## Key Features

- **Hero & Interactive Astrolabe Chronograph (`AstrolabeClock.tsx`)**: Asymmetric 12-column hero with a DPR-scaled 7-layer HTML5 `<canvas>` astrolabe dial featuring mouse parallax, hover speed boost, and a live 1-second IST clock (`Asia/Kolkata`).
- **Cursor-Spotlight Cards (`SpotlightCard.tsx`)**: Reusable glassmorphism card wrapper with pointer-tracking radial spotlight sheen across **About**, **Technical Stack**, and **What I Build**.
- **Scroll-Linked Experience Timeline**: Alternating centered timeline ordered Latest → Earliest with a scroll-driven progress spine and company monogram nodes.
- **Shipped Projects & Architectural Case Studies (`ProjectModal.tsx`)**: Filterable 3-column project grid (`All`, `Full-Stack`, `AI / ML`) with macOS-style window frames, live/GitHub links, and click-to-open case study modals.
- **3D Coverflow Credentials & In-Page PDF Viewers (`ResumeModal.tsx`)**: Interactive credential deck with category filters, keyboard navigation, and in-page `<iframe>` PDF previews for both certificates and the resume.
- **Instant Contact Alerts (Resend + WhatsApp)**: Modal collaboration form that dispatches structured email alerts via the Express + Resend backend (`POST /api/contact`) and opens a pre-filled WhatsApp message.
- **Technical SEO**: Open Graph (`og:image`, `og:image:secure_url`, `og:image:type`), Twitter Cards, canonical URL, JSON-LD `@graph` (`WebSite` + `Person`), `robots.txt`, and `sitemap.xml`.

---

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite 8, Tailwind CSS 4, Lucide React, React Icons
- **Backend**: Node.js, Express 4, Resend SDK, CORS, dotenv
- **Media & Assets**: Centralized in `frontend/src/data/mediaAndLinks.ts`, `frontend/public/images/projects/`, and `frontend/public/certificates/`

---

## Project Structure

```text
Shivam Portfolio/
├── backend/
│   ├── .env                 # RESEND_API_KEY, OWNER_EMAIL, OWNER_WHATSAPP, PORT
│   ├── package.json
│   └── server.js            # Express API (/api/health, /api/contact) with CORS
├── frontend/
│   ├── public/
│   │   ├── certificates/    # PDF credentials viewed in-page
│   │   ├── images/projects/ # Project preview screenshots
│   │   ├── favicon.png
│   │   ├── og-preview.png   # 1200x630 (<300 KB) WhatsApp/OG thumbnail
│   │   ├── robots.txt
│   │   └── sitemap.xml
│   ├── src/
│   │   ├── components/      # AstrolabeClock, SpotlightCard, Navbar, Footer, Modals
│   │   ├── data/            # portfolioData.ts & mediaAndLinks.ts
│   │   ├── pages/           # HomePage.tsx
│   │   ├── App.css
│   │   └── index.css
│   ├── .env                 # Production VITE_API_BASE_URL
│   ├── .env.local           # Local dev VITE_API_BASE_URL (gitignored)
│   └── vite.config.ts
└── README.md
```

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
