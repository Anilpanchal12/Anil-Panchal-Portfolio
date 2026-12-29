/**
 * Projects Data
 * Add a new object to this array and it renders automatically in ProjectsSection.
 * Optional fields: `image`, `imageAlt`, `imageCaption`, `screenshots`, `githubUrl`,
 * `demoUrl`, `highlights`, `architecture`, `year`, `status`.
 *
 * Adding local project images (JPG, JPEG, PNG, WebP):
 *   1. Save files inside `src/assets/images/projects/` (e.g. `foodexpress-dashboard.webp`).
 *   2. Import them here: `import carCover from '../assets/images/projects/car-price-predictor.webp';`
 *   3. Set `image: carCover` and optionally `screenshots: [{ src: carShot1, alt: '...', caption: '...' }]`
 *      (plain imported strings are also supported in `screenshots`).
 *
 * Do not invent metrics or live URLs — leave links empty until ready.
 */

import car01 from '../assets/images/projects/car-price-predictor/car01.png';
import car02 from '../assets/images/projects/car-price-predictor/car02.png';
import car03 from '../assets/images/projects/car-price-predictor/car03.png';
import car04 from '../assets/images/projects/car-price-predictor/car04.png';

import foodexpress01 from '../assets/images/projects/foodexpress/foodexpress01.png';
import foodexpress02 from '../assets/images/projects/foodexpress/foodexpress02.png';
import foodexpress03 from '../assets/images/projects/foodexpress/fooexpress03.png';
import foodexpress04 from '../assets/images/projects/foodexpress/foodexpress04.png';

import hostel01 from '../assets/images/projects/campusstay/hostel01.png';
import hostel02 from '../assets/images/projects/campusstay/hostel02.png';
import hostel03 from '../assets/images/projects/campusstay/hostel03.png';
import hostel04 from '../assets/images/projects/campusstay/hostel04.png';
import hostel05 from '../assets/images/projects/campusstay/hostel05.png';
import hostel06 from '../assets/images/projects/campusstay/hostel06.png';
import hostel07 from '../assets/images/projects/campusstay/Hostel07.png';
import hostel08 from '../assets/images/projects/campusstay/Hostel08.png';

const cleanUrl = (value) => (typeof value === 'string' ? value.trim() : '');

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
    image: car01,
    imageAlt: 'Second-Hand Car Price Predictor preview',
    imageCaption: '',
    screenshots: [car02, car03, car04],
    githubUrl: cleanUrl(import.meta.env.VITE_CAR_PREDICTOR_REPO),
    demoUrl: cleanUrl(import.meta.env.VITE_CAR_PREDICTOR_DEMO),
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
    image: foodexpress01,
    imageAlt: 'Foodexpress preview',
    imageCaption: '',
    screenshots: [foodexpress02, foodexpress03, foodexpress04],
    githubUrl: ('https://github.com/Anilpanchal12/foodexpress').trim(),
    demoUrl: cleanUrl(import.meta.env.VITE_FOODEXPRESS_DEMO),
  },
  {
    id: 'campusstay',
    index: '03',
    title: 'CampusStay',
    subtitle: 'Hostel Management System',
    category: 'Full Stack & Data',
    status: 'Completed',
    year: '',
    description:
      'Full-stack hostel management system with role-based portals for students and wardens, handling room allocation, fees, mess, leaves, complaints, and exit requests.',
    highlights: [
      'Built separate student and warden portals covering rooms, fees, mess, leaves, complaints, and hostel exits.',
      'Secured REST APIs with session-based authentication, bcrypt hashing, role-based access control, and rate limiting.',
      'Automated monthly billing with room-type rent and mess deductions for skipped meals and approved leaves.',
      'Designed a 13-table PostgreSQL schema and used transactions and row locking for safer room allocation.',
    ],
    technologies: [
      'React',
      'Node.js',
      'Express',
      'PostgreSQL',
      'Sequelize',
      'Session Authentication',
    ],
    architecture: [
      { step: '01', label: 'Role-Based UI', detail: 'Dedicated dashboards and workflows for students and wardens.' },
      { step: '02', label: 'Auth & Security', detail: 'Database-backed sessions, bcrypt hashing, RBAC, Helmet, and rate limiting.' },
      { step: '03', label: 'Business Logic', detail: 'Room allocation, leave-linked meal skips, and automated fee generation.' },
      { step: '04', label: 'Data Layer', detail: '13-table PostgreSQL schema managed through Sequelize.' },
    ],
    visualVariant: 'network',
    image: hostel01,
    imageAlt: 'CampusStay hostel management system preview',
    imageCaption: '',
    screenshots: [hostel02, hostel03, hostel04, hostel05, hostel06, hostel07, hostel08],
    githubUrl: ('https://github.com/Anilpanchal12/CampusStay').trim(),
    demoUrl: cleanUrl(import.meta.env.VITE_CAMPUSSTAY_DEMO),
  },
];
