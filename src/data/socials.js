/**
 * Social & Direct Contact Links
 * Populate `VITE_GITHUB_URL` / `VITE_LINKEDIN_URL` in `.env`, or edit `url`
 * directly here. Empty URLs gracefully display as configurable placeholders.
 */

const cleanUrl = (value) => (typeof value === 'string' ? value.trim() : '');

const LINKEDIN_URL =
  cleanUrl(import.meta.env.VITE_LINKEDIN_URL) ||
  'https://www.linkedin.com/in/anil-panchal-4497253b8/';
const GITHUB_URL =
  cleanUrl(import.meta.env.VITE_GITHUB_URL) ||
  'https://github.com/Anilpanchal12';

export const contactInfo = {
  email: 'anilpanchall012@gmail.com',
  phoneDisplay: '99787 15982',
  phoneHref: '+919978715982',
  location: 'Mehsana, Gujarat, India',
};

export const socials = [
  {
    id: 'email',
    label: 'Email',
    handle: 'anilpanchall012@gmail.com',
    url: 'mailto:anilpanchall012@gmail.com',
    icon: 'mail',
    external: false,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'in/anil-panchal-4497253b8',
    url: LINKEDIN_URL,
    icon: 'linkedin',
    external: true,
    configHint: 'Set VITE_LINKEDIN_URL in .env or src/data/socials.js',
  },
  {
    id: 'github',
    label: 'GitHub',
    handle: '@Anilpanchal12',
    url: GITHUB_URL,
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
