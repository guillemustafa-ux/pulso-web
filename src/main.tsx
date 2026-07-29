import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Fuentes autohospedadas (regla v3: cero CDNs)
import '@fontsource/bricolage-grotesque/500.css';
import '@fontsource/ibm-plex-sans/400.css';
import '@fontsource/ibm-plex-sans/500.css';
import '@fontsource/ibm-plex-mono/400.css';
import '@fontsource/ibm-plex-mono/500.css';
import '@fontsource/caveat/500.css';
import '@fontsource/caveat/600.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/components.css';
import App from './App.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
