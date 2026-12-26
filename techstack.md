# Tech Stack — Anil Panchal Portfolio

This document lists all frameworks, libraries, tools, assets, and architectural patterns used in this portfolio website.

---

## Core Framework & Build Tooling

| Technology | Version | Role |
| --- | --- | --- |
| **React** | `^18.3.1` | Component-based UI library (`StrictMode`, Context API, Hooks) |
| **React DOM** | `^18.3.1` | Browser DOM renderer |
| **Vite** | `^6.0.5` | Dev server, HMR, ES module bundling, and code-splitting |
| **@vitejs/plugin-react** | `^4.3.4` | React Fast Refresh and JSX transform for Vite |
| **JavaScript (ES2020+)** | ESM (`"type": "module"`) | Primary application language |

---

## Styling, Design System & Typography

| Technology | Version | Role |
| --- | --- | --- |
| **Tailwind CSS** | `^3.4.17` | Utility-first CSS configured against dynamic CSS custom properties |
| **PostCSS** | `^8.4.49` | CSS processing pipeline |
| **Autoprefixer** | `^10.4.20` | Automatic vendor prefixing for cross-browser compatibility |
| **CSS Custom Properties** | Native | Centralized Light, Dark, and System theme tokens (`src/config/theme.js` + `src/styles/global.css`) |

### Font Families (Google Fonts)
- **Display / Headings:** `Space Grotesk` (`500`, `600`, `700`)
- **Editorial Serif Accent:** `Instrument Serif` (normal & italic)
- **Body / UI Text:** `Inter` (`400`, `500`, `600`, `700`)
- **Monospace / Metadata:** `JetBrains Mono` (`400`, `500`, `600`)

### Color System
- **Light Theme (Default):** Background `#F4F4F1`, Surface `#EAEAE5` / `#FDFDFB`, Text `#181818`, Secondary `#62625E`, Accent `#C8371D`, Border `#D6D6D0`
- **Dark Theme:** Background `#121212`, Surface `#1E1E1E` / `#242422`, Text `#F4F4F1`, Secondary `#B5B5AF`, Accent `#F05A40`, Border `#343434`
- **System Mode:** Automatically follows `prefers-color-scheme` with live updates and `localStorage` persistence (`portfolio-theme`).

---

## 3D Graphics & Local Assets

| Technology | Version | Role |
| --- | --- | --- |
| **Three.js** | `^0.170.0` | WebGL rendering engine, custom geometries, materials, lighting, and `CanvasTexture` |
| **@react-three/fiber** | `^8.17.10` | Declarative React renderer for Three.js |
| **@react-three/drei** | `^9.120.4` | `OrbitControls`, `Float`, `Environment`, `Lightformer`, `useGLTF`, `useProgress` |

### 3D Components
- **3D Laptop (Hero Section):** `src/components/three/LaptopScene.jsx` via `GlassCrystalCanvas.jsx` — uses local `/models/mac-noUv.glb` (`641.9 kB`) and `/textures/keyboard-overlay.png` (`74.6 kB`) with a procedurally painted theme-adaptive `CanvasTexture` display.
- **Orbital Data Sphere (About Section):** `src/components/three/HeroSculptureScene.jsx` via `HeroSculptureCanvas.jsx` — connected particle manifold, orbiting analytics bars, glass polyhedron core, and calibrated rings.
- **3D Data Cube (Skills Section):** `src/components/three/DataCubeScene.jsx` via `DataCubeCanvas.jsx` — 3×3×3 voxel matrix with wireframe cage and orbiting nodes.
- **Resilience:** React Error Boundary (`SceneErrorBoundary.jsx`), WebGL detection (`useWebGLSupport.js`), context-loss recovery, `ThreeSkeleton.jsx` with real `useProgress()` asset loading indicators, and theme-matched SVG fallbacks.

---

## Animation, Motion & Interaction

| Technology | Version | Role |
| --- | --- | --- |
| **Framer Motion** | `^11.15.0` | UI transitions, staggered reveals, `layoutId` active indicators, `AnimatePresence` modals/empty states, global `MotionConfig reducedMotion="user"` |
| **GSAP + ScrollTrigger** | `^3.12.7` | Laptop entrance/lid-opening/screen-scroll timelines, About scroll reveals, Experience vertical timeline rail scrubbing |
| **Lucide React** | `^0.469.0` | Consistent stroke-based UI and skill icons |

### Built-in Interaction Architecture (Zero Extra Dependencies)
- Light / Dark / System theme switching (`ThemeContext.jsx`, `ThemeToggle.jsx`, pre-paint anti-flash script in `index.html`)
- Reading scroll progress, active section tracking, GLB load progress, form readiness meter, and carousel progress
- Shimmer skeletons for 3D views (`ThreeSkeleton.jsx`) and optional images (`MediaWithSkeleton.jsx`)
- Real-time accessible form validation and input feedback (`ContactForm.jsx`)
- Subtle boundary elastic overscroll (`useElasticOverscroll.js`)
- Touch & keyboard swipe carousel (`SwipeDeck.jsx`)
- Hold-to-confirm destructive resets (`HoldToConfirmButton.jsx`)
- Contextual floating quick-navigation toolbar (`FloatingToolbar.jsx`)
- Ephemeral DOM particle feedback bursts (`ParticleBurst.jsx`)
- Multi-selection stacking and side-by-side comparison (`SelectionStackTray.jsx`, `CompareModal.jsx`)
- Animated empty-state transitions (`EmptyState.jsx`)

---

## Performance, Accessibility & SEO

- **Code Splitting (`vite.config.js`):** Manual Rollup chunks for `three-vendor`, `motion-vendor`, and `icons`, plus `React.lazy()` + `Suspense` for every 3D scene.
- **Accessibility:** Semantic landmarks, skip-to-content link, keyboard-dismissible modals, ARIA live regions/progressbars/labels, focus rings, and full `prefers-reduced-motion` support across CSS, Framer Motion, GSAP, and Three.js (`frameloop="demand"`).
- **SEO & Metadata:** Open Graph tags, Twitter Card metadata, `robots.txt`, `sitemap.xml`, custom SVG favicon, and JSON-LD `Person` structured data in `index.html`.
- **Static Assets:** Locally bundled downloadable PDF resume (`public/Anil_Panchal_Resume.pdf`).

---

## Development & Type Support

| Package | Version | Role |
| --- | --- | --- |
| **@types/react** | `^18.3.0` | Editor IntelliSense / type definitions |
| **@types/react-dom** | `^18.3.0` | Editor IntelliSense / DOM type definitions |

---

## Data Management & Deployment

- **Content Architecture:** Decoupled data modules under `src/data/` (`profile.js`, `skills.js`, `projects.js`, `certificates.js`, `experience.js`, `education.js`, `socials.js`, `navigation.js`) — update content without modifying UI components.
- **Environment Config:** Optional `.env` support (documented in `.env.example`) for GitHub, LinkedIn, project links, resume URL, and contact form endpoint (`VITE_CONTACT_FORM_ENDPOINT`).
- **Build Target:** ES2020 static output in `dist/` (ready for Vercel, Netlify, or any static host).
