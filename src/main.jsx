import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import './styles.css';
import './ui-corrections.css';
import './final-responsive.css';
import './home-final.css';
import './responsive-fixes.css';
import './final-footer.css';
import './hero-navbar-sync.css';
import './explore-pantry-corrections.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode><BrowserRouter><App /></BrowserRouter></React.StrictMode>
);
