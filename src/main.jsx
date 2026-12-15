import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles.css';

/* Wait (at most 1.5 s) for the fonts to arrive before showing the site.
   Otherwise the page first draws in a fallback font and then jumps when the
   real fonts load, which makes the opening animations look jerky. */
const fontsReady = document.fonts?.ready ?? Promise.resolve();
const timeout = new Promise((resolve) => setTimeout(resolve, 1500));

Promise.race([fontsReady, timeout]).then(() => {
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <App />
    </StrictMode>
  );
});
