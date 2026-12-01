import React from 'react';
import ReactDOM from 'react-dom/client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import App from './App';
import './app.css';

// Створюємо клієнт TanStack Query
const queryClient = new QueryClient();

// Запускаємо React-застосунок
ReactDOM.createRoot(document.getElementById('root')!).render(

    <React.StrictMode>

        {/* Обгортаємо App у QueryClientProvider */}
        <QueryClientProvider client={queryClient}>
            <App />
        </QueryClientProvider>

    </React.StrictMode>
);
