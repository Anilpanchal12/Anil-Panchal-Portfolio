/**
 * Centralized Local Technology Icon Mapping
 *
 * Every icon is stored locally under `src/assets/icons/technologies/`
 * (zero external CDN URLs at runtime). Supports case/punctuation normalization
 * and marks dark-monochrome brand logos so `TechIcon` places them on a clean
 * high-contrast neutral backing in Dark Mode without altering brand colors.
 */

import pythonIcon from '../assets/icons/technologies/python.svg';
import numpyIcon from '../assets/icons/technologies/numpy.svg';
import pandasIcon from '../assets/icons/technologies/pandas.svg';
import matplotlibIcon from '../assets/icons/technologies/matplotlib.svg';
import scikitlearnIcon from '../assets/icons/technologies/scikitlearn.svg';
import mysqlIcon from '../assets/icons/technologies/mysql.svg';
import postgresqlIcon from '../assets/icons/technologies/postgresql.svg';
import powerbiIcon from '../assets/icons/technologies/powerbi.svg';
import excelIcon from '../assets/icons/technologies/excel.svg';
import javascriptIcon from '../assets/icons/technologies/javascript.svg';
import fastapiIcon from '../assets/icons/technologies/fastapi.svg';
import nodejsIcon from '../assets/icons/technologies/nodejs.svg';
import reactIcon from '../assets/icons/technologies/react.svg';
import gitIcon from '../assets/icons/technologies/git.svg';
import githubIcon from '../assets/icons/technologies/github.svg';
import expressIcon from '../assets/icons/technologies/express.svg';
import socketioIcon from '../assets/icons/technologies/socketio.svg';
import jwtIcon from '../assets/icons/technologies/jwt.svg';
import etlIcon from '../assets/icons/technologies/etl.svg';
import dbmsIcon from '../assets/icons/technologies/dbms.svg';
import randomForestIcon from '../assets/icons/technologies/randomforest.svg';

export const technologyIcons = {
  Python: pythonIcon,
  NumPy: numpyIcon,
  Pandas: pandasIcon,
  Matplotlib: matplotlibIcon,
  'Scikit-learn': scikitlearnIcon,
  MySQL: mysqlIcon,
  PostgreSQL: postgresqlIcon,
  'Power BI': powerbiIcon,
  Excel: excelIcon,
  JavaScript: javascriptIcon,
  FastAPI: fastapiIcon,
  'Node.js': nodejsIcon,
  React: reactIcon,
  Git: gitIcon,
  GitHub: githubIcon,
  Express: expressIcon,
  'Socket.IO': socketioIcon,
  'JWT Authentication': jwtIcon,
  'ETL Pipelines': etlIcon,
  DBMS: dbmsIcon,
  'Random Forest': randomForestIcon,
};

// Normalize common capitalization, spacing, and punctuation variants
function normalizeTechKey(name) {
  return String(name || '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
}

const normalizedLookup = new Map(
  Object.entries(technologyIcons).map(([label, src]) => [normalizeTechKey(label), { label, src }])
);

// Extra alias entries pointing to existing local assets (no duplicate files)
const ALIASES = {
  node: 'nodejs',
  reactjs: 'react',
  js: 'javascript',
  sklearn: 'scikitlearn',
  postgres: 'postgresql',
  expressjs: 'express',
  socket: 'socketio',
  jwt: 'jwtauthentication',
  jsonwebtoken: 'jwtauthentication',
  microsoftexcel: 'excel',
  microsoftpowerbi: 'powerbi',
  etl: 'etlpipelines',
  rf: 'randomforest',
};

// Official logos containing dark/black fills that need a crisp light backing in Dark Theme
const DARK_INK_KEYS = new Set(['github', 'express', 'socketio', 'pandas']);

export function resolveTechnologyIcon(name) {
  const key = normalizeTechKey(name);
  if (!key) return { src: null, needsLightBacking: false };
  const resolvedKey = ALIASES[key] || key;
  const entry = normalizedLookup.get(resolvedKey);
  if (!entry) return { src: null, needsLightBacking: false };
  return {
    src: entry.src,
    needsLightBacking: DARK_INK_KEYS.has(resolvedKey),
  };
}
