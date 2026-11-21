# Deepak S J — Cinematic Portfolio V2

A high-performance, dark-themed editorial portfolio website built for **Deepak S J** (AI/ML Intern & Software Developer). Built with React 18, TypeScript, Vite, Tailwind CSS, Motion for React, and Lucide Icons.

---

## ? Tech Stack & Architecture

- **Framework**: [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Bundler & Tooling**: [Vite 5](https://vitejs.dev/)
- **Styling**: [Tailwind CSS 3](https://tailwindcss.com/) with PostCSS
- **Animations**: [Motion for React (Framer Motion)](https://motion.dev/) + HTML5 Canvas Vector Physics
- **Iconography**: [Lucide React](https://lucide.dev/)
- **Design Tokens**:
  - Background: `#050505` (Deep Obsidian)
  - Accent: `#ff4b25` (Fiery Orange)
  - Foreground: `#f4f0e9` (Off-white)
  - Typography: *Space Grotesk* (Sans), *Playfair Display* (Serif), *DM Mono* (Code/Labels)

---

## ?? Project Structure

```
+-- public/
¦   +-- _headers                 # Production security headers (Cloudflare Pages / Netlify)
¦   +-- assets/
¦       +-- deepak.png           # Original high-res portrait image
+-- src/
¦   +-- components/
¦   ¦   +-- common/              # Common UI: AmbientOrb, CustomCursor, NoiseOverlay, Tag
¦   ¦   +-- layout/              # Structural: Navbar (with mobile drawer), Footer
¦   ¦   +-- showcase/            # Interactive: DeviceStage3D, VectorWordmark
¦   +-- sections/
¦   ¦   +-- HeroSection.tsx      # Cinematic opening sequence & OriginKit Vector Wordmark
¦   ¦   +-- MarqueeSection.tsx   # Infinite loop marquee banner
¦   ¦   +-- WorkSection.tsx      # 3-Project interactive showcase sequence
¦   ¦   +-- ToolkitSection.tsx   # 3-Column capability cards & skill badges
¦   ¦   +-- AboutSection.tsx     # Portrait presentation and narrative copy
¦   ¦   +-- ContactSection.tsx   # Call to action with secure LinkedIn, GitHub & Email links
¦   +-- data/                    # Modular typed data layers (easy to update)
¦   ¦   +-- personal.ts          # Bio, roles, social links, contact info
¦   ¦   +-- projects.ts          # Project showcases, metrics, and mock schemas
¦   ¦   +-- skills.ts            # Toolkit cards and skill tag datasets
¦   +-- styles/
¦   ¦   +-- index.css            # Tailwind directives, custom keyframes, reduced-motion rules
¦   +-- types/
¦   ¦   +-- index.ts             # Strict TypeScript interfaces
¦   +-- App.tsx                  # Main layout composition
¦   +-- main.tsx                 # React DOM mount point
+-- .env.example                 # Safe environment variables template
+-- .gitignore                   # Production-ready Git ignore rules
+-- index.html                   # HTML5 entry shell with CSP & Google Fonts preconnect
+-- package.json                 # Minimal, audited dependencies
+-- tailwind.config.ts           # Extended theme configuration
+-- tsconfig.json                # Strict TypeScript configuration
+-- vercel.json                  # Security headers for Vercel deployment
+-- vite.config.ts               # Vite configuration with chunk splitting & sourcemap security
```

---

## ?? Getting Started

### Prerequisites
- **Node.js**: v18.0.0 or higher (v20+ recommended)
- **Package Manager**: npm, pnpm, or yarn

### Installation
```bash
# Clone the repository
git clone <repository-url>
cd Deepak_SJ_Cinematic_Portfolio_V2

# Install dependencies
npm install
```

### Development Server
```bash
npm run dev
```
The site will be available at `http://localhost:5173/`.

### Production Build
```bash
# Type check and build optimized bundle
npm run build

# Preview production build locally
npm run preview
```

---

## ??? How to Update Portfolio Content

All content is cleanly decoupled into the `src/data/` directory. You do not need to modify component code to update your portfolio:

### 1. Update Personal Info & Social Links
Edit `src/data/personal.ts`:
- Update `name`, `role`, `bio`, `aboutDetails`.
- Update `email`, `linkedin`, and `github` URLs.

### 2. Add or Edit Projects
Edit `src/data/projects.ts`:
- Each project in the `projectsData` array contains:
  - `number`: e.g. `'01'`, `'02'`
  - `category`: e.g. `'AI / ML'`, `'FULL STACK'`
  - `title`: Project title
  - `description`: Overview description
  - `tags`: Array of technology labels
  - `mockScreen`: Configuration for the monitor mockup (metrics, pipeline stages, or queue)

### 3. Update Skills & Capabilities
Edit `src/data/skills.ts`:
- Update `toolkitCards` for the 3-column capability grid.
- Update `toolkitTags` for the skills tag cloud.

---

## ?? Security & Privacy Practices

- **Zero Secrets**: No API keys, credentials, or private tokens are stored in client code.
- **Content Security Policy (CSP)**: Configured in `index.html` and deployment headers to restrict script and style sources.
- **Secure External Links**: All external links use `rel="noopener noreferrer"` to prevent tab-nabbing.
- **Frame Protection**: `X-Frame-Options: DENY` is configured to prevent clickjacking attacks.
- **No Source Map Leaks**: Production sourcemap generation is disabled in `vite.config.ts`.
- **Privacy**: `Referrer-Policy: strict-origin-when-cross-origin` protects user navigation privacy.

---

## ?? License
Created by Deepak S J. All rights reserved.
