// src/App.jsx
import React from 'react';
import CarList from './features/cars/CarList'; // Импортируем наш компонент
import './App.css'; // Можно удалить или настроить стили

function App() {
  return (
    <> {/* Используем React Fragment вместо div, если корневой элемент не нужен */}
      <h1>Car Reseller Simulator</h1>
      <CarList />
    </>
  );
}

export default App;