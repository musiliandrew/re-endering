import React from 'react';
import { createRoot } from 'react-dom/client'; // Import createRoot
import App from './App';
import './App.css'; // Adjust this if you moved App.css to src/styles

const container = document.getElementById('root');
const root = createRoot(container); // Create a root
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);