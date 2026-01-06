// src/features/cars/CarList.jsx
import React from 'react';
import { useGetCarsQuery } from '../api/apiSlice'; // Импортируем наш хук

function CarList() {
  // Используем хук для получения данных
  const {
    data: cars = [], // Данные или пустой массив по умолчанию
    isLoading,      // Статус загрузки
    isSuccess,      // Статус успешного выполнения
    isError,        // Статус ошибки
    error,          // Объект ошибки
  } = useGetCarsQuery(); // Можно добавить опции, например { pollingInterval: 3000 } для автообновления каждые 3 сек

  let content;

  if (isLoading) {
    content = <p>Загрузка машин...</p>;
  } else if (isSuccess) {
    if (cars.length === 0) {
        content = <p>Нет машин для отображения.</p>;
    } else {
        content = (
            <ul>
            {cars.map((car) => (
                <li key={car.id}>
                {car.year} {car.make} {car.model} - ${car.price}
                </li>
            ))}
            </ul>
        );
    }
  } else if (isError) {
    console.error('Ошибка загрузки машин:', error);
    content = <p style={{ color: 'red' }}>Ошибка загрузки данных.</p>;
  }

  return (
    <div>
      <h2>Список машин (Vite + RTKQ)</h2>
      {content}
    </div>
  );
}

export default CarList;