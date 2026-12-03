import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import HireApp from './HireApp';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HireApp />
  </StrictMode>
);
