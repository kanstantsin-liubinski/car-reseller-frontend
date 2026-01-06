// src/app/store.js
import { configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query'; // Не обязательно, но полезно для refetchOnFocus/Reconnect
import { apiSlice } from '../features/api/apiSlice'; // Создадим этот файл следующим

export const store = configureStore({
  reducer: {
    // Добавляем reducer от нашего API slice под ключом, указанным в reducerPath
    [apiSlice.reducerPath]: apiSlice.reducer,
    // Здесь могут быть другие reducers вашего приложения
  },
  // Добавляем middleware от RTK Query. Это обязательно!
  // Он управляет кэшированием, инвалидацией, опросами и т.д.
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(apiSlice.middleware),
});

// Опционально: Настраивает слушатели для refetchOnFocus/refetchOnReconnect
setupListeners(store.dispatch);