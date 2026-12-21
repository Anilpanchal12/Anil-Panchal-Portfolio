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
