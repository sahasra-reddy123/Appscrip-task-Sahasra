import React from 'react';
import ReactDOM from 'react-dom/client';
import './App.css';
import App from './App';

// React 18 version — use createRoot
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
