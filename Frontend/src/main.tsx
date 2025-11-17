import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';
// Import global app styles (background, helpers)
import './assets/styles/global.css';
import { ReferenceDataProvider } from './contexts/ReferenceDataContext';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ReferenceDataProvider>
      <App />
    </ReferenceDataProvider>
  </React.StrictMode>,
);