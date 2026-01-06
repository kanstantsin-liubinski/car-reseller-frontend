// src/main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css'; // Стандартные стили Vite

import { store } from './app/store'; // Импортируем store
import { Provider } from 'react-redux'; // Импортируем Provider

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* Оборачиваем App в Provider и передаем ему store */}
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>,
);