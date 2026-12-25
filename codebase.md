================================================
FILE: README.md
================================================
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



================================================
FILE: index.html
================================================
<!doctype html>
<html lang="en" class="scroll-smooth" data-theme="light">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Anil Panchal — Aspiring Data Scientist | Portfolio</title>
    <meta
      name="description"
      content="Portfolio of Anil Panchal, an aspiring Data Scientist and Computer Engineering student (GTU, 2023–2027) working with Python, SQL, Power BI, Excel, Scikit-learn, FastAPI, React, and PostgreSQL."
    />
    <meta
      name="keywords"
      content="Anil Panchal, Data Scientist, Data Analyst, Machine Learning, Python, SQL, Power BI, Excel, NumPy, Pandas, Scikit-learn, FastAPI, React, PostgreSQL, Portfolio"
    />
    <meta name="author" content="Anil Panchal" />
    <meta name="theme-color" content="#F4F4F1" />

    <!-- Prevent theme flash before React hydrates -->
    <script>
      (function () {
        try {
          var stored = localStorage.getItem('portfolio-theme');
          var mode = stored === 'dark' ? 'dark' : 'light';
          var root = document.documentElement;
          root.setAttribute('data-theme', mode);
          if (mode === 'dark') {
            root.classList.add('dark');
            root.style.colorScheme = 'dark';
            root.style.backgroundColor = '#121212';
            var meta = document.querySelector('meta[name="theme-color"]');
            if (meta) meta.setAttribute('content', '#121212');
          } else {
            root.classList.remove('dark');
            root.style.colorScheme = 'light';
            root.style.backgroundColor = '#F4F4F1';
          }
        } catch (e) {}
      })();
    </script>

    <!-- Open Graph -->
    <meta property="og:type" content="website" />
    <meta property="og:title" content="Anil Panchal — Aspiring Data Scientist" />
    <meta
      property="og:description"
      content="Minimalist editorial 3D portfolio showcasing data analytics, machine learning, and full-stack engineering projects by Anil Panchal."
    />
    <meta property="og:locale" content="en_IN" />

    <!-- Twitter Card -->
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Anil Panchal — Aspiring Data Scientist" />
    <meta
      name="twitter:description"
      content="Minimalist editorial 3D portfolio showcasing data analytics, machine learning, and full-stack engineering projects by Anil Panchal."
    />

    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />

    <!-- Editorial Typography -->
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap"
      rel="stylesheet"
    />

    <!-- Structured Data (JSON-LD) -->
    <script type="application/ld+json">
      {
        "@context": "https://schema.org",
        "@type": "Person",
        "name": "Anil Panchal",
        "jobTitle": "Aspiring Data Scientist",
        "email": "mailto:anilpanchal012@gmail.com",
        "telephone": "+919978715982",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Mehsana",
          "addressRegion": "Gujarat",
          "addressCountry": "IN"
        },
        "alumniOf": {
          "@type": "CollegeOrUniversity",
          "name": "Smt. S. R. Patel Engineering College, Unjha (Gujarat Technological University)"
        },
        "knowsAbout": [
          "Python",
          "JavaScript",
          "MySQL",
          "PostgreSQL",
          "NumPy",
          "Pandas",
          "Matplotlib",
          "Scikit-learn",
          "FastAPI",
          "Node.js",
          "React",
          "Power BI",
          "Excel",
          "ETL pipelines",
          "DBMS"
        ]
      }
    </script>
  </head>
  <body class="antialiased">
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>



================================================
FILE: laptop.md
================================================
```htmlmixed
<div class="container">
    <canvas id="laptop"></canvas>
</div>

<script type="importmap">{
  "imports": {
    "three": "https://cdnjs.cloudflare.com/ajax/libs/three.js/0.151.0/three.module.min.js",
    "three/addons/": "https://unpkg.com/three@0.151.0/examples/jsm/"
  }
}
</script>
<script async src="https://unpkg.com/es-module-shims@1.6.3/dist/es-module-shims.js"></script>
```
```css
html, body {
    overflow: hidden;
    padding: 0;
    margin: 0;
}

.container {
    position: relative;
    overflow: hidden;
    background: #C6FFDD;
    background: linear-gradient(120deg, #f7797d, #FBD786, #C6FFDD);
    height: 100vh;
}

canvas {
    display: block;
    width: 100%;
   cursor: grab;
}

.lil-gui {
    --width: 450px;
    --name-width: 60%;
    max-width: 90%;
    --widget-height: 20px;
    font-size: 15px;
    --input-font-size: 15px;
    --padding: 10px;
    --spacing: 10px;
    --slider-knob-width: 5px;
    --background-color: rgba(5, 0, 15, .8);
    --widget-color: rgba(255, 255, 255, .3);
    --focus-color: rgba(255, 255, 255, .4);
    --hover-color: rgba(255, 255, 255, .5);
    --font-family: monospace;
}import * as THREE from "three";
import {GLTFLoader} from "three/addons/loaders/GLTFLoader.js";
import {OrbitControls} from "three/addons/controls/OrbitControls.js";
import {GUI} from "https://esm.sh/lil-gui@0.17.0";


// =======================================================
// Globals

const canvasEl = document.querySelector("#laptop");
const videoEl = document.createElement("video");

let mainTl, laptopAppearTl, laptopOpeningTl, screenOnTl, cameraOnTl, textureScrollTl, floatingTl;
let scene, camera, renderer, orbit;
let darkPlasticMaterial, cameraMaterial, baseMetalMaterial, logoMaterial, screenMaterial, keyboardMaterial;
let macGroup, lidGroup, bottomGroup, screenMesh, lightHolder, screenLight;
let screenImageTexture, screenCameraTexture;

let openingControl, contentScrollControl;
const controlParams = {
    cameraOn: false,
    openingProgress: 0,
    contentScrollProgress: 0
}
const screenSize = [29.4, 20];


// =======================================================
// Start the app

initScene();
createMaterials();

// connectToWebcam(); // if you set the webcam in advance

const modelLoader = new GLTFLoader();
modelLoader.load(
    "https://ksenia-k.com/models/mac-noUv.glb",
    glb => {
        parseModel(glb);
        addScreen();
        addKeyboard();
        createControls();
        createTimelines();
        mainTl.play(0);

        render();
        updateSceneSize();
        window.addEventListener("resize", () => updateSceneSize());
    });


// =======================================================
// Three.js stuff

function initScene() {

    scene = new THREE.Scene();

    camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 10, 1000);
    camera.position.z = 75;

    renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        canvas: canvasEl
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const ambientLight = new THREE.AmbientLight(0xffffff, .2);
    scene.add(ambientLight);

    lightHolder = new THREE.Group();
    scene.add(lightHolder);
    const light = new THREE.PointLight(0xFFF5E1, .8);
    light.position.set(0, 5, 50);
    lightHolder.add(light);

    orbit = new OrbitControls(camera, renderer.domElement);
    orbit.minDistance = 45;
    orbit.maxDistance = 120;
    orbit.enablePan = false;
    orbit.enableDamping = true;

    macGroup = new THREE.Group();
    macGroup.position.z = -10;
    scene.add(macGroup);
    lidGroup = new THREE.Group();
    macGroup.add(lidGroup);
    bottomGroup = new THREE.Group();
    macGroup.add(bottomGroup);
}

function updateSceneSize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

function createMaterials() {

    const textLoader = new THREE.TextureLoader();
    screenImageTexture = textLoader.load("https://ksenia-k.com/img/threejs/macbook-screen-texture.png", tex => {
        tex.flipY = false;
        tex.wrapS = THREE.RepeatWrapping;
        tex.repeat.y = tex.image.width / tex.image.height / screenSize[0] * screenSize[1];
    })

    screenCameraTexture = new THREE.VideoTexture(videoEl);
    screenCameraTexture.flipY = false;
    screenMaterial = new THREE.MeshBasicMaterial({
        map: screenImageTexture,
        transparent: true,
        opacity: 0,
        side: THREE.BackSide
    });
    const keyboardTexture = textLoader.load("https://ksenia-k.com/img/threejs/keyboard-overlay.png");
    keyboardMaterial = new THREE.MeshBasicMaterial({
        color: 0xfffffff,
        alphaMap: keyboardTexture,
        transparent: true,
    });

    darkPlasticMaterial = new THREE.MeshStandardMaterial({
        color: 0x000000,
        roughness: .9,
        metalness: .9,
    });
    cameraMaterial = new THREE.MeshBasicMaterial({
        color: 0x333333
    });
    baseMetalMaterial = new THREE.MeshStandardMaterial({
        color: 0xCECFD3
    });
    logoMaterial = new THREE.MeshBasicMaterial({
        color: 0xffffff
    });
}

function render() {
    orbit.update();
    lightHolder.quaternion.copy(camera.quaternion);
    renderer.render(scene, camera);
    requestAnimationFrame(render);
}


// =======================================================
// Add laptop elements to the scene

function parseModel(glb) {
    [...glb.scene.children].forEach(child => {
        if (child.name === "_top") {
            lidGroup.add(child);
            [...child.children].forEach(mesh => {
                if (mesh.name === "lid") {
                    mesh.material = baseMetalMaterial;
                } else if (mesh.name === "logo") {
                    mesh.material = logoMaterial;
                } else if (mesh.name === "screen-frame") {
                    mesh.material = darkPlasticMaterial;
                } else if (mesh.name === "camera") {
                    mesh.material = cameraMaterial;
                }
            })
        } else if (child.name === "_bottom") {
            bottomGroup.add(child);
            [...child.children].forEach(mesh => {
                if (mesh.name === "base") {
                    mesh.material = baseMetalMaterial;
                } else if (mesh.name === "legs") {
                    mesh.material = darkPlasticMaterial;
                } else if (mesh.name === "keyboard") {
                    mesh.material = darkPlasticMaterial;
                } else if (mesh.name === "inner") {
                    mesh.material = darkPlasticMaterial;
                }
            })
        }
    });
}

// =======================================================
// Additional elements to create.
// The imported model doesn't have UV included (to reduce file size)
// so it's easier to add textured elements manually;

function addScreen() {
    screenMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(screenSize[0], screenSize[1]),
        screenMaterial
    )
    screenMesh.position.set(0, 10.5, -.11);
    screenMesh.rotation.set(Math.PI, 0, 0);
    lidGroup.add(screenMesh);

    screenLight = new THREE.RectAreaLight(0xffffff, 0, screenSize[0], screenSize[1]);
    screenLight.position.set(0, 10.5, 0);
    screenLight.rotation.set(Math.PI, 0, 0);
    lidGroup.add(screenLight);

    const darkScreen = screenMesh.clone();
    darkScreen.position.set(0, 10.5, -.111);
    darkScreen.rotation.set(Math.PI, Math.PI, 0);
    darkScreen.material = darkPlasticMaterial;
    lidGroup.add(darkScreen);
}

function addKeyboard() {
    const keyboardKeys = new THREE.Mesh(
        new THREE.PlaneGeometry(27.7, 11.6),
        keyboardMaterial
    )
    keyboardKeys.rotation.set(-.5 * Math.PI, 0, 0);
    keyboardKeys.position.set(0, .045, 7.21);
    bottomGroup.add(keyboardKeys);
}


// =======================================================
// Animation timelines:
//
// - floatingTl: laptop to move up and down slowly
// - screenOnTl: turn screen from dark panel to textured & lightened panel
// - laptopOpeningTl: open the lid & switch on the screen
//     => connected to the slider (see createControls())
// - cameraOnTl: switch webcam LED to green and back
// - textureScrollTl: move content on the screen vertically
//     => connected to the slider (see createControls())
// - laptopAppearTl: let laptop come to the viewport from the bottom of the screen
//
// - mainTl: master timeline we play on page load

function createTimelines() {

    // ---------------------------------------------------
    floatingTl = gsap.timeline({
        repeat: -1,
    })
        .to([lidGroup.position, bottomGroup.position], {
            duration: 1.5,
            y: "+=1",
            ease: "power1.inOut"
        }, 0)
        .to([lidGroup.position, bottomGroup.position], {
            duration: 1.5,
            y: "-=1",
            ease: "power1.inOut"
        })
        .timeScale(0)

    // ---------------------------------------------------
    screenOnTl = gsap.timeline({
        paused: true,
    })
        .to(screenMaterial, {
            duration: .1,
            opacity: .96
        }, 0)
        .to(screenLight, {
            duration: .1,
            intensity: 1.5
        }, 0)

    // ---------------------------------------------------
    laptopOpeningTl = gsap.timeline({
        paused: true,
        onUpdate: () => {
            controlParams.openingProgress = laptopOpeningTl.progress();
            openingControl.updateDisplay();
        }
    })
        .from(lidGroup.position, {
            duration: .75,
            z: "+=.5"
        }, 0)
        .fromTo(lidGroup.rotation, {
            duration: 1,
            x: .5 * Math.PI
        }, {
            x: -.2 * Math.PI
        }, 0)
        .to(screenOnTl, {
            duration: .06,
            progress: 1
        }, .05);

    // ---------------------------------------------------
    cameraOnTl = gsap.timeline({
        paused: true,
        reversed: true
    })
        .to(cameraMaterial.color, {
            duration: .01,
            r: 0,
            g: 255,
            b: 0
        }, 0)

    // ---------------------------------------------------
    textureScrollTl = gsap.timeline({
        paused: true,
        onUpdate: () => {
            controlParams.contentScrollProgress = textureScrollTl.progress();
            contentScrollControl.updateDisplay();
        }
    })
        .to(screenImageTexture.offset, {
            duration: 2,
            y: .4,
            ease: "power1.inOut",
        })


    // ---------------------------------------------------
    laptopAppearTl = gsap.timeline({
        paused: true
    })
        .fromTo(macGroup.rotation, {
            x: .5 * Math.PI,
            y: .2 * Math.PI
        }, {
            duration: 2,
            x: .05 * Math.PI,
            y: -.1 * Math.PI
        }, 0)
        .fromTo(macGroup.position, {
            y: -50
        }, {
            duration: 1,
            y: -8
        }, 0)

    // ---------------------------------------------------
    // ---------------------------------------------------
    mainTl = gsap.timeline({
        defaults: {
            ease: "none"
        }
    })
        .to(laptopAppearTl, {
            duration: 1.5,
            progress: 1
        }, 0)
        .to(laptopOpeningTl, {
            duration: 1,
            progress: .34
        }, .5)
        .to(textureScrollTl, {
            duration: 1.5,
            progress: 1
        }, 1.5)
        .to(textureScrollTl, {
            duration: 1,
            progress: 0
        })
        .to(floatingTl, {
            duration: 1,
            timeScale: 1
        }, 1)
}

// =======================================================
// Handling web-camera stream

function connectToWebcam() {
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        const constraints = {video: {width: 1280, height: 720, facingMode: "user"}};
        navigator.mediaDevices.getUserMedia(constraints).then(stream => {
            videoEl.srcObject = stream;
            videoEl.play();
        }).catch(err => {
            console.error("Unable to access the camera/webcam.", err);
        });
    } else {
        console.error("MediaDevices interface not available.");
    }
}

// =======================================================
// UX Controls for debugging and stuff

function createControls() {
    const gui = new GUI();
    gui.add(controlParams, "cameraOn").onChange(v => {
        if (v) {
            if (!videoEl.srcObject) {
                connectToWebcam();
            }
            gsap.to(screenOnTl, {
                duration: .2,
                progress: 1
            })
            cameraOnTl.play();
            contentScrollControl.hide();
        } else {
            cameraOnTl.reverse();
            contentScrollControl.show();
        }
        screenMaterial.map = v ? screenCameraTexture : screenImageTexture;
    })
        .name("camera on")
    openingControl = gui.add(controlParams, "openingProgress", 0, 1).onChange(v => {
        laptopOpeningTl.progress(v);
    })
        .name("laptop opening animation")
    contentScrollControl = gui.add(controlParams, "contentScrollProgress", 0, 1).onChange(v => {
        textureScrollTl.progress(v);
    })
        .name("scroll content")
}
```




================================================
FILE: package.json
================================================
{
  "name": "anil-panchal-portfolio",
  "private": true,
  "version": "1.0.0",
  "description": "3D personal portfolio website for Anil Panchal, aspiring Data Scientist.",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "@react-three/drei": "^9.120.4",
    "@react-three/fiber": "^8.17.10",
    "framer-motion": "^11.15.0",
    "gsap": "^3.12.7",
    "lucide-react": "^0.469.0",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "three": "^0.170.0"
  },
  "devDependencies": {
    "@types/react": "^18.3.0",
    "@types/react-dom": "^18.3.0",
    "@vitejs/plugin-react": "^4.3.4",
    "autoprefixer": "^10.4.20",
    "postcss": "^8.4.49",
    "tailwindcss": "^3.4.17",
    "vite": "^6.0.5"
  }
}



================================================
FILE: postcss.config.js
================================================
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};



================================================
FILE: tailwind.config.js
================================================
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Every color resolves dynamically to CSS custom properties defined in src/config/theme.js
        paper: 'rgb(var(--color-bg-rgb) / <alpha-value>)',
        ink: 'rgb(var(--color-text-rgb) / <alpha-value>)',
        stone: 'rgb(var(--color-secondary-rgb) / <alpha-value>)',
        signal: 'rgb(var(--color-accent-rgb) / <alpha-value>)',
        surface: 'var(--color-surface)',
        'surface-elevated': 'var(--color-surface-elevated)',
        line: 'var(--color-border)',
        'line-strong': 'var(--color-border-strong)',
        'accent-hover': 'var(--color-accent-hover)',
        'accent-soft': 'var(--color-accent-soft)',
        'accent-contrast': 'var(--color-accent-contrast)',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      borderRadius: {
        editorial: '2px',
      },
    },
  },
  plugins: [],
};



================================================
FILE: vite.config.js
================================================
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    target: 'es2020',
    sourcemap: false,
    chunkSizeWarningLimit: 1100,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('three') || id.includes('@react-three')) return 'three-vendor';
            if (id.includes('framer-motion') || id.includes('gsap')) return 'motion-vendor';
            if (id.includes('lucide-react')) return 'icons';
          }
          return undefined;
        },
      },
    },
  },
});



================================================
FILE: .env.example
================================================
# Site Configuration (Optional)
# Copy this file to `.env` and fill in your real profile & project links.

VITE_SITE_URL=https://your-domain.com

# Social Links (leave blank if you don't want to link externally yet)
VITE_LINKEDIN_URL=
VITE_GITHUB_URL=

# Project Links (leave blank to show a "Link pending" notice instead of a broken URL)
VITE_CAR_PREDICTOR_REPO=
VITE_CAR_PREDICTOR_DEMO=
VITE_FOODEXPRESS_REPO=
VITE_FOODEXPRESS_DEMO=

# Contact Form Endpoint (Optional)
# Supports Formspree (https://formspree.io/f/your_id) or any JSON POST form endpoint.
# Leave blank to gracefully fall back to pre-filled mailto submission with client-side validation.
VITE_CONTACT_FORM_ENDPOINT=

# Public Resume Path (default serves /Anil_Panchal_Resume.pdf from public/)
VITE_RESUME_URL=/Anil_Panchal_Resume.pdf



================================================
FILE: public/robots.txt
================================================
User-agent: *
Allow: /



================================================
FILE: public/sitemap.xml
================================================
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://your-domain.com/</loc>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>



================================================
FILE: src/App.jsx
================================================
import PortfolioPage from './pages/PortfolioPage';

export default function App() {
  return <PortfolioPage />;
}



================================================
FILE: src/main.jsx
================================================
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { MotionConfig } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import { THEME_STORAGE_KEY, applyTheme } from './config/theme';
import App from './App';
import './styles/global.css';

// Synchronously apply persisted or default light theme before first paint
try {
  const initialMode = window.localStorage.getItem(THEME_STORAGE_KEY) === 'dark' ? 'dark' : 'light';
  applyTheme(initialMode);
} catch {
  applyTheme('light');
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <App />
      </MotionConfig>
    </ThemeProvider>
  </StrictMode>
);



================================================
FILE: src/components/CertificateCard.jsx
================================================
import { ArrowUpRight, Award, Calendar } from 'lucide-react';
import TiltCard from './TiltCard';

/**
 * Reusable CertificateCard driven by src/data/certificates.js.
 * Gracefully handles optional `image`, `credentialUrl`, `credentialId`, `duration`, and `tags`.
 */
export default function CertificateCard({ certificate }) {
  return (
    <TiltCard as="article" maxTilt={3} className="flex h-full flex-col overflow-hidden">
      {certificate.image && (
        <div className="h-44 w-full overflow-hidden border-b border-line bg-surface">
          <img
            src={certificate.image}
            alt={certificate.title}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </div>
      )}

      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-line pb-5">
          <div className="flex items-center gap-2.5">
            {certificate.index && (
              <span className="font-mono text-xs font-semibold text-signal">
                {certificate.index}
              </span>
            )}
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-stone">
              {certificate.type || 'Certificate'}
            </span>
          </div>
          <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-line bg-paper text-signal">
            <Award className="h-4 w-4" />
          </span>
        </div>

        <h3 className="mt-5 font-display text-xl font-bold leading-snug tracking-tight text-ink sm:text-2xl">
          {certificate.title}
        </h3>

        <p className="mt-1.5 text-sm font-semibold text-ink">
          {certificate.issuer}
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-stone">
          {certificate.date && (
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-signal" />
              {certificate.date}
            </span>
          )}
          {certificate.duration && <span>· {certificate.duration}</span>}
        </div>

        {certificate.description && (
          <p className="mt-4 text-sm leading-relaxed text-stone">
            {certificate.description}
          </p>
        )}

        {certificate.tags && certificate.tags.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-1.5">
            {certificate.tags.map((tag) => (
              <span key={tag} className="editorial-tag px-2.5 py-1 font-mono text-[11px]">
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className="mt-auto pt-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
            {certificate.credentialId ? (
              <span className="font-mono text-[11px] text-stone">
                ID: {certificate.credentialId}
              </span>
            ) : (
              <span className="font-mono text-[11px] uppercase tracking-wider text-stone">
                Verified Record
              </span>
            )}

            {certificate.credentialUrl && (
              <a
                href={certificate.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-xs font-medium uppercase tracking-wider text-signal transition hover:text-ink"
              >
                Credential
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </TiltCard>
  );
}



================================================
FILE: src/components/ContactForm.jsx
================================================
import { useState } from 'react';
import { AlertCircle, CheckCircle2, Send } from 'lucide-react';
import { contactInfo } from '../data/socials';
import { siteConfig } from '../config/site';
import MagneticButton from './MagneticButton';

const initialValues = { name: '', email: '', subject: '', message: '' };

function validate(values) {
  const errs = {};
  if (!values.name.trim() || values.name.trim().length < 2) {
    errs.name = 'Please enter your name (minimum 2 characters).';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
    errs.email = 'Please enter a valid email address.';
  }
  if (!values.subject.trim() || values.subject.trim().length < 3) {
    errs.subject = 'Please add a short subject line.';
  }
  if (!values.message.trim() || values.message.trim().length < 15) {
    errs.message = 'Please write at least 15 characters.';
  }
  return errs;
}

export default function ContactForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
    if (status.type !== 'idle') setStatus({ type: 'idle', message: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    if (siteConfig.contactFormEndpoint) {
      setStatus({ type: 'submitting', message: 'Sending your message...' });
      try {
        const res = await fetch(siteConfig.contactFormEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(values),
        });
        if (!res.ok) throw new Error('Request failed');
        setValues(initialValues);
        setStatus({ type: 'success', message: 'Message sent successfully. Thank you for reaching out.' });
      } catch {
        setStatus({
          type: 'error',
          message: `Unable to send right now. Please email ${contactInfo.email} directly.`,
        });
      }
      return;
    }

    const subject = encodeURIComponent(`[Portfolio] ${values.subject.trim()}`);
    const body = encodeURIComponent(
      `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`
    );
    window.location.href = `mailto:${contactInfo.email}?subject=${subject}&body=${body}`;
    setStatus({
      type: 'success',
      message:
        'Your email client has been opened with your message pre-filled. Configure VITE_CONTACT_FORM_ENDPOINT in .env for direct submission.',
    });
  };

  const inputBase =
    'w-full border bg-paper px-3.5 py-3 text-sm text-ink placeholder:text-stone/70 transition focus:border-signal focus:outline-none';

  return (
    <form onSubmit={handleSubmit} noValidate className="editorial-card space-y-5 p-6 sm:p-9">
      <div className="border-b border-line pb-4">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-signal">
          Direct Message
        </p>
        <h3 className="mt-1 font-display text-2xl font-bold text-ink">
          Write a note
        </h3>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-stone"
          >
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={handleChange}
            placeholder="Your name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'error-name' : undefined}
            className={`${inputBase} ${errors.name ? 'border-signal' : 'border-line-strong'}`}
          />
          {errors.name && (
            <p id="error-name" className="mt-1.5 flex items-center gap-1 text-xs text-signal">
              <AlertCircle className="h-3.5 w-3.5" />
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-stone"
          >
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={handleChange}
            placeholder="you@company.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'error-email' : undefined}
            className={`${inputBase} ${errors.email ? 'border-signal' : 'border-line-strong'}`}
          />
          {errors.email && (
            <p id="error-email" className="mt-1.5 flex items-center gap-1 text-xs text-signal">
              <AlertCircle className="h-3.5 w-3.5" />
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-subject"
          className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-stone"
        >
          Subject
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          value={values.subject}
          onChange={handleChange}
          placeholder="Data Analyst Opportunity / Project Inquiry"
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={errors.subject ? 'error-subject' : undefined}
          className={`${inputBase} ${errors.subject ? 'border-signal' : 'border-line-strong'}`}
        />
        {errors.subject && (
          <p id="error-subject" className="mt-1.5 flex items-center gap-1 text-xs text-signal">
            <AlertCircle className="h-3.5 w-3.5" />
            {errors.subject}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-stone"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          value={values.message}
          onChange={handleChange}
          placeholder="Share details about the opportunity, project, or question..."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'error-message' : undefined}
          className={`${inputBase} resize-none ${errors.message ? 'border-signal' : 'border-line-strong'}`}
        />
        {errors.message && (
          <p id="error-message" className="mt-1.5 flex items-center gap-1 text-xs text-signal">
            <AlertCircle className="h-3.5 w-3.5" />
            {errors.message}
          </p>
        )}
      </div>

      {status.type !== 'idle' && (
        <div
          role="status"
          className={`flex items-start gap-2.5 border p-3.5 text-xs leading-relaxed sm:text-sm ${
            status.type === 'error'
              ? 'border-signal bg-accent-soft text-ink'
              : 'border-ink bg-surface text-ink'
          }`}
        >
          {status.type === 'error' ? (
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-signal" />
          ) : (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-signal" />
          )}
          <span>{status.message}</span>
        </div>
      )}

      <MagneticButton
        type="submit"
        disabled={status.type === 'submitting'}
        className="editorial-btn-primary inline-flex w-full items-center justify-center gap-2 rounded-editorial px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-wider disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        <Send className="h-3.5 w-3.5" />
        {status.type === 'submitting' ? 'Sending...' : 'Send Message'}
      </MagneticButton>
    </form>
  );
}



================================================
FILE: src/components/ExperienceTimeline.jsx
================================================
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

/**
 * Reusable editorial timeline driven by src/data/experience.js
 * with GSAP ScrollTrigger animated vertical progress rail.
 */
export default function ExperienceTimeline({ items = [] }) {
  const containerRef = useRef(null);
  const railFillRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !containerRef.current || !railFillRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        railFillRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 78%',
            end: 'bottom 70%',
            scrub: 0.35,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion, items.length]);

  if (items.length === 0) {
    return (
      <p className="border border-dashed border-line-strong p-6 text-sm text-stone">
        No experience entries configured yet. Add items in <code>src/data/experience.js</code>.
      </p>
    );
  }

  return (
    <div ref={containerRef} className="relative space-y-6">
      {/* Base timeline rail */}
      <div
        aria-hidden="true"
        className="absolute bottom-3 left-5 top-3 hidden w-px bg-line md:block"
      />
      {/* Animated ScrollTrigger accent fill rail */}
      <div
        ref={railFillRef}
        aria-hidden="true"
        className="absolute bottom-3 left-[19.5px] top-3 hidden w-[2px] origin-top bg-signal md:block"
      />

      {items.map((item, idx) => (
        <motion.article
          key={item.id || `${item.role}-${idx}`}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="relative md:pl-14"
        >
          <span
            aria-hidden="true"
            className="absolute left-0 top-7 hidden h-10 w-10 items-center justify-center border border-ink bg-paper text-signal transition-colors duration-200 theme-surface md:flex"
          >
            <Briefcase className="h-4 w-4" />
          </span>

          <div className="editorial-card p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-4 border-b border-line pb-5 sm:flex-row sm:items-start">
              <div>
                <div className="mb-2 flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em]">
                  {item.index && <span className="font-semibold text-signal">{item.index}</span>}
                  {item.type && <span className="text-stone">{item.type}</span>}
                </div>
                <h3 className="font-display text-2xl font-bold tracking-tight text-ink">
                  {item.role}
                </h3>
                <p className="mt-1 text-base font-medium text-ink/90">
                  {item.organization}
                </p>
              </div>

              <div className="flex flex-col gap-1 font-mono text-xs text-stone sm:items-end">
                {item.period && (
                  <span className="inline-flex items-center gap-1.5 text-ink">
                    <Calendar className="h-3.5 w-3.5 text-signal" />
                    {item.period}
                  </span>
                )}
                {item.duration && <span>Duration: {item.duration}</span>}
                {item.location && (
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3 w-3 text-signal" />
                    {item.location}
                  </span>
                )}
              </div>
            </div>

            {item.description && (
              <p className="mt-5 text-sm leading-relaxed text-stone sm:text-base">
                {item.description}
              </p>
            )}

            {item.highlights && item.highlights.length > 0 && (
              <ul className="mt-4 space-y-2 text-sm text-ink">
                {item.highlights.map((point, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-signal" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            )}

            {item.skills && item.skills.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-1.5">
                {item.skills.map((skill) => (
                  <span key={skill} className="editorial-tag px-2.5 py-1 font-mono text-[11px]">
                    {skill}
                  </span>
                ))}
              </div>
            )}
          </div>
        </motion.article>
      ))}
    </div>
  );
}



================================================
FILE: src/components/Footer.jsx
================================================
import { ArrowUp, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { navigation } from '../data/navigation';
import { profile } from '../data/profile';
import { socials } from '../data/socials';

const iconMap = {
  mail: Mail,
  github: Github,
  linkedin: Linkedin,
  phone: Phone,
};

export default function Footer() {
  const footerLinks = navigation.filter((item) => item.showInFooter !== false);
  const activeSocials = socials.filter((s) => Boolean(s.url));

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="border-t border-line bg-paper py-12">
      <div className="editorial-container">
        <div className="grid gap-10 md:grid-cols-12 md:items-start">
          <div className="md:col-span-5">
            <p className="font-display text-2xl font-bold tracking-tight text-ink">
              {profile.fullName}
              <span className="text-signal">.</span>
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-stone">
              {profile.title} — {profile.location}
            </p>
            {profile.footerNote && (
              <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-stone">
                {profile.footerNote}
              </p>
            )}
          </div>

          <div className="md:col-span-4">
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-stone">
              Navigation
            </p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {footerLinks.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="text-ink transition hover:text-signal"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col items-start justify-between gap-4 md:col-span-3 md:items-end">
            <div className="flex flex-wrap items-center gap-2">
              {activeSocials.map((item) => {
                const Icon = iconMap[item.icon] || Mail;
                return (
                  <a
                    key={item.id}
                    href={item.url}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    aria-label={item.label}
                    className="flex h-9 w-9 items-center justify-center border border-line text-ink transition hover:border-signal hover:text-signal"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
              <button
                type="button"
                onClick={scrollTop}
                aria-label="Back to top"
                className="flex h-9 w-9 items-center justify-center border border-ink bg-ink text-paper transition hover:border-signal hover:bg-signal hover:text-accent-contrast"
              >
                <ArrowUp className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-line pt-6 font-mono text-[11px] uppercase tracking-wider text-stone sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} {profile.fullName}</span>
          <span>Data-Driven Portfolio Architecture</span>
        </div>
      </div>
    </footer>
  );
}



================================================
FILE: src/components/MagneticButton.jsx
================================================
import { useRef, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

/**
 * Subtle magnetic button/link micro-interaction for primary CTAs.
 * Moves gently toward the cursor on desktop while respecting reduced motion.
 */
export default function MagneticButton({
  children,
  strength = 0.22,
  className = '',
  as: Component = 'button',
  ...props
}) {
  const ref = useRef(null);
  const reducedMotion = useReducedMotion();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (reducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    setOffset({
      x: Math.max(-10, Math.min(10, dx * strength)),
      y: Math.max(-8, Math.min(8, dy * strength)),
    });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  return (
    <Component
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `translate3d(${offset.x.toFixed(2)}px, ${offset.y.toFixed(2)}px, 0)`,
        transition:
          offset.x === 0 && offset.y === 0
            ? 'transform 340ms cubic-bezier(0.22, 1, 0.36, 1)'
            : 'transform 110ms ease-out',
      }}
      className={className}
      {...props}
    >
      {children}
    </Component>
  );
}



================================================
FILE: src/components/Navbar.jsx
================================================
import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { navigation } from '../data/navigation';
import { profile } from '../data/profile';
import { siteConfig } from '../config/site';
import ThemeToggle from './ThemeToggle';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = useMemo(
    () => navigation.filter((item) => item.showInNav !== false),
    []
  );
  const resumeHref = siteConfig.resumeUrl || profile.resumeUrl;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
      if (window.scrollY < 160) setActiveId('');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const targets = navItems.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (targets.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: [0.1, 0.25, 0.5] }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [navItems]);

  const handleNav = (e, id) => {
    e.preventDefault();
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveId(id);
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-200 ${
        scrolled
          ? 'border-b border-line bg-paper/95 py-3 backdrop-blur-sm'
          : 'border-b border-transparent bg-paper/80 py-5 backdrop-blur-[2px]'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="editorial-container flex items-center justify-between gap-4"
      >
        {/* Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => handleNav(e, 'home')}
          className="group flex items-center gap-2.5 text-ink"
          aria-label={`${profile.fullName} — Home`}
        >
          <span className="flex h-8 w-8 items-center justify-center border border-ink font-display text-xs font-bold tracking-tight transition-colors group-hover:border-signal group-hover:bg-signal group-hover:text-accent-contrast">
            {profile.initials}
          </span>
          <span className="font-display text-base font-bold tracking-tight">
            {profile.fullName}
            <span className="text-signal">.</span>
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => handleNav(e, item.id)}
                  className={`relative py-1 text-sm font-medium transition-colors ${
                    isActive ? 'text-ink' : 'text-stone hover:text-ink'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavUnderline"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-signal"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right Controls: Theme Toggle + Resume CTA */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <ThemeToggle />
          {resumeHref && (
            <a
              href={resumeHref}
              download={profile.resumeFileName || 'Resume.pdf'}
              className="editorial-btn-secondary inline-flex items-center gap-1.5 rounded-editorial px-3.5 py-2 font-mono text-xs font-medium uppercase tracking-wider"
            >
              Resume
              <ArrowUpRight className="h-3.5 w-3.5 text-signal" />
            </a>
          )}
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex h-9 w-9 items-center justify-center border border-line-strong bg-surface-elevated text-ink transition hover:border-ink"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-b border-line bg-paper lg:hidden"
          >
            <div className="editorial-container flex flex-col gap-1 py-4">
              {navItems.map((item, idx) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => handleNav(e, item.id)}
                    className={`flex items-center justify-between border-b border-line py-3 text-sm font-medium last:border-b-0 ${
                      isActive ? 'text-signal' : 'text-ink'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs text-stone">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </a>
                );
              })}
              {resumeHref && (
                <a
                  href={resumeHref}
                  download={profile.resumeFileName || 'Resume.pdf'}
                  className="editorial-btn-primary mt-3 inline-flex items-center justify-center gap-2 rounded-editorial px-4 py-3 font-mono text-xs font-medium uppercase tracking-wider"
                >
                  Download Resume
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}



================================================
FILE: src/components/ProjectCard.jsx
================================================
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import TiltCard from './TiltCard';
import { useThemeColors } from '../hooks/useThemeColors';

/**
 * Architectural editorial diagram shown when a project doesn't specify a custom image.
 * Colors come live from CSS theme variables.
 */
function ProjectSchematic({ variant = 'default' }) {
  const colors = useThemeColors();

  return (
    <div className="editorial-grid-lines relative flex h-52 w-full items-center justify-center overflow-hidden border-b border-line bg-surface theme-surface">
      {variant === 'regression' ? (
        <svg
          viewBox="0 0 360 170"
          className="h-full w-full p-5 transition-transform duration-500 ease-out group-hover:scale-[1.06]"
          fill="none"
          aria-hidden="true"
        >
          <line x1="28" y1="142" x2="332" y2="142" stroke={colors.border} strokeWidth="1.2" />
          <line x1="28" y1="24" x2="28" y2="142" stroke={colors.border} strokeWidth="1.2" />
          {/* Scatter points */}
          {[
            [56, 126], [78, 114], [102, 119], [124, 96], [148, 102],
            [176, 84], [198, 72], [224, 80], [250, 56], [278, 48], [306, 36],
          ].map(([x, y], i) => (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={i === 7 || i === 10 ? 5 : 3.5}
              fill={i === 7 || i === 10 ? colors.accent : colors.text}
            />
          ))}
          {/* Fitted curve */}
          <path
            d="M42 132 C108 112, 198 78, 322 30"
            stroke={colors.accent}
            strokeWidth="1.8"
          />
        </svg>
      ) : variant === 'network' ? (
        <svg
          viewBox="0 0 360 170"
          className="h-full w-full p-5 transition-transform duration-500 ease-out group-hover:scale-[1.06]"
          fill="none"
          aria-hidden="true"
        >
          <g stroke={colors.border} strokeWidth="1.2">
            <line x1="78" y1="118" x2="178" y2="52" />
            <line x1="178" y1="52" x2="282" y2="86" />
            <line x1="178" y1="52" x2="218" y2="132" />
            <line x1="78" y1="118" x2="218" y2="132" />
            <line x1="218" y1="132" x2="282" y2="86" />
            <line x1="282" y1="86" x2="314" y2="38" />
          </g>
          {[
            [78, 118, 6, colors.text],
            [178, 52, 9, colors.accent],
            [282, 86, 6.5, colors.text],
            [218, 132, 5.5, colors.secondary],
            [314, 38, 6, colors.accent],
          ].map(([cx, cy, r, fill], idx) => (
            <circle key={idx} cx={cx} cy={cy} r={r} fill={fill} />
          ))}
        </svg>
      ) : (
        <svg viewBox="0 0 360 170" className="h-full w-full p-6" fill="none" aria-hidden="true">
          <rect x="65" y="34" width="230" height="102" stroke={colors.text} strokeWidth="1.2" strokeOpacity="0.4" />
          <line x1="65" y1="68" x2="295" y2="68" stroke={colors.border} strokeWidth="1" />
          <line x1="145" y1="34" x2="145" y2="136" stroke={colors.border} strokeWidth="1" />
          <circle cx="242" cy="85" r="14" fill={colors.accent} />
        </svg>
      )}
    </div>
  );
}

/**
 * Reusable editorial ProjectCard with subtle 3D tilt hover and optional media/links.
 */
export default function ProjectCard({ project, onOpenDetails }) {
  const hasImage = Boolean(project.image);

  return (
    <TiltCard as="article" maxTilt={3.5} className="group flex h-full flex-col overflow-hidden">
      {/* Visual header: image (lazy-loaded) or dynamic theme-aware schematic */}
      <div className="relative overflow-hidden">
        {hasImage ? (
          <div className="h-52 w-full overflow-hidden border-b border-line bg-surface">
            <img
              src={project.image}
              alt={project.title}
              loading="lazy"
              className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
            />
          </div>
        ) : (
          <ProjectSchematic variant={project.visualVariant} />
        )}

        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between p-4">
          <span className="border border-line-strong bg-paper/95 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-ink">
            {project.index ? `${project.index} · ` : ''}
            {project.category || 'Project'}
          </span>
          {project.status && (
            <span className="border border-line bg-paper/95 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-stone">
              {project.status}
            </span>
          )}
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div>
          <h3 className="font-display text-2xl font-bold tracking-tight text-ink">
            {project.title}
          </h3>
          {project.subtitle && (
            <p className="mt-1 font-mono text-xs uppercase tracking-wider text-signal">
              {project.subtitle}
            </p>
          )}
          <p className="mt-3.5 text-sm leading-relaxed text-stone">
            {project.description}
          </p>
        </div>

        {/* Highlights preview */}
        {project.highlights && project.highlights.length > 0 && (
          <ul className="mt-5 space-y-2 border-t border-line pt-4 text-sm leading-relaxed text-ink/85">
            {project.highlights.slice(0, 3).map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-signal" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}

        {/* Technology tags */}
        {project.technologies && project.technologies.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="editorial-tag px-2.5 py-1 font-mono text-[11px]"
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        {/* Actions */}
        <div className="mt-auto pt-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
          <button
            type="button"
            onClick={() => onOpenDetails(project)}
            className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-ink transition hover:text-signal"
          >
            Case Details
            <ArrowUpRight className="h-4 w-4 text-signal" />
          </button>

          <div className="flex items-center gap-2">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} GitHub repository`}
                className="inline-flex items-center gap-1.5 border border-line-strong px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-ink transition hover:border-ink"
              >
                <Github className="h-3.5 w-3.5" />
                Code
              </a>
            ) : null}

            {project.demoUrl ? (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} live demo`}
                className="editorial-btn-primary inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Demo
              </a>
            ) : null}
          </div>
          </div>
        </div>
      </div>
    </TiltCard>
  );
}



================================================
FILE: src/components/ProjectModal.jsx
================================================
import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ExternalLink, Github, X } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-dialog-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto border border-ink bg-paper p-6 sm:p-9"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center border border-line-strong text-ink transition hover:border-signal hover:bg-signal hover:text-accent-contrast"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="pr-12">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-signal">
                {project.index ? `${project.index} / ` : ''}
                {project.category || 'Project'}
                {project.status ? ` · ${project.status}` : ''}
              </p>
              <h3
                id="project-dialog-title"
                className="mt-2 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl"
              >
                {project.title}
              </h3>
              {project.subtitle && (
                <p className="mt-1 text-sm text-stone">{project.subtitle}</p>
              )}
            </div>

            {project.image && (
              <div className="mt-6 overflow-hidden border border-line">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="max-h-72 w-full object-cover"
                />
              </div>
            )}

            <p className="mt-5 text-sm leading-relaxed text-ink/90 sm:text-base">
              {project.description}
            </p>

            {project.highlights && project.highlights.length > 0 && (
              <div className="mt-6 border-t border-line pt-5">
                <h4 className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-stone">
                  Implementation Notes
                </h4>
                <ul className="space-y-2.5">
                  {project.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-ink">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-signal" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {project.architecture && project.architecture.length > 0 && (
              <div className="mt-6 border-t border-line pt-5">
                <h4 className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-stone">
                  System Flow
                </h4>
                <div className="grid gap-3 sm:grid-cols-2">
                  {project.architecture.map((node) => (
                    <div
                      key={node.step}
                      className="border border-line bg-surface-elevated p-3.5"
                    >
                      <p className="font-mono text-[11px] font-semibold text-signal">
                        {node.step} · {node.label}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-stone">
                        {node.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {project.technologies && project.technologies.length > 0 && (
              <div className="mt-6 border-t border-line pt-5">
                <h4 className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-stone">
                  Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="editorial-tag px-2.5 py-1 font-mono text-xs text-ink"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-line pt-5">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-btn-primary inline-flex items-center gap-2 px-4 py-2.5 font-mono text-xs font-medium uppercase tracking-wider"
                >
                  <Github className="h-4 w-4" />
                  View Repository
                </a>
              ) : (
                <span className="border border-dashed border-line-strong px-3.5 py-2 font-mono text-[11px] text-stone">
                  Repository URL configurable in src/data/projects.js or .env
                </span>
              )}

              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-btn-secondary inline-flex items-center gap-2 px-4 py-2.5 font-mono text-xs font-medium uppercase tracking-wider"
                >
                  <ExternalLink className="h-4 w-4" />
                  Live Demo
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}



================================================
FILE: src/components/SectionHeader.jsx
================================================
import { motion } from 'framer-motion';

export default function SectionHeader({ index, eyebrow, title, serifAccent, description, id }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="mb-12 grid gap-5 border-b border-line pb-8 md:mb-14 md:grid-cols-12 md:items-end"
    >
      <div className="md:col-span-8">
        <div className="mb-3 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-stone">
          {index && <span className="font-semibold text-signal">{index}</span>}
          {index && <span className="h-px w-6 bg-line-strong" aria-hidden="true" />}
          <span>{eyebrow}</span>
        </div>
        <h2
          id={id}
          className="font-display text-3xl font-bold leading-[1.08] tracking-tight text-ink sm:text-4xl lg:text-[2.85rem]"
        >
          {title}{' '}
          {serifAccent && (
            <span className="font-serif font-normal italic text-signal">
              {serifAccent}
            </span>
          )}
        </h2>
      </div>
      {description && (
        <p className="text-sm leading-relaxed text-stone sm:text-base md:col-span-4">
          {description}
        </p>
      )}
    </motion.div>
  );
}



================================================
FILE: src/components/SkillsGrid.jsx
================================================
import { motion } from 'framer-motion';
import {
  BarChart3,
  BrainCircuit,
  Code2,
  Database,
  Layers,
  Terminal,
  Wrench,
} from 'lucide-react';

const iconMap = {
  brain: BrainCircuit,
  database: Database,
  code: Code2,
  barChart: BarChart3,
  layers: Layers,
  wrench: Wrench,
  terminal: Terminal,
};

/**
 * Reusable categorized Skills grid driven entirely by src/data/skills.js.
 * Gracefully handles optional `description`, `icon`, `index`, and `proficiency`.
 */
export default function SkillsGrid({ categories = [] }) {
  if (categories.length === 0) {
    return (
      <p className="border border-dashed border-line-strong p-6 text-sm text-stone">
        No skills configured yet. Add entries in <code>src/data/skills.js</code>.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {categories.map((category, idx) => {
        const CategoryIcon = iconMap[category.icon] || Layers;
        return (
          <motion.article
            key={category.id || category.title}
            layout
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: idx * 0.05 }}
            className="editorial-card flex flex-col p-6 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-line pb-5">
              <div>
                {category.index && (
                  <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-signal">
                    {category.index}
                  </p>
                )}
                <h3 className="mt-1 font-display text-2xl font-bold tracking-tight text-ink">
                  {category.title}
                </h3>
                {category.description && (
                  <p className="mt-2 text-sm leading-relaxed text-stone">
                    {category.description}
                  </p>
                )}
              </div>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-line bg-paper text-ink">
                <CategoryIcon className="h-4 w-4" />
              </span>
            </div>

            <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {(category.skills || []).map((skill, sIdx) => {
                const name = typeof skill === 'string' ? skill : skill.name;
                const SkillIcon =
                  typeof skill === 'object' && skill.icon
                    ? iconMap[skill.icon] || Terminal
                    : Terminal;
                const proficiency =
                  typeof skill === 'object' ? skill.proficiency : '';

                return (
                  <motion.li
                    key={name}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.32, delay: sIdx * 0.03 }}
                    className="group/skill flex items-center justify-between gap-3 border border-line bg-paper px-3.5 py-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-ink"
                  >
                    <span className="flex min-w-0 items-center gap-2.5 text-sm font-medium text-ink">
                      <SkillIcon className="h-3.5 w-3.5 shrink-0 text-signal transition-transform duration-200 group-hover/skill:scale-110" />
                      <span className="truncate">{name}</span>
                    </span>
                    {proficiency && (
                      <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-stone">
                        {proficiency}
                      </span>
                    )}
                  </motion.li>
                );
              })}
            </ul>
          </motion.article>
        );
      })}
    </div>
  );
}



================================================
FILE: src/components/ThemeToggle.jsx
================================================
import { AnimatePresence, motion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';

/**
 * Accessible Light/Dark theme switcher with smooth Sun/Moon morph animation.
 */
export default function ThemeToggle({ className = '' }) {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      aria-pressed={isDark}
      title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      className={`relative flex h-9 w-9 items-center justify-center overflow-hidden border border-line-strong bg-surface-elevated text-ink transition-colors duration-200 hover:border-signal hover:text-signal ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        {isDark ? (
          <motion.span
            key="sun"
            initial={{ opacity: 0, rotate: -70, scale: 0.6 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 70, scale: 0.6 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center justify-center"
          >
            <Sun className="h-4 w-4 text-signal" strokeWidth={2} />
          </motion.span>
        ) : (
          <motion.span
            key="moon"
            initial={{ opacity: 0, rotate: 70, scale: 0.6 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: -70, scale: 0.6 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center justify-center"
          >
            <Moon className="h-4 w-4 text-ink" strokeWidth={2} />
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}



================================================
FILE: src/components/TiltCard.jsx
================================================
import { useRef, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

/**
 * Restrained 3D tilt container for editorial project/feature cards.
 * Keeps motion minimal and honors prefers-reduced-motion.
 */
export default function TiltCard({
  children,
  className = '',
  maxTilt = 4,
  enabled = true,
  as: Component = 'div',
  ...props
}) {
  const ref = useRef(null);
  const reducedMotion = useReducedMotion();
  const [transformStyle, setTransformStyle] = useState({});

  const onMouseMove = (e) => {
    if (reducedMotion || !enabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateX = (0.5 - py) * (maxTilt * 2);
    const rotateY = (px - 0.5) * (maxTilt * 2);
    setTransformStyle({
      transform: `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(0)`,
      transition: 'transform 140ms ease-out',
    });
  };

  const onMouseLeave = () => {
    if (!enabled) return;
    setTransformStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0)',
      transition: 'transform 340ms cubic-bezier(0.22, 1, 0.36, 1)',
    });
  };

  return (
    <Component
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={transformStyle}
      className={`editorial-card min-w-0 max-w-full ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}



================================================
FILE: src/components/three/DataCubeCanvas.jsx
================================================
import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useWebGLSupport } from '../../hooks/useWebGLSupport';
import { useThemeColors } from '../../hooks/useThemeColors';
import { EditorialFallbackVisual, SceneErrorBoundary } from './SceneErrorBoundary';

const DataCubeScene = lazy(() => import('./DataCubeScene'));

export default function DataCubeCanvas({ className = 'h-72' }) {
  const reducedMotion = useReducedMotion();
  const webglSupported = useWebGLSupport();
  const themeColors = useThemeColors();
  const [contextLost, setContextLost] = useState(false);
  const cleanupRef = useRef(null);

  useEffect(() => () => cleanupRef.current?.(), []);

  if (!webglSupported || contextLost) {
    return (
      <div className={`w-full ${className}`}>
        <EditorialFallbackVisual variant="cube" />
      </div>
    );
  }

  return (
    <SceneErrorBoundary variant="cube" fallback={<EditorialFallbackVisual variant="cube" />}>
      <div
        className={`relative w-full min-w-0 max-w-full cursor-grab overflow-hidden active:cursor-grabbing ${className}`}
        role="img"
        aria-label="Interactive 3D data cube matrix"
      >
        <Suspense fallback={<EditorialFallbackVisual variant="cube" />}>
          <Canvas
            style={{ width: '100%', height: '100%', display: 'block' }}
            dpr={[1, 1.5]}
            camera={{ position: [0, 0.3, 5.4], fov: 40 }}
            gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
            frameloop={reducedMotion ? 'demand' : 'always'}
            onCreated={({ gl }) => {
              cleanupRef.current?.();
              const onLost = (e) => {
                e.preventDefault();
                setContextLost(true);
              };
              const onRestored = () => setContextLost(false);
              gl.domElement.addEventListener('webglcontextlost', onLost);
              gl.domElement.addEventListener('webglcontextrestored', onRestored);
              cleanupRef.current = () => {
                gl.domElement.removeEventListener('webglcontextlost', onLost);
                gl.domElement.removeEventListener('webglcontextrestored', onRestored);
              };
            }}
          >
            <DataCubeScene themeColors={themeColors} reducedMotion={reducedMotion} />
          </Canvas>
        </Suspense>
      </div>
    </SceneErrorBoundary>
  );
}



================================================
FILE: src/components/three/DataCubeScene.jsx
================================================
import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Float, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Interactive 3D Data Cube (3x3x3 matrix voxel assembly)
 * Represents structured tabular data, SQL schemas, and multi-dimensional analytics.
 */
function VoxelDataCube({ themeColors, reducedMotion }) {
  const groupRef = useRef();
  const cageRef = useRef();
  const { invalidate } = useThree();
  const isDark = Boolean(themeColors.isDark);

  useEffect(() => {
    invalidate();
  }, [invalidate, isDark, themeColors.background, themeColors.text, themeColors.accent]);

  // Compute 3x3x3 voxel positions (skipping corners randomly for open architectural look)
  const cells = useMemo(() => {
    const coords = [-0.62, 0, 0.62];
    const items = [];
    const accentSet = new Set(['0,0,0', '1,1,-1', '-1,1,1', '1,-1,0']);
    const hollowSet = new Set(['-1,-1,-1', '1,-1,-1', '-1,1,-1']);

    coords.forEach((x, xi) => {
      coords.forEach((y, yi) => {
        coords.forEach((z, zi) => {
          const key = `${xi - 1},${yi - 1},${zi - 1}`;
          if (hollowSet.has(key)) return;
          items.push({
            key,
            pos: [x, y, z],
            isAccent: accentSet.has(key),
            isCore: key === '0,0,0',
          });
        });
      });
    });
    return items;
  }, []);

  const ringPoints = useMemo(() => {
    const count = 42;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const a = (i / count) * Math.PI * 2;
      const r = 1.9 + (i % 3) * 0.14;
      pos[i * 3] = Math.cos(a) * r;
      pos[i * 3 + 1] = Math.sin(a * 2) * 0.35;
      pos[i * 3 + 2] = Math.sin(a) * r;
    }
    return pos;
  }, []);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const dt = Math.min(delta, 0.05);
    if (groupRef.current) {
      groupRef.current.rotation.y += dt * 0.22;
      const targetX = 0.28 + state.pointer.y * 0.18;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, dt * 2.5);
    }
    if (cageRef.current) {
      cageRef.current.rotation.y -= dt * 0.09;
      cageRef.current.rotation.z += dt * 0.05;
    }
  });

  return (
    <Float speed={reducedMotion ? 0 : 1.3} rotationIntensity={0.08} floatIntensity={0.22}>
      <group ref={groupRef} scale={0.92}>
        {cells.map((cell) => (
          <mesh key={cell.key} position={cell.pos} scale={cell.isCore ? 1.05 : 0.9}>
            <boxGeometry args={[0.42, 0.42, 0.42]} />
            {cell.isAccent ? (
              <meshStandardMaterial
                color={themeColors.accent}
                emissive={themeColors.accent}
                emissiveIntensity={isDark ? 0.6 : 0.12}
                roughness={0.3}
                metalness={0.12}
              />
            ) : (
              <meshStandardMaterial
                color={isDark ? themeColors.surface : themeColors.surfaceElevated}
                roughness={isDark ? 0.42 : 0.68}
                metalness={isDark ? 0.28 : 0.05}
                transparent
                opacity={isDark ? 0.86 : 0.92}
              />
            )}
          </mesh>
        ))}

        {/* Crisp outer architectural wireframe cage */}
        <mesh ref={cageRef}>
          <boxGeometry args={[2.16, 2.16, 2.16]} />
          <meshBasicMaterial
            color={themeColors.text}
            wireframe
            transparent
            opacity={isDark ? 0.36 : 0.42}
          />
        </mesh>

        {/* Orbiting data nodes */}
        <points>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              array={ringPoints}
              count={ringPoints.length / 3}
              itemSize={3}
            />
          </bufferGeometry>
          <pointsMaterial
            color={themeColors.accent}
            size={0.055}
            transparent
            opacity={isDark ? 0.85 : 0.7}
            sizeAttenuation
          />
        </points>
      </group>
    </Float>
  );
}

export default function DataCubeScene({ themeColors, reducedMotion = false }) {
  const isDark = Boolean(themeColors.isDark);
  return (
    <>
      <ambientLight intensity={isDark ? 0.55 : 0.88} />
      <directionalLight
        position={[5, 6, 5]}
        intensity={isDark ? 1.2 : 1.1}
        color={isDark ? themeColors.text : themeColors.background}
      />
      <pointLight
        position={[-4, -2, 3]}
        intensity={isDark ? 0.95 : 0.35}
        color={isDark ? themeColors.accent : themeColors.secondary}
      />
      <VoxelDataCube themeColors={themeColors} reducedMotion={reducedMotion} />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.05}
        rotateSpeed={0.5}
      />
    </>
  );
}



================================================
FILE: src/components/three/GlassCrystalCanvas.jsx
================================================
import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useWebGLSupport } from '../../hooks/useWebGLSupport';
import { useThemeColors } from '../../hooks/useThemeColors';
import { EditorialFallbackVisual, SceneErrorBoundary } from './SceneErrorBoundary';

// Replaces the former Geometric Crystal with the adapted 3D Laptop scene
const LaptopScene = lazy(() => import('./LaptopScene'));

export default function GlassCrystalCanvas({ className = 'h-64' }) {
  const reducedMotion = useReducedMotion();
  const webglSupported = useWebGLSupport();
  const themeColors = useThemeColors();
  const [contextLost, setContextLost] = useState(false);
  const cleanupRef = useRef(null);

  useEffect(() => () => cleanupRef.current?.(), []);

  if (!webglSupported || contextLost) {
    return (
      <div className={`w-full ${className}`}>
        <EditorialFallbackVisual variant="laptop" />
      </div>
    );
  }

  return (
    <SceneErrorBoundary variant="laptop" fallback={<EditorialFallbackVisual variant="laptop" />}>
      <div
        className={`relative w-full min-w-0 max-w-full cursor-grab overflow-hidden active:cursor-grabbing ${className}`}
        role="img"
        aria-label="Interactive 3D laptop displaying a data analysis workspace"
      >
        <Suspense fallback={<EditorialFallbackVisual variant="laptop" />}>
          <Canvas
            style={{ width: '100%', height: '100%', display: 'block' }}
            dpr={[1, 1.5]}
            camera={{ position: [0, 0.35, 5.2], fov: 38 }}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
            frameloop={reducedMotion ? 'demand' : 'always'}
            onCreated={({ gl }) => {
              cleanupRef.current?.();
              const onLost = (e) => {
                e.preventDefault();
                setContextLost(true);
              };
              const onRestored = () => setContextLost(false);
              gl.domElement.addEventListener('webglcontextlost', onLost);
              gl.domElement.addEventListener('webglcontextrestored', onRestored);
              cleanupRef.current = () => {
                gl.domElement.removeEventListener('webglcontextlost', onLost);
                gl.domElement.removeEventListener('webglcontextrestored', onRestored);
              };
            }}
          >
            <LaptopScene themeColors={themeColors} reducedMotion={reducedMotion} />
          </Canvas>
        </Suspense>
      </div>
    </SceneErrorBoundary>
  );
}



================================================
FILE: src/components/three/HeroSculptureCanvas.jsx
================================================
import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useWebGLSupport } from '../../hooks/useWebGLSupport';
import { useThemeColors } from '../../hooks/useThemeColors';
import { EditorialFallbackVisual, SceneErrorBoundary } from './SceneErrorBoundary';

const HeroSculptureScene = lazy(() => import('./HeroSculptureScene'));

export default function HeroSculptureCanvas() {
  const reducedMotion = useReducedMotion();
  const webglSupported = useWebGLSupport();
  const themeColors = useThemeColors();
  const [contextLost, setContextLost] = useState(false);
  const cleanupRef = useRef(null);

  useEffect(() => () => cleanupRef.current?.(), []);

  if (!webglSupported || contextLost) {
    return <EditorialFallbackVisual />;
  }

  return (
    <SceneErrorBoundary fallback={<EditorialFallbackVisual />}>
      <div
        className="relative h-full w-full min-w-0 max-w-full cursor-grab overflow-hidden active:cursor-grabbing"
        role="img"
        aria-label="Interactive 3D architectural data sculpture"
      >
        <Suspense fallback={<EditorialFallbackVisual />}>
          <Canvas
            style={{ width: '100%', height: '100%', display: 'block' }}
            dpr={[1, 1.5]}
            camera={{ position: [0, 0.25, 6.2], fov: 42 }}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
            frameloop={reducedMotion ? 'demand' : 'always'}
            onCreated={({ gl }) => {
              cleanupRef.current?.();
              const onLost = (e) => {
                e.preventDefault();
                setContextLost(true);
              };
              const onRestored = () => setContextLost(false);
              gl.domElement.addEventListener('webglcontextlost', onLost);
              gl.domElement.addEventListener('webglcontextrestored', onRestored);
              cleanupRef.current = () => {
                gl.domElement.removeEventListener('webglcontextlost', onLost);
                gl.domElement.removeEventListener('webglcontextrestored', onRestored);
              };
            }}
          >
            <HeroSculptureScene themeColors={themeColors} reducedMotion={reducedMotion} />
          </Canvas>
        </Suspense>
      </div>
    </SceneErrorBoundary>
  );
}



================================================
FILE: src/components/three/HeroSculptureScene.jsx
================================================
import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Float, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { mixHex } from '../../config/theme';

/**
 * Hero 3D Visual: Abstract Orbital Data Sphere
 * Combines connected particle network, orbiting analytics bars, glass core
 * shell, calibrated rings, and subtle theme-adaptive emissive accent lighting.
 */
function OrbitalDataSphere({ themeColors, reducedMotion }) {
  const rootRef = useRef();
  const coreRef = useRef();
  const ringARef = useRef();
  const ringBRef = useRef();
  const orbitParticlesRef = useRef();
  const barsRef = useRef();
  const { invalidate } = useThree();

  const isDark = Boolean(themeColors.isDark);

  useEffect(() => {
    invalidate();
  }, [invalidate, isDark, themeColors.background, themeColors.text, themeColors.accent]);

  const plateColor = useMemo(
    () =>
      isDark
        ? mixHex(themeColors.surface, themeColors.text, 0.08)
        : mixHex(themeColors.background, themeColors.text, 0.04),
    [isDark, themeColors.background, themeColors.surface, themeColors.text]
  );

  // Connected particle lattice
  const { pointsPos, linesPos, accentPtsPos } = useMemo(() => {
    const count = 48;
    const radius = 1.92;
    const pts = [];
    const golden = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < count; i += 1) {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = golden * i;
      pts.push(
        new THREE.Vector3(Math.cos(theta) * r * radius, y * radius, Math.sin(theta) * r * radius)
      );
    }

    const pos = new Float32Array(count * 3);
    const accentIndices = new Set([3, 10, 17, 25, 33, 41, 46]);
    const accentArr = [];

    pts.forEach((p, idx) => {
      pos[idx * 3] = p.x;
      pos[idx * 3 + 1] = p.y;
      pos[idx * 3 + 2] = p.z;
      if (accentIndices.has(idx)) {
        accentArr.push(p.x, p.y, p.z);
      }
    });

    const segs = [];
    const threshold = 1.18;
    for (let i = 0; i < count; i += 1) {
      for (let j = i + 1; j < count; j += 1) {
        if (pts[i].distanceTo(pts[j]) < threshold) {
          segs.push(pts[i].x, pts[i].y, pts[i].z, pts[j].x, pts[j].y, pts[j].z);
        }
      }
    }

    return {
      pointsPos: pos,
      linesPos: new Float32Array(segs),
      accentPtsPos: new Float32Array(accentArr),
    };
  }, []);

  // Orbiting ambient micro-particles (lightweight count for mobile smoothness)
  const orbitCloud = useMemo(() => {
    const total = 96;
    const pos = new Float32Array(total * 3);
    for (let i = 0; i < total; i += 1) {
      const r = 2.4 + ((i * 17.3) % 100) / 100 * 0.95;
      const theta = i * 2.39996;
      const y = (((i * 29) % 100) / 100 - 0.5) * 2.4;
      pos[i * 3] = Math.cos(theta) * r;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = Math.sin(theta) * r;
    }
    return pos;
  }, []);

  // Floating analytics visualization bars
  const bars = useMemo(() => {
    const heights = [0.38, 0.72, 0.5, 1.02, 0.64, 0.88, 0.46, 0.74, 0.58, 0.92, 0.44, 0.78];
    return heights.map((h, i) => {
      const angle = (i / heights.length) * Math.PI * 2;
      const r = 1.42;
      return {
        x: Math.cos(angle) * r,
        z: Math.sin(angle) * r,
        h,
        isHighlight: i === 3 || i === 9,
      };
    });
  }, []);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const dt = Math.min(delta, 0.05);

    if (rootRef.current) {
      rootRef.current.rotation.y += dt * 0.14;
      const targetX = state.pointer.y * 0.18;
      const targetZ = -state.pointer.x * 0.1;
      rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, targetX, dt * 2.6);
      rootRef.current.rotation.z = THREE.MathUtils.lerp(rootRef.current.rotation.z, targetZ, dt * 2.6);
    }

    if (coreRef.current) {
      coreRef.current.rotation.y -= dt * 0.25;
      coreRef.current.rotation.x += dt * 0.15;
    }

    if (ringARef.current) ringARef.current.rotation.z += dt * 0.13;
    if (ringBRef.current) ringBRef.current.rotation.z -= dt * 0.1;
    if (barsRef.current) barsRef.current.rotation.y -= dt * 0.08;
    if (orbitParticlesRef.current) orbitParticlesRef.current.rotation.y += dt * 0.06;
  });

  return (
    <Float
      speed={reducedMotion ? 0 : 1.15}
      rotationIntensity={reducedMotion ? 0 : 0.12}
      floatIntensity={reducedMotion ? 0 : 0.28}
    >
      <group ref={rootRef} scale={0.94}>
        {/* Connected particle network edges */}
        <lineSegments>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              array={linesPos}
              count={linesPos.length / 3}
              itemSize={3}
            />
          </bufferGeometry>
          <lineBasicMaterial
            color={themeColors.secondary}
            transparent
            opacity={isDark ? 0.36 : 0.28}
          />
        </lineSegments>

        {/* Primary manifold nodes */}
        <points>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              array={pointsPos}
              count={pointsPos.length / 3}
              itemSize={3}
            />
          </bufferGeometry>
          <pointsMaterial color={themeColors.text} size={0.055} sizeAttenuation />
        </points>

        {/* Highlighted accent signal nodes */}
        <points>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              array={accentPtsPos}
              count={accentPtsPos.length / 3}
              itemSize={3}
            />
          </bufferGeometry>
          <pointsMaterial color={themeColors.accent} size={0.12} sizeAttenuation />
        </points>

        {/* Orbiting ambient micro-particle halo */}
        <points ref={orbitParticlesRef}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              array={orbitCloud}
              count={orbitCloud.length / 3}
              itemSize={3}
            />
          </bufferGeometry>
          <pointsMaterial
            color={themeColors.secondary}
            size={0.032}
            transparent
            opacity={isDark ? 0.55 : 0.38}
            sizeAttenuation
          />
        </points>

        {/* Stacked hexagonal data strata */}
        {[-0.64, 0, 0.64].map((yPos, idx) => (
          <group key={yPos} position={[0, yPos, 0]} rotation={[0, idx * 0.48, 0]}>
            <mesh rotation={[-Math.PI / 2, 0, 0]}>
              <ringGeometry args={[0.92, 1.08, 6]} />
              <meshStandardMaterial
                color={plateColor}
                roughness={0.78}
                metalness={isDark ? 0.25 : 0.06}
                side={THREE.DoubleSide}
                transparent
                opacity={isDark ? 0.58 : 0.72}
              />
            </mesh>
            <mesh rotation={[-Math.PI / 2, 0, 0]}>
              <ringGeometry args={[1.075, 1.09, 6]} />
              <meshBasicMaterial
                color={themeColors.text}
                side={THREE.DoubleSide}
                transparent
                opacity={isDark ? 0.5 : 0.55}
              />
            </mesh>
          </group>
        ))}

        {/* Floating analytics visualization bars */}
        <group ref={barsRef} position={[0, -0.58, 0]}>
          {bars.map((bar, idx) => (
            <mesh key={idx} position={[bar.x, bar.h * 0.5, bar.z]}>
              <boxGeometry args={[0.045, bar.h, 0.045]} />
              <meshStandardMaterial
                color={bar.isHighlight ? themeColors.accent : themeColors.text}
                emissive={bar.isHighlight ? themeColors.accent : themeColors.background}
                emissiveIntensity={bar.isHighlight ? (isDark ? 0.65 : 0.12) : 0}
                roughness={0.45}
                metalness={isDark ? 0.2 : 0.1}
                transparent
                opacity={bar.isHighlight ? 0.96 : isDark ? 0.62 : 0.48}
              />
            </mesh>
          ))}
        </group>

        {/* Central glass-shell polyhedron + luminous accent nucleus */}
        <group ref={coreRef}>
          <mesh>
            <icosahedronGeometry args={[0.72, 0]} />
            <meshPhysicalMaterial
              color={isDark ? themeColors.surface : themeColors.surfaceElevated}
              roughness={isDark ? 0.22 : 0.32}
              metalness={isDark ? 0.24 : 0.08}
              clearcoat={0.9}
              clearcoatRoughness={0.18}
              reflectivity={0.85}
              transparent
              opacity={isDark ? 0.62 : 0.72}
            />
          </mesh>
          <mesh>
            <icosahedronGeometry args={[0.745, 0]} />
            <meshBasicMaterial
              color={themeColors.text}
              wireframe
              transparent
              opacity={isDark ? 0.65 : 0.78}
            />
          </mesh>
          <mesh position={[0.42, 0.36, 0.44]}>
            <sphereGeometry args={[0.16, 28, 28]} />
            <meshStandardMaterial
              color={themeColors.accent}
              emissive={themeColors.accent}
              emissiveIntensity={isDark ? 0.85 : 0.15}
              roughness={0.3}
              metalness={0.12}
            />
          </mesh>
        </group>

        {/* Calibrated orbital rings */}
        <group ref={ringARef} rotation={[Math.PI * 0.36, 0.25, 0]}>
          <mesh>
            <torusGeometry args={[2.28, 0.0085, 12, 120]} />
            <meshBasicMaterial color={themeColors.text} transparent opacity={isDark ? 0.48 : 0.4} />
          </mesh>
          <mesh position={[2.28, 0, 0]}>
            <sphereGeometry args={[0.07, 20, 20]} />
            <meshStandardMaterial
              color={themeColors.accent}
              emissive={themeColors.accent}
              emissiveIntensity={isDark ? 0.95 : 0.18}
              roughness={0.3}
            />
          </mesh>
        </group>

        <group ref={ringBRef} rotation={[-Math.PI * 0.3, -0.45, 0.25]}>
          <mesh>
            <torusGeometry args={[2.52, 0.007, 12, 120]} />
            <meshBasicMaterial
              color={themeColors.secondary}
              transparent
              opacity={isDark ? 0.42 : 0.35}
            />
          </mesh>
          <mesh position={[-2.52, 0, 0]}>
            <sphereGeometry args={[0.048, 16, 16]} />
            <meshStandardMaterial color={themeColors.text} roughness={0.45} />
          </mesh>
        </group>

        {/* Vertical calibration spine */}
        <mesh>
          <cylinderGeometry args={[0.006, 0.006, 4.4, 8]} />
          <meshBasicMaterial color={themeColors.text} transparent opacity={0.22} />
        </mesh>
      </group>
    </Float>
  );
}

export default function HeroSculptureScene({ themeColors, reducedMotion = false }) {
  const isDark = Boolean(themeColors.isDark);

  return (
    <>
      <ambientLight intensity={isDark ? 0.52 : 0.85} />
      <directionalLight
        position={[6, 8, 5]}
        intensity={isDark ? 1.25 : 1.15}
        color={isDark ? themeColors.text : themeColors.background}
      />
      <pointLight
        position={[-4, -2, 3]}
        intensity={isDark ? 1.1 : 0.3}
        color={isDark ? themeColors.accent : themeColors.secondary}
      />
      <OrbitalDataSphere themeColors={themeColors} reducedMotion={reducedMotion} />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.05}
        rotateSpeed={0.42}
      />
    </>
  );
}



================================================
FILE: src/components/three/LaptopScene.jsx
================================================
import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, OrbitControls, useGLTF } from '@react-three/drei';
import gsap from 'gsap';
import * as THREE from 'three';
import { mixHex } from '../../config/theme';

const MODEL_PATH = '/models/mac-noUv.glb';
const KEYBOARD_OVERLAY_PATH = '/textures/keyboard-overlay.png';
const SCREEN_SIZE = [29.4, 20];

// Preload local model cleanly for smoother reveal
useGLTF.preload(MODEL_PATH);

/**
 * Draws a crisp, theme-adaptive editorial data-scientist workspace onto a canvas
 * (replaces the external screenshot URL with local, theme-matched artwork).
 */
function paintScreenCanvas(canvas, themeColors) {
  const width = canvas.width;
  const height = canvas.height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const isDark = Boolean(themeColors.isDark);
  const bg = themeColors.background;
  const surface = isDark
    ? mixHex(themeColors.surface, themeColors.text, 0.05)
    : themeColors.surfaceElevated;
  const ink = themeColors.text;
  const stone = themeColors.secondary;
  const accent = themeColors.accent;
  const rule = mixHex(bg, ink, isDark ? 0.16 : 0.13);

  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Subtle architectural grid
  ctx.strokeStyle = rule;
  ctx.lineWidth = 1;
  for (let x = 0; x <= width; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let y = 0; y <= height; y += 64) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  // Top chrome bar
  ctx.fillStyle = surface;
  ctx.fillRect(0, 0, width, 64);
  ctx.fillStyle = rule;
  ctx.fillRect(0, 63, width, 2);

  [38, 66, 94].forEach((cx, i) => {
    ctx.beginPath();
    ctx.arc(cx, 32, 7, 0, Math.PI * 2);
    ctx.fillStyle = i === 0 ? accent : stone;
    ctx.fill();
  });

  ctx.fillStyle = stone;
  ctx.font = '600 18px "JetBrains Mono", monospace';
  ctx.fillText('ANALYSIS_WORKSPACE.PY — DATA NOTEBOOK', 132, 38);

  // Title block
  ctx.fillStyle = accent;
  ctx.font = '600 17px "JetBrains Mono", monospace';
  ctx.fillText('01 / EXPLORATORY DATA ANALYSIS', 64, 132);

  ctx.fillStyle = ink;
  ctx.font = '700 50px "Space Grotesk", sans-serif';
  ctx.fillText('Data -> Insight', 64, 192);
  ctx.fillStyle = stone;
  ctx.font = '400 22px "Inter", sans-serif';
  ctx.fillText('Python · SQL · Power BI · Scikit-learn · FastAPI', 64, 232);

  ctx.fillStyle = rule;
  ctx.fillRect(64, 266, width - 128, 2);

  const drawCard = (x, y, w, h, label) => {
    ctx.fillStyle = surface;
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = rule;
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y, w, h);
    ctx.fillStyle = stone;
    ctx.font = '600 14px "JetBrains Mono", monospace';
    ctx.fillText(label, x + 22, y + 32);
  };

  // Left card: Trend curve
  drawCard(64, 298, 550, 260, 'MODEL PIPELINE — TREND CURVE');
  ctx.strokeStyle = rule;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(96, 520);
  ctx.lineTo(582, 520);
  ctx.moveTo(96, 358);
  ctx.lineTo(96, 520);
  ctx.stroke();

  const pts = [
    [110, 492],
    [176, 466],
    [244, 474],
    [312, 430],
    [382, 438],
    [454, 392],
    [522, 378],
    [570, 360],
  ];
  ctx.strokeStyle = accent;
  ctx.lineWidth = 4;
  ctx.beginPath();
  pts.forEach(([px, py], i) => {
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  });
  ctx.stroke();

  pts.forEach(([px, py], i) => {
    ctx.beginPath();
    ctx.arc(px, py, i === pts.length - 1 || i === 3 ? 7 : 5, 0, Math.PI * 2);
    ctx.fillStyle = i === pts.length - 1 || i === 3 ? accent : ink;
    ctx.fill();
  });

  // Right card: Symbolic bar distribution
  drawCard(642, 298, 318, 260, 'FEATURE IMPORTANCE');
  const bars = [0.85, 0.62, 0.94, 0.48, 0.72, 0.36];
  bars.forEach((ratio, idx) => {
    const bw = 30;
    const bx = 674 + idx * 44;
    const bh = 148 * ratio;
    const by = 516 - bh;
    ctx.fillStyle = idx === 2 ? accent : ink;
    ctx.globalAlpha = idx === 2 ? 1 : isDark ? 0.78 : 0.72;
    ctx.fillRect(bx, by, bw, bh);
    ctx.globalAlpha = 1;
  });

  // Lower code block (scrolls vertically in the screen)
  drawCard(64, 594, width - 128, 330, 'PIPELINE.PY — MODEL WORKFLOW');
  const codeLines = [
    ['import', ' pandas ', 'as', ' pd'],
    ['from', ' sklearn.ensemble ', 'import', ' RandomForestRegressor'],
    [''],
    ['def ', 'train_pipeline', '(df):'],
    ['    features = ', 'clean_and_encode(df)'],
    ['    model = ', 'RandomForestRegressor(n_estimators=200)'],
    ['    model.fit(X_train, y_train)'],
    ['    return ', 'model'],
  ];

  ctx.font = '500 21px "JetBrains Mono", monospace';
  codeLines.forEach((tokens, lineIdx) => {
    let cursorX = 96;
    const lineY = 668 + lineIdx * 32;
    tokens.forEach((tok, tokIdx) => {
      const isKeyword =
        (tokIdx === 0 && (tok.startsWith('import') || tok.startsWith('from') || tok.startsWith('def'))) ||
        tok === 'as' ||
        tok.includes('import') ||
        tok.includes('return');
      ctx.fillStyle = isKeyword ? accent : ink;
      ctx.fillText(tok, cursorX, lineY);
      cursorX += ctx.measureText(tok).width;
    });
  });
}

/**
 * Adapted 3D Laptop Scene
 * Based on the user-provided reference (Ksenia Kondrashova's Three.js laptop
 * template) adapted to React Three Fiber, local GLB/texture assets, persistent
 * materials (smooth Light/Dark theme updates without resetting animations),
 * and full GPU resource disposal.
 */
function LaptopModel({ themeColors, reducedMotion }) {
  const gltf = useGLTF(MODEL_PATH);
  const { invalidate } = useThree();
  const isDark = Boolean(themeColors.isDark);

  const macGroupRef = useRef();
  const lidGroupRef = useRef();
  const bottomGroupRef = useRef();
  const screenGlowRef = useRef();
  const floatTimeRef = useRef(0);
  const hasEnteredRef = useRef(false);
  const isDarkRef = useRef(isDark);

  isDarkRef.current = isDark;

  // Clone GLB hierarchy so React StrictMode double-mounts stay clean
  const { topClone, bottomClone } = useMemo(() => {
    let top = null;
    let bottom = null;
    gltf.scene.children.forEach((child) => {
      if (child.name === '_top') top = child.clone(true);
      if (child.name === '_bottom') bottom = child.clone(true);
    });
    return { topClone: top, bottomClone: bottom };
  }, [gltf.scene]);

  // Persistent offscreen canvas & texture (repainted in-place on theme change)
  const screenCanvasObj = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 1024;
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.flipY = false;
    texture.wrapS = THREE.ClampToEdgeWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(1, SCREEN_SIZE[1] / SCREEN_SIZE[0]);
    texture.offset.y = 0;
    return { canvas, texture };
  }, []);

  // Load local keyboard overlay alphaMap once
  const keyboardOverlay = useMemo(() => {
    const loader = new THREE.TextureLoader();
    return loader.load(KEYBOARD_OVERLAY_PATH, () => {
      invalidate();
    });
  }, [invalidate]);

  // Persistent materials created once (updated in-place when theme switches
  // so active GSAP lid/screen opacity & scroll animations never reset!)
  const materials = useMemo(() => {
    const baseMetal = new THREE.MeshStandardMaterial({
      metalness: 0.68,
      roughness: 0.3,
    });

    const darkPlastic = new THREE.MeshStandardMaterial({
      roughness: 0.72,
      metalness: 0.28,
    });

    const cameraMat = new THREE.MeshBasicMaterial();

    const logoMat = new THREE.MeshStandardMaterial({
      roughness: 0.32,
      metalness: 0.35,
    });

    const keyboardMat = new THREE.MeshBasicMaterial({
      alphaMap: keyboardOverlay,
      transparent: true,
      opacity: 0.9,
    });

    const screenMat = new THREE.MeshBasicMaterial({
      map: screenCanvasObj.texture,
      transparent: true,
      opacity: reducedMotion ? 0.98 : 0,
      side: THREE.BackSide,
    });

    return { baseMetal, darkPlastic, cameraMat, logoMat, keyboardMat, screenMat };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [keyboardOverlay, screenCanvasObj.texture]);

  // Bind materials to exact node names from mac-noUv.glb
  useEffect(() => {
    if (topClone) {
      topClone.traverse((node) => {
        if (!node.isMesh) return;
        if (node.name === 'lid') node.material = materials.baseMetal;
        else if (node.name === 'logo') node.material = materials.logoMat;
        else if (node.name === 'screen-frame') node.material = materials.darkPlastic;
        else if (node.name === 'camera') node.material = materials.cameraMat;
      });
    }
    if (bottomClone) {
      bottomClone.traverse((node) => {
        if (!node.isMesh) return;
        if (node.name === 'base') node.material = materials.baseMetal;
        else if (
          node.name === 'legs' ||
          node.name === 'keyboard' ||
          node.name === 'inner'
        ) {
          node.material = materials.darkPlastic;
        }
      });
    }
    invalidate();
  }, [topClone, bottomClone, materials, invalidate]);

  // Update colors, lighting feel, and screen canvas IN-PLACE on theme toggle
  useEffect(() => {
    const bodyColor = themeColors.laptopBody || themeColors.surface;
    const deckColor = themeColors.laptopKeyboard || themeColors.text;

    materials.baseMetal.color.set(bodyColor);
    materials.baseMetal.metalness = isDark ? 0.78 : 0.68;
    materials.baseMetal.roughness = isDark ? 0.28 : 0.3;

    materials.darkPlastic.color.set(deckColor);
    materials.cameraMat.color.set(mixHex(deckColor, themeColors.secondary, 0.35));

    materials.logoMat.color.set(themeColors.accent);
    materials.logoMat.emissive.set(themeColors.accent);
    materials.logoMat.emissiveIntensity = isDark ? 0.45 : 0.08;

    materials.keyboardMat.color.set(isDark ? themeColors.text : themeColors.surfaceElevated);
    materials.keyboardMat.opacity = isDark ? 0.86 : 0.92;

    paintScreenCanvas(screenCanvasObj.canvas, themeColors);
    screenCanvasObj.texture.needsUpdate = true;

    if (screenGlowRef.current && materials.screenMat.opacity > 0.5) {
      screenGlowRef.current.intensity = isDark ? 0.95 : 0.35;
    }

    invalidate();
  }, [themeColors, isDark, materials, screenCanvasObj, invalidate]);

  // Cleanly dispose GPU materials & textures on unmount
  useEffect(() => {
    return () => {
      Object.values(materials).forEach((m) => m.dispose());
      screenCanvasObj.texture.dispose();
      keyboardOverlay.dispose();
    };
  }, [materials, screenCanvasObj.texture, keyboardOverlay]);

  // GSAP cinematic entrance + lid-opening + screen-on + gentle screen scroll
  useEffect(() => {
    const mac = macGroupRef.current;
    const lid = lidGroupRef.current;
    if (!mac || !lid) return undefined;

    if (reducedMotion) {
      mac.rotation.set(0.14, -0.32, 0);
      mac.position.set(0, -0.52, 0);
      lid.rotation.set(-0.18 * Math.PI, 0, 0);
      materials.screenMat.opacity = 0.98;
      if (screenGlowRef.current) screenGlowRef.current.intensity = isDarkRef.current ? 0.95 : 0.35;
      hasEnteredRef.current = true;
      invalidate();
      return undefined;
    }

    hasEnteredRef.current = false;
    floatTimeRef.current = 0;

    const ctx = gsap.context(() => {
      const master = gsap.timeline({
        defaults: { ease: 'power3.out' },
        onComplete: () => {
          hasEnteredRef.current = true;
        },
      });

      // Entrance tilt & lift (adapted from reference laptopAppearTl)
      master.fromTo(
        mac.rotation,
        { x: 0.42 * Math.PI, y: 0.16 * Math.PI },
        { x: 0.14, y: -0.32, duration: 1.45 },
        0
      );
      master.fromTo(mac.position, { y: -2.4 }, { y: -0.52, duration: 1.1 }, 0);

      // Lid opening (adapted from reference laptopOpeningTl)
      master.fromTo(
        lid.rotation,
        { x: 0.5 * Math.PI },
        { x: -0.18 * Math.PI, duration: 1.3, ease: 'power2.out' },
        0.3
      );

      // Screen power-on fade + glow (adapted from reference screenOnTl)
      master.to(
        materials.screenMat,
        { opacity: 0.98, duration: 0.45, ease: 'power1.out' },
        0.9
      );
      if (screenGlowRef.current) {
        master.to(
          screenGlowRef.current,
          { intensity: isDarkRef.current ? 0.95 : 0.35, duration: 0.45 },
          0.9
        );
      }

      // Gentle vertical screen scroll (adapted from reference textureScrollTl)
      gsap.to(screenCanvasObj.texture.offset, {
        y: 0.28,
        duration: 3.6,
        ease: 'power1.inOut',
        repeat: -1,
        yoyo: true,
        repeatDelay: 1.2,
        delay: 1.65,
      });
    });

    return () => ctx.revert();
  }, [reducedMotion, materials.screenMat, screenCanvasObj.texture, invalidate]);

  // Subtle floating bob & mouse-responsive tilt after entrance completes
  useFrame((state, delta) => {
    if (reducedMotion || !macGroupRef.current) return;
    const dt = Math.min(delta, 0.05);
    floatTimeRef.current += dt;

    if (!hasEnteredRef.current) return;

    const floatY = -0.52 + Math.sin((floatTimeRef.current - 1.5) * 1.15) * 0.085;
    macGroupRef.current.position.y = THREE.MathUtils.lerp(
      macGroupRef.current.position.y,
      floatY,
      dt * 2.4
    );

    const targetRotY = -0.32 + state.pointer.x * 0.18;
    const targetRotX = 0.14 - state.pointer.y * 0.09;
    macGroupRef.current.rotation.y = THREE.MathUtils.lerp(
      macGroupRef.current.rotation.y,
      targetRotY,
      dt * 2.2
    );
    macGroupRef.current.rotation.x = THREE.MathUtils.lerp(
      macGroupRef.current.rotation.x,
      targetRotX,
      dt * 2.2
    );
  });

  const screenArgs = useMemo(() => [SCREEN_SIZE[0], SCREEN_SIZE[1]], []);
  const kbArgs = useMemo(() => [27.7, 11.6], []);

  return (
    <group ref={macGroupRef} scale={0.095} position={[0, -0.52, 0]}>
      {/* Lid assembly */}
      <group ref={lidGroupRef}>
        {topClone && <primitive object={topClone} />}

        {/* Display screen plane (exact reference placement) */}
        <mesh
          position={[0, 10.5, -0.11]}
          rotation={[Math.PI, 0, 0]}
          material={materials.screenMat}
        >
          <planeGeometry args={screenArgs} />
        </mesh>

        {/* Dark screen backing plane */}
        <mesh
          position={[0, 10.5, -0.111]}
          rotation={[Math.PI, Math.PI, 0]}
          material={materials.darkPlastic}
        >
          <planeGeometry args={screenArgs} />
        </mesh>

        {/* Soft accent screen glow light */}
        <pointLight
          ref={screenGlowRef}
          position={[0, 10.5, 4.5]}
          intensity={0}
          distance={34}
          color={themeColors.accent}
        />
      </group>

      {/* Base assembly */}
      <group ref={bottomGroupRef}>
        {bottomClone && <primitive object={bottomClone} />}

        {/* Keyboard overlay plane (exact reference placement) */}
        <mesh
          position={[0, 0.045, 7.21]}
          rotation={[-0.5 * Math.PI, 0, 0]}
          material={materials.keyboardMat}
        >
          <planeGeometry args={kbArgs} />
        </mesh>
      </group>
    </group>
  );
}

export default function LaptopScene({ themeColors, reducedMotion = false }) {
  const isDark = Boolean(themeColors.isDark);

  return (
    <>
      {/* Studio lighting + procedural Lightformers (zero external HDR dependency) */}
      <ambientLight intensity={isDark ? 0.58 : 0.8} />
      <directionalLight
        position={[5, 8, 6]}
        intensity={isDark ? 1.5 : 1.3}
        color={themeColors.text}
      />
      <directionalLight
        position={[-5, 2, -3]}
        intensity={isDark ? 0.78 : 0.52}
        color={isDark ? themeColors.accent : themeColors.secondary}
      />
      <Environment resolution={128} frames={1}>
        <Lightformer
          form="rect"
          intensity={isDark ? 1.9 : 2.3}
          position={[0, 6, 4]}
          scale={[12, 4, 1]}
          rotation={[Math.PI / 3, 0, 0]}
          color={themeColors.background}
        />
        <Lightformer
          form="rect"
          intensity={isDark ? 1.25 : 0.95}
          position={[-6, 2, 2]}
          scale={[6, 6, 1]}
          rotation={[0, Math.PI / 2, 0]}
          color={isDark ? themeColors.accent : themeColors.text}
        />
        <Lightformer
          form="rect"
          intensity={isDark ? 0.9 : 0.8}
          position={[6, 3, -2]}
          scale={[8, 4, 1]}
          rotation={[0, -Math.PI / 2, 0]}
          color={themeColors.secondary}
        />
      </Environment>

      <LaptopModel themeColors={themeColors} reducedMotion={reducedMotion} />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.055}
        rotateSpeed={0.45}
        minPolarAngle={Math.PI * 0.22}
        maxPolarAngle={Math.PI * 0.62}
      />
    </>
  );
}



================================================
FILE: src/components/three/SceneErrorBoundary.jsx
================================================
import React from 'react';
import { useThemeColors } from '../../hooks/useThemeColors';

export function EditorialFallbackVisual({ variant = 'sphere' }) {
  const colors = useThemeColors();

  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden theme-surface"
      style={{ backgroundColor: colors.surfaceElevated }}
      aria-hidden="true"
    >
      {variant === 'cube' ? (
        <svg viewBox="0 0 260 260" className="h-44 w-44 sm:h-52 sm:w-52" fill="none">
          <polygon
            points="130,36 212,84 212,176 130,224 48,176 48,84"
            fill={colors.surface}
            stroke={colors.text}
            strokeWidth="1.2"
          />
          <polyline points="48,84 130,132 212,84" stroke={colors.text} strokeWidth="1" strokeOpacity="0.6" />
          <line x1="130" y1="132" x2="130" y2="224" stroke={colors.text} strokeWidth="1" strokeOpacity="0.6" />
          <polygon points="130,84 170,108 130,132 90,108" fill={colors.accent} fillOpacity="0.9" />
          <circle cx="212" cy="84" r="4" fill={colors.accent} />
          <circle cx="48" cy="176" r="3.5" fill={colors.text} />
        </svg>
      ) : variant === 'laptop' ? (
        <svg viewBox="0 0 300 220" className="h-44 w-56 sm:h-52 sm:w-64" fill="none">
          {/* Screen lid */}
          <rect
            x="62"
            y="36"
            width="176"
            height="112"
            rx="4"
            fill={colors.surface}
            stroke={colors.text}
            strokeWidth="1.5"
          />
          {/* Inner bezel */}
          <rect
            x="70"
            y="44"
            width="160"
            height="96"
            fill={colors.background}
            stroke={colors.border}
            strokeWidth="1"
          />
          {/* Minimal symbolic analytics chart */}
          <path
            d="M84 118 L112 96 L138 106 L168 74 L212 58"
            stroke={colors.accent}
            strokeWidth="2"
          />
          <circle cx="168" cy="74" r="3" fill={colors.accent} />
          <circle cx="212" cy="58" r="3" fill={colors.accent} />
          <line x1="84" y1="126" x2="214" y2="126" stroke={colors.border} strokeWidth="1" />
          {/* Keyboard base */}
          <polygon
            points="36,154 264,154 248,176 52,176"
            fill={colors.surface}
            stroke={colors.text}
            strokeWidth="1.5"
          />
          <line x1="126" y1="164" x2="174" y2="164" stroke={colors.secondary} strokeWidth="1.2" />
        </svg>
      ) : variant === 'crystal' ? (
        <svg viewBox="0 0 260 260" className="h-44 w-44 sm:h-52 sm:w-52" fill="none">
          <polygon
            points="130,28 202,118 130,232 58,118"
            fill={colors.surface}
            stroke={colors.text}
            strokeWidth="1.2"
          />
          <polyline points="58,118 130,142 202,118" stroke={colors.secondary} strokeWidth="1" />
          <line x1="130" y1="28" x2="130" y2="232" stroke={colors.text} strokeWidth="0.9" strokeOpacity="0.45" />
          <circle cx="130" cy="126" r="14" fill={colors.accent} />
          <ellipse
            cx="130"
            cy="126"
            rx="94"
            ry="32"
            transform="rotate(-22 130 126)"
            stroke={colors.secondary}
            strokeDasharray="4 4"
            strokeWidth="1"
          />
        </svg>
      ) : (
        <svg viewBox="0 0 380 380" className="h-72 w-72 sm:h-80 sm:w-80 md:h-96 md:w-96" fill="none">
          <line x1="40" y1="190" x2="340" y2="190" stroke={colors.border} strokeWidth="1" strokeDasharray="4 4" />
          <line x1="190" y1="40" x2="190" y2="340" stroke={colors.border} strokeWidth="1" strokeDasharray="4 4" />
          <ellipse
            cx="190"
            cy="190"
            rx="132"
            ry="52"
            transform="rotate(-24 190 190)"
            stroke={colors.text}
            strokeOpacity="0.45"
            strokeWidth="1.2"
          />
          <ellipse
            cx="190"
            cy="190"
            rx="116"
            ry="68"
            transform="rotate(32 190 190)"
            stroke={colors.secondary}
            strokeOpacity="0.4"
            strokeWidth="1"
            strokeDasharray="6 4"
          />
          <polygon points="190,82 284,136 190,190 96,136" fill={colors.surface} stroke={colors.text} strokeWidth="1.2" />
          <polygon points="190,136 284,190 190,244 96,190" fill="none" stroke={colors.secondary} strokeWidth="1" />
          <polygon points="190,190 284,244 190,298 96,244" fill={colors.surface} stroke={colors.text} strokeWidth="1.2" />
          <circle cx="190" cy="190" r="14" fill={colors.accent} />
          <circle cx="284" cy="136" r="5" fill={colors.accent} />
          <circle cx="96" cy="244" r="4.5" fill={colors.text} />
        </svg>
      )}
    </div>
  );
}

export class SceneErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    // Gracefully show static theme-aware editorial SVG
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback ?? <EditorialFallbackVisual variant={this.props.variant} />;
    }
    return this.props.children;
  }
}



================================================
FILE: src/config/site.js
================================================
/**
 * Runtime environment configuration.
 * Optional URLs and endpoints can be supplied via `.env`.
 */

const clean = (value) => (typeof value === 'string' ? value.trim() : '');

export const siteConfig = {
  siteUrl: clean(import.meta.env.VITE_SITE_URL),
  resumeUrl: clean(import.meta.env.VITE_RESUME_URL) || '/Anil_Panchal_Resume.pdf',
  contactFormEndpoint: clean(import.meta.env.VITE_CONTACT_FORM_ENDPOINT),
};



================================================
FILE: src/config/theme.js
================================================
/**
 * Centralized Theme Configuration — Light (default) & Dark Palettes
 * ---------------------------------------------------------------------------
 * Change any hex value below to update the entire site — HTML, CSS variables,
 * Tailwind utilities, SVG diagrams, and all Three.js 3D materials/lighting.
 */

export const THEME_STORAGE_KEY = 'portfolio-theme';

export const palettes = {
  // Default: Paper White Editorial
  light: {
    id: 'light',
    name: 'Paper White',
    isDark: false,
    colors: {
      background: '#F4F4F1',      // Paper white
      surface: '#EAEAE6',         // Subtle tinted surface
      surfaceElevated: '#FAFAF8', // Crisp card paper
      text: '#181818',            // Ink black
      secondary: '#62625E',       // Stone grey
      accent: '#C8371D',          // Signal red
      border: '#D5D5D0',          // Hairline rule
      borderStrong: '#B4B4AD',    // Emphasized rule
      laptopBody: '#CECFD3',      // Aluminum chassis (Light theme)
      laptopKeyboard: '#181818',  // Anodized deck & keyboard
    },
  },
  // Complementary Dark Editorial Palette
  dark: {
    id: 'dark',
    name: 'Ink Dark',
    isDark: true,
    colors: {
      background: '#121212',      // Deep charcoal paper
      surface: '#1E1E1E',         // Card / elevated surface
      surfaceElevated: '#1E1E1E', // Card surface
      text: '#F4F4F1',            // Warm paper white
      secondary: '#B5B5AF',       // Soft stone grey
      accent: '#F05A40',          // Luminous signal coral-red
      border: '#343434',          // Crisp dark hairline
      borderStrong: '#4D4D49',    // Emphasized dark rule
      laptopBody: '#AEB2B8',      // Brushed aluminum chassis (Dark theme)
      laptopKeyboard: '#181818',  // Anodized deck & keyboard
    },
  },
};

// Backwards-compatible default export
export const activePalette = 'light';
export const theme = palettes[activePalette];

function hexToRgbTriplet(hex) {
  const clean = hex.replace('#', '').trim();
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((ch) => ch + ch)
          .join('')
      : clean;
  const num = parseInt(full, 16);
  return `${(num >> 16) & 255} ${(num >> 8) & 255} ${num & 255}`;
}

export function mixHex(hexA, hexB, amount = 0.5) {
  const parse = (h) => {
    const clean = h.replace('#', '').trim();
    const full =
      clean.length === 3
        ? clean
            .split('')
            .map((c) => c + c)
            .join('')
        : clean;
    const n = parseInt(full, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  };
  const [r1, g1, b1] = parse(hexA);
  const [r2, g2, b2] = parse(hexB);
  const mix = (a, b) => Math.round(a + (b - a) * amount);
  return `#${[mix(r1, r2), mix(g1, g2), mix(b1, b2)]
    .map((v) => v.toString(16).padStart(2, '0'))
    .join('')}`;
}

export function resolvePalette(mode = 'light') {
  return palettes[mode] || palettes.light;
}

/**
 * Apply the chosen theme mode ('light' | 'dark') or palette object to <html>.
 */
export function applyTheme(modeOrPalette = 'light') {
  if (typeof document === 'undefined') return resolvePalette('light');
  const palette =
    typeof modeOrPalette === 'string'
      ? resolvePalette(modeOrPalette)
      : modeOrPalette?.colors
        ? modeOrPalette
        : resolvePalette('light');

  const root = document.documentElement;
  const { background, text, secondary, accent } = palette.colors;
  const isDark = Boolean(palette.isDark);

  const surface = palette.colors.surface || mixHex(background, text, isDark ? 0.06 : 0.032);
  const surfaceElevated =
    palette.colors.surfaceElevated || (isDark ? surface : mixHex(background, '#FFFFFF', 0.58));
  const border = palette.colors.border || mixHex(background, text, 0.16);
  const borderStrong = palette.colors.borderStrong || mixHex(background, text, 0.28);
  const accentHover = isDark ? mixHex(accent, '#FFFFFF', 0.12) : mixHex(accent, text, 0.16);
  const accentSoft = mixHex(background, accent, isDark ? 0.18 : 0.09);

  const [ar, ag, ab] = hexToRgbTriplet(accent).split(' ').map(Number);
  const luminance = (0.299 * ar + 0.587 * ag + 0.114 * ab) / 255;
  const accentContrast = luminance > 0.62 ? '#121212' : '#FAF9F6';

  root.setAttribute('data-theme', palette.id || (isDark ? 'dark' : 'light'));
  root.classList.toggle('dark', isDark);
  root.style.colorScheme = isDark ? 'dark' : 'light';
  // Clear any inline backgroundColor written by the pre-paint anti-flash script
  root.style.backgroundColor = '';

  root.style.setProperty('--color-bg', background);
  root.style.setProperty('--color-text', text);
  root.style.setProperty('--color-secondary', secondary);
  root.style.setProperty('--color-accent', accent);

  root.style.setProperty('--color-bg-rgb', hexToRgbTriplet(background));
  root.style.setProperty('--color-text-rgb', hexToRgbTriplet(text));
  root.style.setProperty('--color-secondary-rgb', hexToRgbTriplet(secondary));
  root.style.setProperty('--color-accent-rgb', hexToRgbTriplet(accent));

  root.style.setProperty('--color-surface', surface);
  root.style.setProperty('--color-surface-elevated', surfaceElevated);
  root.style.setProperty('--color-border', border);
  root.style.setProperty('--color-border-strong', borderStrong);
  root.style.setProperty('--color-accent-hover', accentHover);
  root.style.setProperty('--color-accent-soft', accentSoft);
  root.style.setProperty('--color-accent-contrast', accentContrast);

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute('content', background);

  return palette;
}

export function getActiveColors(mode) {
  const palette = mode ? resolvePalette(mode) : resolvePalette('light');
  if (typeof window === 'undefined') {
    return {
      ...palette.colors,
      isDark: palette.isDark,
    };
  }
  const styles = getComputedStyle(document.documentElement);
  const read = (name, fallback) => styles.getPropertyValue(name).trim() || fallback;
  return {
    isDark: document.documentElement.getAttribute('data-theme') === 'dark',
    background: read('--color-bg', palette.colors.background),
    surface: read('--color-surface', palette.colors.surface),
    surfaceElevated: read('--color-surface-elevated', palette.colors.surfaceElevated),
    text: read('--color-text', palette.colors.text),
    secondary: read('--color-secondary', palette.colors.secondary),
    accent: read('--color-accent', palette.colors.accent),
    border: read('--color-border-strong', palette.colors.borderStrong),
    laptopBody: palette.colors.laptopBody,
    laptopKeyboard: palette.colors.laptopKeyboard,
  };
}



================================================
FILE: src/context/ThemeContext.jsx
================================================
import { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import {
  THEME_STORAGE_KEY,
  applyTheme,
  resolvePalette,
} from '../config/theme';

export const ThemeContext = createContext(null);

function readInitialMode() {
  if (typeof window === 'undefined') return 'light';
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    return saved === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export function ThemeProvider({ children }) {
  const [themeMode, setThemeMode] = useState(readInitialMode);

  useEffect(() => {
    applyTheme(themeMode);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, themeMode);
    } catch {
      // Ignore storage errors (private browsing / restricted storage)
    }
  }, [themeMode]);

  const setTheme = useCallback((mode) => {
    setThemeMode(mode === 'dark' ? 'dark' : 'light');
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeMode((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const value = useMemo(() => {
    const palette = resolvePalette(themeMode);
    const colors = {
      ...palette.colors,
      isDark: palette.isDark,
      border: palette.colors.borderStrong || palette.colors.border,
    };
    return {
      themeMode,
      isDark: palette.isDark,
      palette,
      colors,
      setTheme,
      toggleTheme,
    };
  }, [themeMode, setTheme, toggleTheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}



================================================
FILE: src/data/certificates.js
================================================
/**
 * Certificates Data
 * Add, remove, or update credentials here.
 * Optional fields: `image`, `credentialUrl`, `credentialId`, `description`, `tags`.
 */

export const certificates = [
  {
    id: 'info-labs-ds-ml',
    index: '01',
    title: 'Data Analytics & Machine Learning Internship',
    issuer: 'Info Labs',
    date: 'March 2026',
    duration: '15 days',
    type: 'Internship Certificate',
    description:
      'Completed a 15-day practical internship focused on data analytics and machine learning workflows.',
    tags: ['Data Analytics', 'Machine Learning'],
    image: '',
    credentialId: '',
    credentialUrl: '',
  },
  {
    id: 'udemy-web-dev',
    index: '02',
    title: 'Web Development Certificate',
    issuer: 'Udemy',
    date: '2026',
    duration: 'Certificate',
    type: 'Course Certificate',
    description:
      'Completed web development certification coursework supporting end-to-end data and full-stack application delivery.',
    tags: ['Web Development', 'Full Stack'],
    image: '',
    credentialId: '',
    credentialUrl: '',
  },
];



================================================
FILE: src/data/education.js
================================================
/**
 * Education Data
 * Add or update degrees, coursework, and academic highlights here.
 */

export const education = [
  {
    id: 'gtu-be-ce',
    index: '01',
    degree: 'B.E. Computer Engineering',
    institution: 'Smt. S. R. Patel Engineering College, Unjha',
    university: 'Gujarat Technological University',
    location: 'Unjha, Gujarat',
    period: '2023–2027',
    scoreLabel: 'CGPA',
    scoreValue: '8.85',
    details: [
      'Core academic focus in Computer Engineering, Data Structures, and Database Management Systems (DBMS).',
      'Applying classroom fundamentals to analytics, machine learning, and full-stack software projects.',
    ],
  },
];



================================================
FILE: src/data/experience.js
================================================
/**
 * Experience Data
 * Add internships, freelance roles, or work experience entries here.
 * Optional fields: `location`, `duration`, `highlights`, `skills`.
 */

export const experience = [
  {
    id: 'info-labs-internship',
    index: '01',
    role: 'Data Analytics & Machine Learning Intern',
    organization: 'Info Labs',
    type: 'Internship',
    period: 'March 2026',
    duration: '15 days',
    location: '',
    description:
      'Completed a 15-day Data Analytics & Machine Learning internship at Info Labs.',
    highlights: [
      'Focused on foundational data analytics and machine learning concepts over a 15-day program.',
    ],
    skills: ['Data Analytics', 'Machine Learning', 'Python'],
  },
];



================================================
FILE: src/data/navigation.js
================================================
/**
 * Navigation Configuration
 * Add, reorder, or hide sections from the header and footer menus here.
 * `id` must match the corresponding section element's `id` attribute.
 */

export const navigation = [
  { id: 'about', label: 'About', showInNav: true, showInFooter: true },
  { id: 'skills', label: 'Skills', showInNav: true, showInFooter: true },
  { id: 'projects', label: 'Projects', showInNav: true, showInFooter: true },
  { id: 'experience', label: 'Experience', showInNav: true, showInFooter: true },
  { id: 'certificates', label: 'Certificates', showInNav: true, showInFooter: true },
  { id: 'education', label: 'Education', showInNav: true, showInFooter: true },
  { id: 'contact', label: 'Contact', showInNav: true, showInFooter: true },
];



================================================
FILE: src/data/profile.js
================================================
/**
 * Profile Data
 * Edit this file to update personal information, headline, bio, and highlights.
 */

export const profile = {
  firstName: 'Anil',
  lastName: 'Panchal',
  fullName: 'Anil Panchal',
  initials: 'AP',
  title: 'Aspiring Data Scientist',
  focusLine: 'Data Science · Analytics · Machine Learning',
  location: 'Mehsana, Gujarat, India',
  availability: 'Open to Data Scientist & Data Analyst roles',
  tagline:
    'Turning messy data into clear answers, readable dashboards, and practical machine learning applications.',
  summary:
    'Aspiring data scientist who enjoys turning messy data into clear answers. I work with Python, SQL, Excel, and Power BI to clean, explore, and visualize data, and I like building dashboards that help people make better decisions. I am looking for a role where I can take on real business problems, learn from an experienced team, and keep growing my skills.',
  // Optional: set to an imported asset or /images/portrait.jpg to display a portrait
  avatar: '',
  resumeUrl: '/Anil_Panchal_Resume.pdf',
  resumeFileName: 'Anil_Panchal_Resume.pdf',
  heroFacts: [
    { label: 'Education', value: 'B.E. CE', note: 'GTU · 2023–2027' },
    { label: 'Academic Standing', value: '8.85', note: 'CGPA' },
    { label: 'Primary Stack', value: 'Python', note: 'SQL · Power BI · ML' },
  ],
  pillars: [
    {
      index: '01',
      title: 'Data Preparation & Analysis',
      description:
        'Cleaning raw datasets, engineering features, and uncovering patterns using Python, Pandas, NumPy, and Matplotlib.',
    },
    {
      index: '02',
      title: 'Databases & Reporting',
      description:
        'Designing relational schemas and communicating findings through SQL, PostgreSQL, Excel, Power BI, and structured ETL pipelines.',
    },
    {
      index: '03',
      title: 'Model to Application',
      description:
        'Serving trained Scikit-learn models and analytics dashboards inside responsive web interfaces with FastAPI, Node.js, and React.',
    },
  ],
  softSkills: [
    'Analytical thinking',
    'Problem-solving',
    'Attention to detail',
    'Communication',
    'Team collaboration',
    'Time management',
  ],
  careerInterests: [
    'Data Analyst',
    'Junior Data Scientist',
    'Business Intelligence',
    'Applied Machine Learning',
  ],
  footerNote: 'Designed with an editorial grid and restrained interactive 3D.',
};



================================================
FILE: src/data/projects.js
================================================
/**
 * Projects Data
 * Add a new object to this array and it renders automatically in ProjectsSection.
 * Optional fields: `image`, `githubUrl`, `demoUrl`, `highlights`, `architecture`, `year`, `status`.
 * Do not invent metrics or live URLs — leave links empty until ready.
 */

const env = import.meta.env || {};

export const projects = [
  {
    id: 'car-price-predictor',
    index: '01',
    title: 'Second-Hand Car Price Predictor',
    subtitle: 'Machine Learning Web App',
    category: 'Machine Learning',
    status: 'Completed',
    year: '',
    description:
      'Web application that predicts resale prices of used cars in India from brand, model, year, kilometres driven, fuel type, and location.',
    highlights: [
      'Built a web app that predicts resale prices of used cars in India from brand, model, year, kilometres driven, fuel type, and location.',
      'Cleaned and explored the data, engineered features, and visualized price trends with Pandas and Matplotlib.',
      'Trained a Random Forest Regressor (200 trees) and served real-time predictions in INR through a FastAPI backend and React frontend.',
    ],
    technologies: [
      'Python',
      'Pandas',
      'NumPy',
      'Matplotlib',
      'Scikit-learn',
      'Random Forest',
      'FastAPI',
      'React',
    ],
    architecture: [
      { step: '01', label: 'Data Prep & EDA', detail: 'Cleaned vehicle records, engineered features, and plotted price trends.' },
      { step: '02', label: 'Modeling', detail: 'Trained a 200-tree Random Forest Regressor using Scikit-learn.' },
      { step: '03', label: 'REST API', detail: 'Served real-time INR resale predictions via FastAPI.' },
      { step: '04', label: 'Frontend', detail: 'Interactive React interface for vehicle attribute inputs.' },
    ],
    visualVariant: 'regression',
    image: '',
    githubUrl: (env.VITE_CAR_PREDICTOR_REPO || '').trim(),
    demoUrl: (env.VITE_CAR_PREDICTOR_DEMO || '').trim(),
  },
  {
    id: 'foodexpress',
    index: '02',
    title: 'Foodexpress',
    subtitle: 'Multi-Vendor Food Delivery Platform',
    category: 'Full Stack & Data',
    status: 'Completed',
    year: '',
    description:
      'Full-stack multi-vendor food delivery marketplace with customer, restaurant-owner, and admin roles, real-time order tracking, and analytics dashboards.',
    highlights: [
      'Built a full-stack food delivery marketplace with customer, restaurant-owner, and admin roles.',
      'Secured REST APIs with JWT authentication, bcrypt hashing, role-based access control, and rate limiting.',
      'Added real-time order tracking and admin-restaurant chat using Socket.IO.',
      'Designed a 12-table PostgreSQL schema and built analytics dashboards with Recharts.',
    ],
    technologies: [
      'React',
      'Node.js',
      'Express',
      'PostgreSQL',
      'Socket.IO',
      'JWT Authentication',
    ],
    architecture: [
      { step: '01', label: 'Multi-Role UI', detail: 'Separate workflows for customers, restaurant owners, and admins.' },
      { step: '02', label: 'Auth & Security', detail: 'JWT authentication, bcrypt hashing, RBAC, and rate limiting.' },
      { step: '03', label: 'Live Updates', detail: 'Real-time order tracking and chat via Socket.IO.' },
      { step: '04', label: 'Data Layer', detail: '12-table PostgreSQL schema paired with Recharts analytics views.' },
    ],
    visualVariant: 'network',
    image: '',
    githubUrl: (env.VITE_FOODEXPRESS_REPO || '').trim(),
    demoUrl: (env.VITE_FOODEXPRESS_DEMO || '').trim(),
  },
];



================================================
FILE: src/data/skills.js
================================================
/**
 * Skills Data
 * Add, edit, or remove categories and skill items here.
 * Supported `icon` keys map to Lucide icons in `SkillsGrid.jsx`:
 *   'brain' | 'database' | 'code' | 'barChart' | 'layers' | 'wrench' | 'terminal'
 * `proficiency` is optional (leave blank or use descriptive labels like 'Core', 'Working', 'Foundation').
 */

export const skillCategories = [
  {
    id: 'data-ml',
    index: '01',
    title: 'Data Science & ML',
    icon: 'brain',
    description: 'Exploratory analysis, statistical reasoning, and supervised machine learning.',
    skills: [
      { name: 'Python', icon: 'terminal', proficiency: 'Core' },
      { name: 'NumPy', icon: 'layers', proficiency: 'Core' },
      { name: 'Pandas', icon: 'layers', proficiency: 'Core' },
      { name: 'Matplotlib', icon: 'barChart', proficiency: 'Working' },
      { name: 'Scikit-learn', icon: 'brain', proficiency: 'Working' },
    ],
  },
  {
    id: 'databases-bi',
    index: '02',
    title: 'Databases, BI & Pipelines',
    icon: 'database',
    description: 'Relational database design, querying, spreadsheet analysis, and business reporting.',
    skills: [
      { name: 'MySQL', icon: 'database', proficiency: 'Working' },
      { name: 'PostgreSQL', icon: 'database', proficiency: 'Working' },
      { name: 'Power BI', icon: 'barChart', proficiency: 'Working' },
      { name: 'Excel', icon: 'barChart', proficiency: 'Core' },
      { name: 'ETL Pipelines', icon: 'layers', proficiency: 'Foundation' },
      { name: 'DBMS', icon: 'database', proficiency: 'Foundation' },
    ],
  },
  {
    id: 'web-engineering',
    index: '03',
    title: 'Engineering & Web Stack',
    icon: 'code',
    description: 'Turning models and databases into accessible APIs and web applications.',
    skills: [
      { name: 'JavaScript', icon: 'code', proficiency: 'Working' },
      { name: 'FastAPI', icon: 'terminal', proficiency: 'Working' },
      { name: 'Node.js', icon: 'code', proficiency: 'Working' },
      { name: 'React', icon: 'code', proficiency: 'Working' },
    ],
  },
  {
    id: 'workflow',
    index: '04',
    title: 'Tools & Version Control',
    icon: 'wrench',
    description: 'Collaborative development and structured project tracking.',
    skills: [
      { name: 'Git', icon: 'wrench', proficiency: 'Working' },
      { name: 'GitHub', icon: 'wrench', proficiency: 'Working' },
    ],
  },
];



================================================
FILE: src/data/socials.js
================================================
/**
 * Social & Direct Contact Links
 * Populate `VITE_GITHUB_URL` / `VITE_LINKEDIN_URL` in `.env`, or edit `url`
 * directly here. Empty URLs gracefully display as configurable placeholders.
 */

const env = import.meta.env || {};

export const contactInfo = {
  email: 'anilpanchal012@gmail.com',
  phoneDisplay: '99787 15982',
  phoneHref: '+919978715982',
  location: 'Mehsana, Gujarat, India',
};

export const socials = [
  {
    id: 'email',
    label: 'Email',
    handle: 'anilpanchal012@gmail.com',
    url: 'mailto:anilpanchal012@gmail.com',
    icon: 'mail',
    external: false,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'Add LinkedIn URL',
    url: (env.VITE_LINKEDIN_URL || '').trim(),
    icon: 'linkedin',
    external: true,
    configHint: 'Set VITE_LINKEDIN_URL in .env or src/data/socials.js',
  },
  {
    id: 'github',
    label: 'GitHub',
    handle: 'Add GitHub URL',
    url: (env.VITE_GITHUB_URL || '').trim(),
    icon: 'github',
    external: true,
    configHint: 'Set VITE_GITHUB_URL in .env or src/data/socials.js',
  },
  {
    id: 'phone',
    label: 'Phone',
    handle: '99787 15982',
    url: 'tel:+919978715982',
    icon: 'phone',
    external: false,
  },
];



================================================
FILE: src/hooks/useReducedMotion.js
================================================
import { useEffect, useState } from 'react';

export function useReducedMotion() {
  const [prefersReduced, setPrefersReduced] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event) => setPrefersReduced(event.matches);

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', onChange);
      return () => mediaQuery.removeEventListener('change', onChange);
    }
    mediaQuery.addListener(onChange);
    return () => mediaQuery.removeListener(onChange);
  }, []);

  return prefersReduced;
}



================================================
FILE: src/hooks/useTheme.js
================================================
import { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import { getActiveColors, resolvePalette } from '../config/theme';

/**
 * Reusable hook to access and control global Light/Dark theme state.
 * Safe fallback if used outside ThemeProvider.
 */
export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (ctx) return ctx;

  const palette = resolvePalette('light');
  return {
    themeMode: 'light',
    isDark: false,
    palette,
    colors: { ...getActiveColors('light'), isDark: false },
    setTheme: () => {},
    toggleTheme: () => {},
  };
}



================================================
FILE: src/hooks/useThemeColors.js
================================================
import { useTheme } from './useTheme';

/**
 * Convenience hook returning live resolved hex tokens for Three.js / SVG visuals.
 * Stays automatically synchronized with Light/Dark theme switching.
 */
export function useThemeColors() {
  const { colors } = useTheme();
  return colors;
}



================================================
FILE: src/hooks/useWebGLSupport.js
================================================
import { useEffect, useState } from 'react';

export function useWebGLSupport() {
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl =
        canvas.getContext('webgl2') ||
        canvas.getContext('webgl') ||
        canvas.getContext('experimental-webgl');
      setSupported(Boolean(gl));
    } catch {
      setSupported(false);
    }
  }, []);

  return supported;
}



================================================
FILE: src/pages/PortfolioPage.jsx
================================================
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '../hooks/useReducedMotion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import HeroSection from '../sections/HeroSection';
import AboutSection from '../sections/AboutSection';
import SkillsSection from '../sections/SkillsSection';
import ProjectsSection from '../sections/ProjectsSection';
import ExperienceSection from '../sections/ExperienceSection';
import CertificatesSection from '../sections/CertificatesSection';
import EducationSection from '../sections/EducationSection';
import ContactSection from '../sections/ContactSection';

gsap.registerPlugin(ScrollTrigger);

export default function PortfolioPage() {
  const progressRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !progressRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.to(progressRef.current, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.15,
        },
      });
    });

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-paper text-ink">
      {/* Keyboard accessibility skip link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-signal focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:text-accent-contrast"
      >
        Skip to main content
      </a>

      {/* Minimal hairline scroll progress indicator in accent color */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px]">
        <div ref={progressRef} className="h-full origin-left scale-x-0 bg-signal" />
      </div>

      <Navbar />

      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <CertificatesSection />
        <EducationSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}



================================================
FILE: src/sections/AboutSection.jsx
================================================
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Download } from 'lucide-react';
import { profile } from '../data/profile';
import { siteConfig } from '../config/site';
import { useReducedMotion } from '../hooks/useReducedMotion';
import SectionHeader from '../components/SectionHeader';
import GlassCrystalCanvas from '../components/three/GlassCrystalCanvas';

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection() {
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const resumeHref = siteConfig.resumeUrl || profile.resumeUrl;

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.about-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-labelledby="about-heading"
      className="editorial-section"
    >
      <div className="editorial-container">
        <SectionHeader
          id="about-heading"
          index="01"
          eyebrow="About"
          title="Clarity first,"
          serifAccent="models second."
          description="Grounded in computer engineering, analytical thinking, and practical decision support."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Editorial Biography */}
          <div className="about-reveal editorial-card flex flex-col justify-between p-7 sm:p-10 lg:col-span-7">
            <div>
              {profile.avatar && (
                <div className="mb-6 h-24 w-24 overflow-hidden border border-line">
                  <img
                    src={profile.avatar}
                    alt={profile.fullName}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              )}

              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-signal">
                {profile.focusLine}
              </p>
              <p className="mt-4 text-lg leading-relaxed text-ink sm:text-[1.22rem] sm:leading-[1.65]">
                {profile.summary}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
              {profile.careerInterests && profile.careerInterests.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {profile.careerInterests.map((role) => (
                    <span
                      key={role}
                      className="editorial-tag px-2.5 py-1 font-mono text-[11px]"
                    >
                      {role}
                    </span>
                  ))}
                </div>
              )}

              {resumeHref && (
                <a
                  href={resumeHref}
                  download={profile.resumeFileName || 'Resume.pdf'}
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-medium uppercase tracking-wider text-signal transition hover:text-ink"
                >
                  <Download className="h-3.5 w-3.5" />
                  Resume PDF
                </a>
              )}
            </div>
          </div>

          {/* Right column: Interactive 3D Laptop */}
          <div className="about-reveal editorial-card relative flex flex-col overflow-hidden lg:col-span-5">
            <div className="flex items-center justify-between border-b border-line px-5 py-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-stone">
                Fig. 02 — 3D Laptop
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-signal">
                Interactive 3D
              </span>
            </div>
            <div className="flex-1 bg-paper/40">
              <GlassCrystalCanvas className="h-64 sm:h-72 lg:h-full lg:min-h-[290px]" />
            </div>
          </div>
        </div>

        {/* Working pillars + Soft skills row */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {profile.pillars && profile.pillars.length > 0 && (
            <div className="about-reveal editorial-card grid grid-cols-1 divide-y divide-line md:grid-cols-3 md:divide-x md:divide-y-0 lg:col-span-9">
              {profile.pillars.map((pillar) => (
                <div key={pillar.title} className="p-6">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono text-xs font-semibold text-signal">
                      {pillar.index}
                    </span>
                    <h3 className="font-display text-base font-bold text-ink">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-stone">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          )}

          {profile.softSkills && profile.softSkills.length > 0 && (
            <div className="about-reveal editorial-card p-6 lg:col-span-3">
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-stone">
                Working Style
              </p>
              <div className="flex flex-wrap gap-2">
                {profile.softSkills.map((item) => (
                  <span key={item} className="editorial-tag px-2.5 py-1 text-xs text-ink">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}



================================================
FILE: src/sections/CertificatesSection.jsx
================================================
import { motion } from 'framer-motion';
import { certificates } from '../data/certificates';
import SectionHeader from '../components/SectionHeader';
import CertificateCard from '../components/CertificateCard';

export default function CertificatesSection() {
  return (
    <section id="certificates" aria-labelledby="certificates-heading" className="editorial-section">
      <div className="editorial-container">
        <SectionHeader
          id="certificates-heading"
          index="05"
          eyebrow="Credentials"
          title="Certificates"
          serifAccent="& courses."
          description="Verified internships and coursework loaded from src/data/certificates.js."
        />

        {certificates.length === 0 ? (
          <p className="border border-dashed border-line-strong p-6 text-sm text-stone">
            No certificates configured yet. Add entries in <code>src/data/certificates.js</code>.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
            {certificates.map((cert, idx) => (
              <motion.div
                key={cert.id || cert.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="flex"
              >
                <CertificateCard certificate={cert} />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}



================================================
FILE: src/sections/ContactSection.jsx
================================================
import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { contactInfo, socials } from '../data/socials';
import SectionHeader from '../components/SectionHeader';
import ContactForm from '../components/ContactForm';

const iconMap = {
  mail: Mail,
  linkedin: Linkedin,
  github: Github,
  phone: Phone,
};

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(contactInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-heading" className="editorial-section">
      <div className="editorial-container">
        <SectionHeader
          id="contact-heading"
          index="07"
          eyebrow="Contact"
          title="Start a"
          serifAccent="conversation."
          description="Available for Data Scientist, Data Analyst, and internship opportunities."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left direct contact column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col gap-5 lg:col-span-5"
          >
            <div className="editorial-card p-6 sm:p-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-signal">
                Reach Out
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold text-ink">
                Direct Channels
              </h3>

              {/* Primary email row with copy action */}
              <div className="mt-6 flex items-center justify-between gap-3 border border-line bg-paper p-4">
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-stone">
                    Email
                  </p>
                  <a
                    href={`mailto:${contactInfo.email}`}
                    className="block truncate text-sm font-semibold text-ink transition hover:text-signal"
                  >
                    {contactInfo.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  aria-label="Copy email address"
                  className="flex h-9 w-9 shrink-0 items-center justify-center border border-line-strong text-ink transition hover:border-signal hover:text-signal"
                >
                  {copied ? <Check className="h-4 w-4 text-signal" /> : <Copy className="h-4 w-4" />}
                </button>
              </div>

              {contactInfo.location && (
                <div className="mt-3 flex items-center gap-3 border border-line bg-paper p-4">
                  <MapPin className="h-4 w-4 shrink-0 text-signal" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-stone">
                      Location
                    </p>
                    <p className="text-sm font-medium text-ink">{contactInfo.location}</p>
                  </div>
                </div>
              )}

              {/* Social links rendered dynamically from src/data/socials.js */}
              <div className="mt-6 border-t border-line pt-5">
                <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-stone">
                  Profiles &amp; Links
                </p>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {socials.map((item) => {
                    const Icon = iconMap[item.icon] || Mail;
                    if (item.url) {
                      return (
                        <a
                          key={item.id}
                          href={item.url}
                          target={item.external ? '_blank' : undefined}
                          rel={item.external ? 'noopener noreferrer' : undefined}
                          className="flex items-center justify-between border border-line-strong bg-paper px-3.5 py-2.5 text-sm font-medium text-ink transition hover:border-signal hover:text-signal"
                        >
                          <span className="flex items-center gap-2">
                            <Icon className="h-4 w-4 text-signal" />
                            {item.label}
                          </span>
                          <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
                        </a>
                      );
                    }
                    return (
                      <span
                        key={item.id}
                        title={item.configHint || 'Configure URL in src/data/socials.js'}
                        className="flex items-center gap-2 border border-dashed border-line-strong px-3.5 py-2.5 font-mono text-xs text-stone"
                      >
                        <Icon className="h-3.5 w-3.5 opacity-60" />
                        {item.label} (pending)
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right contact form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
}



================================================
FILE: src/sections/EducationSection.jsx
================================================
import { motion } from 'framer-motion';
import { Calendar, GraduationCap, MapPin } from 'lucide-react';
import { education } from '../data/education';
import SectionHeader from '../components/SectionHeader';

export default function EducationSection() {
  return (
    <section id="education" aria-labelledby="education-heading" className="editorial-section">
      <div className="editorial-container">
        <SectionHeader
          id="education-heading"
          index="06"
          eyebrow="Academic Background"
          title="Education"
          serifAccent="& record."
          description="Academic qualifications managed from src/data/education.js."
        />

        <div className="space-y-6">
          {education.map((edu, idx) => (
            <motion.article
              key={edu.id || edu.degree}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="editorial-card p-7 sm:p-10"
            >
              <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-start">
                <div className="max-w-2xl">
                  <div className="mb-3 flex flex-wrap items-center gap-4 font-mono text-xs text-stone">
                    {edu.index && (
                      <span className="font-semibold text-signal">{edu.index}</span>
                    )}
                    {edu.period && (
                      <span className="inline-flex items-center gap-1.5 text-ink">
                        <Calendar className="h-3.5 w-3.5 text-signal" />
                        {edu.period}
                      </span>
                    )}
                    {edu.location && (
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-signal" />
                        {edu.location}
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                    {edu.degree}
                  </h3>
                  <p className="mt-2 text-base font-medium text-ink">
                    {edu.institution}
                  </p>
                  {edu.university && (
                    <p className="mt-0.5 text-sm text-stone">{edu.university}</p>
                  )}

                  {edu.details && edu.details.length > 0 && (
                    <ul className="mt-5 space-y-2 text-sm leading-relaxed text-stone">
                      {edu.details.map((line, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-signal" aria-hidden="true" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {edu.scoreValue && (
                  <div className="flex shrink-0 items-center gap-4 border border-ink bg-paper px-6 py-5 lg:flex-col lg:gap-1 lg:text-center">
                    <GraduationCap className="h-5 w-5 text-signal" />
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-stone">
                        {edu.scoreLabel || 'Score'}
                      </p>
                      <p className="font-display text-4xl font-bold tracking-tight text-signal">
                        {edu.scoreValue}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}



================================================
FILE: src/sections/ExperienceSection.jsx
================================================
import { experience } from '../data/experience';
import SectionHeader from '../components/SectionHeader';
import ExperienceTimeline from '../components/ExperienceTimeline';

export default function ExperienceSection() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="editorial-section">
      <div className="editorial-container">
        <SectionHeader
          id="experience-heading"
          index="04"
          eyebrow="Experience"
          title="Practical"
          serifAccent="training."
          description="Internships and hands-on roles managed directly in src/data/experience.js."
        />

        <ExperienceTimeline items={experience} />
      </div>
    </section>
  );
}



================================================
FILE: src/sections/HeroSection.jsx
================================================
import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import { profile } from '../data/profile';
import { useReducedMotion } from '../hooks/useReducedMotion';
import HeroSculptureCanvas from '../components/three/HeroSculptureCanvas';
import MagneticButton from '../components/MagneticButton';

export default function HeroSection() {
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleMouseMove = (e) => {
    if (reducedMotion || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: nx * 16, y: ny * 14 });
  };

  const handleMouseLeave = () => setParallax({ x: 0, y: 0 });

  return (
    <section
      ref={sectionRef}
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-label="Introduction"
      className="theme-surface relative flex min-h-screen items-center overflow-hidden bg-paper pb-16 pt-28 lg:pb-20 lg:pt-24"
    >
      {/* Subtle architectural hairline grid */}
      <div
        aria-hidden="true"
        className="editorial-grid-lines pointer-events-none absolute inset-0 opacity-65"
      />

      <div className="editorial-container relative z-10 grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
        {/* Left editorial typography — staggered reveal */}
        <div className="order-2 min-w-0 max-w-full lg:order-1 lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-6 inline-flex max-w-full items-center gap-2.5 border border-line-strong bg-surface-elevated px-3.5 py-1.5 theme-surface"
          >
            <span className="h-2 w-2 shrink-0 bg-signal" aria-hidden="true" />
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink">
              {profile.availability}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-5xl font-bold leading-[0.98] tracking-[-0.03em] text-ink sm:text-6xl xl:text-[4.85rem]"
          >
            {profile.firstName}{' '}
            <span className="font-serif font-normal italic text-signal">
              {profile.lastName}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="mt-5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-stone sm:text-sm"
          >
            {profile.title} — {profile.location}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-ink/85 sm:text-lg"
          >
            {profile.tagline}
          </motion.p>

          {/* Magnetic primary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.32 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              type="button"
              onClick={() => scrollTo('projects')}
              className="editorial-btn-primary group inline-flex items-center gap-2 rounded-editorial px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-wider"
            >
              View Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </MagneticButton>

            <MagneticButton
              type="button"
              onClick={() => scrollTo('contact')}
              className="editorial-btn-secondary inline-flex items-center gap-2 rounded-editorial px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-wider"
            >
              Contact Me
              <ArrowUpRight className="h-4 w-4 text-signal" />
            </MagneticButton>
          </motion.div>

          {/* Editorial factual strip */}
          {profile.heroFacts && profile.heroFacts.length > 0 && (
            <motion.dl
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-line pt-6"
            >
              {profile.heroFacts.map((fact) => (
                <div key={fact.label} className="min-w-0">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-stone">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 font-display text-2xl font-bold tracking-tight text-ink sm:text-[1.75rem]">
                    {fact.value}
                  </dd>
                  {fact.note && (
                    <p className="mt-0.5 font-mono text-[10px] text-stone sm:text-[11px]">
                      {fact.note}
                    </p>
                  )}
                </div>
              ))}
            </motion.dl>
          )}
        </div>

        {/* Right 3D Orbital Data Sphere with cursor parallax */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 min-w-0 max-w-full lg:order-2 lg:col-span-6"
        >
          <div
            className="theme-surface relative h-[320px] w-full border border-line bg-surface-elevated/70 sm:h-[420px] lg:h-[560px]"
            style={
              reducedMotion
                ? undefined
                : {
                    transform: `translate3d(${parallax.x.toFixed(1)}px, ${parallax.y.toFixed(1)}px, 0)`,
                    transition: 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1)',
                  }
            }
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-3 z-10 font-mono text-[10px] uppercase tracking-[0.16em] text-stone"
            >
              Fig. 01 — Orbital Data Sphere
            </span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-3 right-3 z-10 font-mono text-[10px] uppercase tracking-[0.16em] text-stone"
            >
              Drag to rotate
            </span>
            <HeroSculptureCanvas />
          </div>
        </motion.div>
      </div>

      {/* Subtle scroll indicator */}
      <button
        type="button"
        onClick={() => scrollTo('about')}
        aria-label="Scroll to About section"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-stone transition hover:text-signal md:flex"
      >
        <span>Scroll</span>
        <ArrowDown className="h-3.5 w-3.5" />
      </button>
    </section>
  );
}



================================================
FILE: src/sections/ProjectsSection.jsx
================================================
import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { projects } from '../data/projects';
import SectionHeader from '../components/SectionHeader';
import ProjectCard from '../components/ProjectCard';
import ProjectModal from '../components/ProjectModal';

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const categories = useMemo(() => {
    const unique = new Set(projects.map((p) => p.category).filter(Boolean));
    return ['All', ...Array.from(unique)];
  }, []);

  const visibleProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" aria-labelledby="projects-heading" className="editorial-section">
      <div className="editorial-container">
        <SectionHeader
          id="projects-heading"
          index="03"
          eyebrow="Selected Work"
          title="Featured"
          serifAccent="projects."
          description="Applied machine learning and full-stack data engineering builds. Rendered dynamically from src/data/projects.js."
        />

        {categories.length > 2 && (
          <div className="mb-8 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`border px-3.5 py-1.5 font-mono text-xs uppercase tracking-wider transition ${
                  activeCategory === cat
                    ? 'border-signal bg-signal text-accent-contrast'
                    : 'border-line-strong bg-transparent text-stone hover:border-ink hover:text-ink'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {visibleProjects.length === 0 ? (
          <p className="border border-dashed border-line-strong p-6 text-sm text-stone">
            No projects configured yet. Add entries in <code>src/data/projects.js</code>.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
            {visibleProjects.map((project, idx) => (
              <motion.div
                key={project.id || project.title}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="flex"
              >
                <ProjectCard project={project} onOpenDetails={setSelectedProject} />
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}



================================================
FILE: src/sections/SkillsSection.jsx
================================================
import { useState } from 'react';
import { skillCategories } from '../data/skills';
import SectionHeader from '../components/SectionHeader';
import SkillsGrid from '../components/SkillsGrid';
import DataCubeCanvas from '../components/three/DataCubeCanvas';

export default function SkillsSection() {
  const [selectedId, setSelectedId] = useState('all');

  const visibleCategories =
    selectedId === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === selectedId);

  return (
    <section id="skills" aria-labelledby="skills-heading" className="editorial-section">
      <div className="editorial-container">
        <SectionHeader
          id="skills-heading"
          index="02"
          eyebrow="Capabilities"
          title="Technical"
          serifAccent="skills."
          description="Edit src/data/skills.js to add, update, or remove categories and tools automatically."
        />

        {/* Interactive 3D Data Cube + Filter Controls */}
        <div className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="editorial-card flex flex-col overflow-hidden lg:col-span-4">
            <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-stone">
                Fig. 03 — Data Cube
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-signal">
                Drag
              </span>
            </div>
            <DataCubeCanvas className="h-56 sm:h-64" />
          </div>

          <div className="editorial-card flex flex-col justify-between p-6 sm:p-8 lg:col-span-8">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-signal">
                Structured Stack
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-ink">
                Filter capabilities by domain
              </h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-stone">
                Spanning exploratory data analysis, statistical modeling, relational database
                design, BI dashboards, and full-stack application deployment.
              </p>
            </div>

            {skillCategories.length > 1 && (
              <div
                role="tablist"
                aria-label="Filter skills by category"
                className="mt-6 flex flex-wrap gap-2"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={selectedId === 'all'}
                  onClick={() => setSelectedId('all')}
                  className={`border px-3.5 py-2 font-mono text-xs uppercase tracking-wider transition ${
                    selectedId === 'all'
                      ? 'border-signal bg-signal text-accent-contrast'
                      : 'border-line-strong bg-paper text-stone hover:border-ink hover:text-ink'
                  }`}
                >
                  All ({skillCategories.length})
                </button>
                {skillCategories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={selectedId === cat.id}
                    onClick={() => setSelectedId(cat.id)}
                    className={`border px-3.5 py-2 font-mono text-xs uppercase tracking-wider transition ${
                      selectedId === cat.id
                        ? 'border-signal bg-signal text-accent-contrast'
                        : 'border-line-strong bg-paper text-stone hover:border-ink hover:text-ink'
                    }`}
                  >
                    {cat.title}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <SkillsGrid categories={visibleCategories} />
      </div>
    </section>
  );
}



================================================
FILE: src/styles/global.css
================================================
@tailwind base;
@tailwind components;
@tailwind utilities;

/* Light theme defaults (Paper White) */
:root,
:root[data-theme='light'] {
  --color-bg: #F4F4F1;
  --color-text: #181818;
  --color-secondary: #62625E;
  --color-accent: #C8371D;
  --color-bg-rgb: 244 244 241;
  --color-text-rgb: 24 24 24;
  --color-secondary-rgb: 98 98 94;
  --color-accent-rgb: 200 55 29;
  --color-surface: #EAEAE6;
  --color-surface-elevated: #FAFAF8;
  --color-border: #D5D5D0;
  --color-border-strong: #B4B4AD;
  --color-accent-hover: #AC321C;
  --color-accent-soft: #F0E1DC;
  --color-accent-contrast: #FAF9F6;
}

/* Dark theme overrides (Ink Dark) */
:root[data-theme='dark'] {
  --color-bg: #121212;
  --color-text: #F4F4F1;
  --color-secondary: #B5B5AF;
  --color-accent: #F05A40;
  --color-bg-rgb: 18 18 18;
  --color-text-rgb: 244 244 241;
  --color-secondary-rgb: 181 181 175;
  --color-accent-rgb: 240 90 64;
  --color-surface: #1E1E1E;
  --color-surface-elevated: #1E1E1E;
  --color-border: #343434;
  --color-border-strong: #4D4D49;
  --color-accent-hover: #F3735C;
  --color-accent-soft: #3A201B;
  --color-accent-contrast: #FAF9F6;
}

@layer base {
  html {
    background-color: var(--color-bg);
    color: var(--color-text);
    font-family: 'Inter', system-ui, sans-serif;
    scroll-behavior: smooth;
  }

  body {
    background-color: var(--color-bg);
    color: var(--color-text);
    min-height: 100vh;
    overflow-x: hidden;
    transition: background-color 280ms ease, color 280ms ease;
  }

  ::selection {
    background-color: var(--color-accent);
    color: var(--color-accent-contrast);
  }

  h1,
  h2,
  h3,
  h4 {
    font-family: 'Space Grotesk', 'Inter', system-ui, sans-serif;
    color: var(--color-text);
  }

  :focus-visible {
    outline: 2px solid var(--color-accent);
    outline-offset: 3px;
  }
}

/* Smooth theme transition on major surface elements without disrupting animations */
.theme-surface {
  transition: background-color 260ms ease, border-color 260ms ease, color 260ms ease;
}

@layer components {
  .editorial-container {
    @apply mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12;
  }

  .editorial-section {
    @apply relative py-20 md:py-28;
    border-top: 1px solid var(--color-border);
    transition: border-color 260ms ease;
  }

  .editorial-card {
    background-color: var(--color-surface-elevated);
    border: 1px solid var(--color-border);
    transition:
      border-color 240ms ease,
      background-color 260ms ease,
      color 260ms ease;
  }

  .editorial-card:hover {
    border-color: var(--color-border-strong);
  }

  .editorial-btn-primary {
    background-color: var(--color-accent);
    color: var(--color-accent-contrast);
    border: 1px solid var(--color-accent);
    transition: background-color 200ms ease, border-color 200ms ease, transform 180ms ease;
  }

  .editorial-btn-primary:hover {
    background-color: var(--color-accent-hover);
    border-color: var(--color-accent-hover);
  }

  .editorial-btn-secondary {
    background-color: transparent;
    color: var(--color-text);
    border: 1px solid var(--color-border-strong);
    transition: border-color 200ms ease, color 200ms ease, background-color 200ms ease;
  }

  .editorial-btn-secondary:hover {
    border-color: var(--color-text);
    background-color: var(--color-surface);
  }

  .editorial-tag {
    border: 1px solid var(--color-border);
    background-color: var(--color-bg);
    color: var(--color-secondary);
    transition: background-color 220ms ease, border-color 220ms ease, color 220ms ease;
  }

  .editorial-grid-lines {
    background-image:
      linear-gradient(to right, rgb(var(--color-text-rgb) / 0.05) 1px, transparent 1px),
      linear-gradient(to bottom, rgb(var(--color-text-rgb) / 0.05) 1px, transparent 1px);
    background-size: 64px 64px;
  }
}

::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: var(--color-bg);
}

::-webkit-scrollbar-thumb {
  background: var(--color-border-strong);
}

::-webkit-scrollbar-thumb:hover {
  background: var(--color-accent);
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }

  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}


