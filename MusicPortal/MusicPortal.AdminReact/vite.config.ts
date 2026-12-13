import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// Проксі дозволяє працювати з API без зміни CORS у режимі розробки.
export default defineConfig({ plugins: [react()], server: { port: 5173, strictPort: true, proxy: { '/api': { target: 'https://localhost:7001', changeOrigin: true, secure: false } } } });
