import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { MotionConfig } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import { THEME_STORAGE_KEY, applyTheme } from './config/theme';
import App from './App';
import './styles/global.css';

// Synchronously apply persisted preference (light | dark | system) before first paint
try {
  const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
  const initialPref =
    saved === 'dark' || saved === 'light' || saved === 'system' ? saved : 'light';
  applyTheme(initialPref);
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
