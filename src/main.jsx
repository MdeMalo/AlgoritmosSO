import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './styles.css';

// Render the top-level application into the root div. Using
// React.StrictMode helps surface potential problems by invoking
// certain lifecycle functions twice in development.
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);