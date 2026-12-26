import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles.css';
import './styles/black-redesign.css';
import './styles/components.css';
import './styles/calendar.css';
import './styles/home.css';
import './styles/admin.css';
import './styles/pages.css';
import './styles/white-accents.css';

const root = document.getElementById('root');

if (!root) {
  throw new Error('Could not find the application root element.');
}

createRoot(root).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
