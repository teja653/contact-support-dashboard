import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { LoaderProvider } from './context/LoaderContext';
import './styles.css';

const container = document.getElementById('root');
const root = createRoot(container);
root.render(
  <LoaderProvider>
    <App />
  </LoaderProvider>
);
