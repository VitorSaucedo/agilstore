import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css'; // Injeta as diretivas globais do Tailwind CSS no topo da árvore de estilos

// Ponto de entrada da aplicação.
const rootElement = document.getElementById('root');
const root = ReactDOM.createRoot(rootElement);

root.render(
  /**
   * React.StrictMode: Ativa verificações de desenvolvimento que ajudam a identificar 
   * efeitos colaterais e práticas depreciadas, garantindo um código mais robusto.
   */
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);