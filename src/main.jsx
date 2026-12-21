import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { MotionConfig } from 'framer-motion';
import { applyTheme, theme } from './config/theme';
import App from './App';
import './styles/global.css';

// Inject centralized theme colors as CSS custom properties before first render
applyTheme(theme);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <App />
    </MotionConfig>
  </StrictMode>
);
