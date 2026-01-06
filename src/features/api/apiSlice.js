/* eslint-disable no-unused-vars */
// src/features/api/apiSlice.js
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

// Создаем API slice
export const apiSlice = createApi({
  // Ключ, под которым reducer будет храниться в store (см. store.js)
  reducerPath: 'api',
  // Базовая функция для всех запросов. fetchBaseQuery - удобная обертка над fetch.
  baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:4000' }), // URL вашего NestJS бэкенда
  // Теги используются для кэширования и автоматической инвалидации (обновления) данных.
  tagTypes: ['Car'],
  // Определяем "endpoints" - операции, которые можно выполнять с API
  endpoints: (builder) => ({
    // Название эндпоинта: getCars
    getCars: builder.query({
      // Функция query определяет путь и параметры запроса
      query: () => '/cars', // Относительный путь к эндпоинту на бэкенде
      // Указываем, что этот запрос предоставляет данные с тегом 'Car'.
      // Это важно для автоматического обновления данных при мутациях (добавлении/удалении).
      // Более сложный вариант для списков, чтобы помечать и отдельные элементы:
       providesTags: (result = [], error, arg) => [
        'Car', // Общий тег для всего списка
        ...result.map(({ id }) => ({ type: 'Car', id })), // Индивидуальные теги для каждой машины
       ]
      // Простой вариант: providesTags: ['Car'],
    }),
    // Здесь можно будет добавить другие эндпоинты (например, для добавления машины)
    // addCar: builder.mutation({
    //   query: (newCar) => ({
    //     url: '/cars',
    //     method: 'POST',
    //     body: newCar,
    //   }),
    //   // При успешном добавлении, инвалидируем кэш с тегом 'Car',
    //   // чтобы список машин автоматически обновился.
    //   invalidatesTags: ['Car'],
    // }),
  }),
});

// RTK Query автоматически генерирует хуки для каждого эндпоинта
// Экспортируем хук для использования в компонентах: use[НазваниеЭндпоинта]Query/Mutation
export const { useGetCarsQuery /*, useAddCarMutation */ } = apiSlice;