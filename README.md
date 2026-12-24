# Saiyam Rajput – React.js Portfolio

A modern, high-performance **React.js** portfolio web application built with **Vite**, **JavaScript (ES6+)**, **Lucide Icons**, and **Canvas Confetti**, crafted faithfully after the reference design mockup.

---

## ⚡ Tech Stack & Third-Party Libraries

- **React 18** (Modern functional components, hooks, clean JSX)
- **Vite 6** (Blazing fast dev server and optimized production bundler)
- **Lucide React** (`lucide-react` for clean iconography: Github, ExternalLink, Download, Mail, Trophy, Briefcase, etc.)
- **Canvas Confetti** (`canvas-confetti` for celebratory animations upon downloading resume, clicking hire me, or sending emails)
- **CSS3 Glassmorphism & Keyframes** (Custom dark-mode palette, glowing ambient drift blobs, infinite marquee, and SVG tech orbit)

---

## ✨ Features

- **Dark Mode Tech Aesthetic**: Obsidian background (`#0A0E13`), neon ice-blue (`#A8D8F8`) & electric violet (`#9B8CFF`) glowing ambient blobs, and subtle tech grid overlay.
- **Interactive Tech Stack Orbit**: SVG-powered orbital rings showcasing `MERN + AI` with orbiting satellites (`RAG`, `BERT`, `React`, `Node`, `Mongo`).
- **Interactive ATS Score Dashboard**: Inside the SkillForge AI bento card, users can toggle between target profiles (`Full Stack` vs `AI / ML`) to view real-time ATS match percentages, Google X-Y-Z quantified impact bars, and keyword relevance.
- **All Links Active & Open in New Tab**: Every project link, demo link, resume download, email, and social link has `target="_blank" rel="noopener noreferrer"`.
- **Downloadable Resume**: Clicking "Download resume" opens the PDF in a new tab, triggers confetti, and downloads `Saiyam_Rajput_Resume.pdf`.
- **Responsive Mobile Navigation**: Mobile hamburger drawer with seamless section jumping.

---

## 📁 Project Architecture

```
my-portfolio/
├── public/
│   └── resume.pdf             # Saiyam's actual resume
├── src/
│   ├── components/
│   │   ├── Navbar.jsx         # Header brand, nav links, hire button & mobile toggle
│   │   ├── Hero.jsx           # Typographic headline, action buttons & tech orbit
│   │   ├── TechOrbit.jsx      # Animated SVG orbit graphic with satellites
│   │   ├── Metrics.jsx        # 4-column metric highlights (CGPA, Hackathons, Internship)
│   │   ├── Marquee.jsx        # Infinite stroke-outlined marquee ticker
│   │   ├── Work.jsx           # Bento grid with interactive ATS preview & active links
│   │   ├── Experience.jsx     # Leadbug internship & Hackathon achievements
│   │   ├── Skills.jsx         # Floating animated skill pill badges
│   │   ├── Contact.jsx        # Shifting gradient CTA with confetti triggers
│   │   └── Footer.jsx         # Copyright & active social links
│   ├── App.jsx                # Root layout & global new-tab link enforcer
│   ├── index.css              # Global design system, glassmorphism & animations
│   └── main.jsx               # React DOM entry point
├── index.html                 # Vite HTML entry point
├── package.json               # Dependencies and scripts
├── vite.config.js             # Vite configuration
└── dist/                      # Production-ready build
```

---

## 🚀 Getting Started

### 1. Development Server
Run the local Vite development server:

```bash
cd /Users/saiyam/VS-Code/my-portfolio
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) in your browser.

### 2. Production Build
Build for production:

```bash
npm run build
```

### 3. Preview Production Build
Preview the production build locally:

```bash
npm run preview
```
