import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, HashRouter } from 'react-router-dom';
import App from './App.jsx';
import './index.css';

const Router = import.meta.env.VITE_HASH ? HashRouter : BrowserRouter;
createRoot(document.getElementById('root')).render(<StrictMode><Router><App /></Router></StrictMode>);

if ('serviceWorker' in navigator && import.meta.env.PROD && !import.meta.env.VITE_HASH) addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));
