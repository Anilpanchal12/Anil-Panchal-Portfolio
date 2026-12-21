<div align="center">

# Anil Panchal — Editorial 3D Portfolio

**A minimalist, data-driven, and subtly 3D personal portfolio built for Data Science & Data Analytics.**

[![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Three.js](https://img.shields.io/badge/Three.js-000000?style=flat-square&logo=three.js&logoColor=white)](https://threejs.org/)

[View Repository](https://github.com/Anilpanchal12/Anil-Panchal-Portfolio) • [Report Bug](https://github.com/Anilpanchal12/Anil-Panchal-Portfolio/issues) • [Request Feature](https://github.com/Anilpanchal12/Anil-Panchal-Portfolio/issues)

</div>

---

## ✨ Overview

This portfolio is crafted specifically for **Anil Panchal**, targeting **Data Scientist** and **Data Analyst** roles. It blends an editorial, print-inspired aesthetic with subtle interactive 3D visuals powered by Three.js.

### Key Features
- **Single-Source Theme Engine:** Zero hardcoded colors inside UI components or 3D materials. Editing `src/config/theme.js` dynamically updates CSS variables, hairline borders, hover states, button contrasts, and Three.js shaders.
- **Data-Driven Architecture:** Add or update projects, skills, certificates, education, and experience solely by editing files in `src/data/`—no component changes required.
- **Graceful 3D & Accessibility:** Includes WebGL support detection (`useWebGLSupport`), reduced-motion preferences (`useReducedMotion`), and an error boundary (`SceneErrorBoundary`) around the 3D hero sculpture.
- **Interactive UI:** Features smooth 3D tilt cards (`TiltCard`), an expandable project detail modal (`ProjectModal`), an experience timeline, and a configurable contact form.

---

## 🎨 Design System

The default **Editorial** palette is defined centrally in `src/config/theme.js`:

| Role | Name | Hex | Preview |
| :--- | :--- | :--- | :--- |
| **Background** | Paper White | `#F4F4F1` | ![#F4F4F1](https://via.placeholder.com/15/F4F4F1/000000?text=+) |
| **Primary Text** | Ink Black | `#181818` | ![#181818](https://via.placeholder.com/15/181818/000000?text=+) |
| **Secondary Text** | Stone Grey | `#62625E` | ![#62625E](https://via.placeholder.com/15/62625E/000000?text=+) |
| **Accent** | Signal Red | `#C8371D` | ![#C8371D](https://via.placeholder.com/15/C8371D/000000?text=+) |

> **Tip:** Switch `activePalette` in `src/config/theme.js` to `'slate'` or `'noir'`, or register your own custom palette.

---

## 📂 Project Structure

```text
src/
├── assets/                   # Static media assets
├── components/
│   ├── three/
│   │   ├── HeroSculptureCanvas.jsx
│   │   ├── HeroSculptureScene.jsx
│   │   └── SceneErrorBoundary.jsx
│   ├── CertificateCard.jsx
│   ├── ContactForm.jsx
│   ├── ExperienceTimeline.jsx
│   ├── Footer.jsx
│   ├── Navbar.jsx
│   ├── ProjectCard.jsx
│   ├── ProjectModal.jsx
│   ├── SectionHeader.jsx
│   ├── SkillsGrid.jsx
│   └── TiltCard.jsx
├── config/
│   ├── site.js               # Global site metadata
│   └── theme.js              # Centralized color & theme palettes
├── data/                     # Editable portfolio content
│   ├── certificates.js
│   ├── education.js
│   ├── experience.js
│   ├── navigation.js
│   ├── profile.js
│   ├── projects.js
│   ├── skills.js
│   └── socials.js
├── hooks/
│   ├── useReducedMotion.js
│   ├── useThemeColors.js
│   └── useWebGLSupport.js
├── pages/
│   └── PortfolioPage.jsx
├── sections/                 # Page sections (Hero, About, Projects, etc.)
│   ├── AboutSection.jsx
│   ├── CertificatesSection.jsx
│   ├── ContactSection.jsx
│   ├── EducationSection.jsx
│   ├── ExperienceSection.jsx
│   ├── HeroSection.jsx
│   ├── ProjectsSection.jsx
│   └── SkillsSection.jsx
├── styles/
│   └── global.css
├── App.jsx
└── main.jsx
```

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+ recommended)
- `npm` or an equivalent package manager

### Installation & Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/Anilpanchal12/Anil-Panchal-Portfolio.git
   cd Anil-Panchal-Portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables (optional)**
   Copy `.env.example` to `.env` and populate your URLs/endpoints:
   ```bash
   cp .env.example .env
   ```
   Supported keys include:
   - `VITE_LINKEDIN_URL`
   - `VITE_GITHUB_URL`
   - `VITE_CONTACT_FORM_ENDPOINT`

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Build & preview for production**
   ```bash
   npm run build
   npm run preview
   ```

---

## 🛠️ Customization Guide

All portfolio content lives in `src/data/` so you can update your site without touching React components.

### 1. Skills (`src/data/skills.js`)
Add a new skill object inside an existing or new category:
```js
{ name: 'SQL', icon: 'database', proficiency: 'Core' }
```
**Supported icon keys:** `'brain'`, `'database'`, `'code'`, `'barChart'`, `'layers'`, `'wrench'`, `'terminal'`.

### 2. Projects (`src/data/projects.js`)
Append a new entry to the projects array:
```js
{
  id: 'my-new-project',
  index: '03',
  title: 'Sales Forecasting Dashboard',
  subtitle: 'BI & Analytics',
  category: 'Data Analytics',
  status: 'Completed',
  description: 'Short, clear summary of the project.',
  highlights: ['Key implementation point or business impact.'],
  technologies: ['Python', 'SQL', 'Power BI'],
  image: '',       // Optional: '/images/sales.png'
  githubUrl: '',   // Optional
  demoUrl: '',     // Optional
}
```

### 3. Certificates (`src/data/certificates.js`)
Append a new certificate object:
```js
{
  id: 'cert-id',
  index: '03',
  title: 'Certificate Title',
  issuer: 'Issuer Name',
  date: '2026',
  duration: '',       // Optional
  type: 'Course Certificate',
  description: 'Optional description.',
  tags: ['SQL'],
  image: '',          // Optional
  credentialId: '',   // Optional
  credentialUrl: '',  // Optional
}
```

### 4. Other Data Files
| File | Purpose |
| :--- | :--- |
| `src/data/profile.js` | Name, title, tagline, summary, career interests, avatar, resume path |
| `src/data/experience.js` | Internships and roles displayed in the timeline |
| `src/data/education.js` | Degrees, institutions, CGPA/score, and dates |
| `src/data/socials.js` | Email, phone, LinkedIn, GitHub, and location |
| `src/data/navigation.js` | Header and footer navigation items and ordering |

---

## 🌐 Deployment

### Deploy on Vercel
1. Push your code to GitHub and import the repository in **Vercel**.
2. Framework Preset: **Vite**
3. Build Command: `npm run build`
4. Output Directory: `dist`
5. Add any optional `.env` variables under **Project Settings → Environment Variables**.

### Deploy on Netlify
1. Connect the repository in **Netlify**.
2. Build Command: `npm run build`
3. Publish Directory: `dist`
4. Add any optional `.env` variables under **Site configuration → Environment variables**.

---

## 👤 Author

**Anil Panchal**
- GitHub: [@Anilpanchal12](https://github.com/Anilpanchal12)
