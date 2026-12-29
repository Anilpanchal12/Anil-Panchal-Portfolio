/**
 * Runtime environment configuration.
 * Optional URLs and endpoints can be supplied via `.env`.
 */

const clean = (value) => (typeof value === 'string' ? value.trim() : '');

export const siteConfig = {
  siteUrl: clean(import.meta.env.VITE_SITE_URL) || 'https://anil-panchal-portfolio.vercel.app/',
  resumeUrl: clean(import.meta.env.VITE_RESUME_URL) || '/Anil_Panchal_Resume_.pdf',
  contactFormEndpoint: clean(import.meta.env.VITE_CONTACT_FORM_ENDPOINT),
};
