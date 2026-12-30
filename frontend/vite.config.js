import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Saat `npm run dev`, request API ke /products diteruskan ke backend Express (port 3000),
// sedangkan navigasi/reload halaman browser (Accept: text/html) tetap dilayani oleh SPA React.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      '/products': {
        target: 'http://localhost:3000',
        bypass(req) {
          if (req.method === 'GET' && req.headers.accept?.includes('text/html')) {
            return '/index.html';
          }
        },
      },
    },
  },
});
