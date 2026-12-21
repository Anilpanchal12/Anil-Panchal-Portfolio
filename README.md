# Anil Panchal — Configurable Editorial 3D Portfolio

A minimalist editorial, data-driven, and subtly 3D personal portfolio built for **Anil Panchal**, targeting **Data Scientist** and **Data Analyst** roles.

## Design System

Default palette (configured centrally in `src/config/theme.js`):

| Role | Color | Hex |
| --- | --- | --- |
| Background | Paper white | `#F4F4F1` |
| Primary text | Ink black | `#181818` |
| Secondary text | Stone grey | `#62625E` |
| Accent | Signal red | `#C8371D` |

No color values are hardcoded inside UI components or 3D materials. Updating a single hex value in `src/config/theme.js` automatically recalculates CSS variables, derived hairline borders, hover states, button contrasts, and Three.js material colors across the entire site.

## Folder Structure

```text
src/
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
├── sections/
│   ├── AboutSection.jsx
│   ├── CertificatesSection.jsx
│   ├── ContactSection.jsx
│   ├── EducationSection.jsx
│   ├── ExperienceSection.jsx
│   ├── HeroSection.jsx
│   ├── ProjectsSection.jsx
│   └── SkillsSection.jsx
├── pages/
│   └── PortfolioPage.jsx
├── data/
│   ├── certificates.js
│   ├── education.js
│   ├── experience.js
│   ├── navigation.js
│   ├── profile.js
│   ├── projects.js
│   ├── skills.js
│   └── socials.js
├── config/
│   ├── site.js
│   └── theme.js
├── hooks/
│   ├── useReducedMotion.js
│   ├── useThemeColors.js
│   └── useWebGLSupport.js
├── assets/
├── styles/
│   └── global.css
├── App.jsx
└── main.jsx
```

## Quick Start

```bash
npm install
npm run dev      # Start local dev server
npm run build    # Build production bundle in dist/
npm run preview  # Preview production build
```

Optional environment variables: copy `.env.example` to `.env` to configure `VITE_LINKEDIN_URL`, `VITE_GITHUB_URL`, project links, or `VITE_CONTACT_FORM_ENDPOINT`.

## How to Customize Content (No Component Edits Needed)

### Add or Edit Skills
Open **`src/data/skills.js`** and add a new object inside `skills` (or a whole new category):
```js
{ name: 'SQL', icon: 'database', proficiency: 'Core' }
```
Supported icon keys: `'brain'`, `'database'`, `'code'`, `'barChart'`, `'layers'`, `'wrench'`, `'terminal'`.

### Add or Edit Projects
Open **`src/data/projects.js`** and append an entry:
```js
{
  id: 'my-new-project',
  index: '03',
  title: 'Sales Forecasting Dashboard',
  subtitle: 'BI & Analytics',
  category: 'Data Analytics',
  status: 'Completed',
  description: 'Short clear summary of the project.',
  highlights: ['Key implementation point.'],
  technologies: ['Python', 'SQL', 'Power BI'],
  image: '',        // Optional: '/images/sales.png'
  githubUrl: '',    // Optional
  demoUrl: '',      // Optional
}
```

### Add or Edit Certificates
Open **`src/data/certificates.js`** and append:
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

### Change Colors / Theme
Open **`src/config/theme.js`**:
- Edit the hex codes inside `palettes.editorial.colors`, **or**
- Change `activePalette` to `'slate'` or `'noir'`, **or**
- Add your own custom palette entry to `palettes`.

Every section, border, button, hover state, modal, fallback SVG, and Three.js 3D material updates automatically.

## Other Editable Data Files
- `src/data/profile.js` — Name, title, tagline, summary, career interests, optional portrait `avatar`, resume path.
- `src/data/experience.js` — Internships and roles for the experience timeline.
- `src/data/education.js` — Degrees, institutions, CGPA/score, dates.
- `src/data/socials.js` — Email, phone, LinkedIn, GitHub, and location.
- `src/data/navigation.js` — Header and footer menu items & ordering.

## Deployment

### Vercel
1. Push to GitHub and import into Vercel.
2. Preset: **Vite** | Build command: `npm run build` | Output directory: `dist`.
3. Add optional `.env` variables in Project Settings.

### Netlify
1. Connect the repository in Netlify.
2. Build command: `npm run build` | Publish directory: `dist`.
3. Add optional `.env` variables in Site configuration.
