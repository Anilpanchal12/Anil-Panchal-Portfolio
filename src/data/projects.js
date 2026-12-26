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
    githubUrl: ('https://github.com/Anilpanchal12/foodexpress').trim(),
    demoUrl: (env.VITE_FOODEXPRESS_DEMO || '').trim(),
  },
];
