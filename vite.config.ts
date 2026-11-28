import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: '/CodeSync/',
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
    // These platforms do not consistently permit browser cross-origin requests.
    // Keeping the proxy local means usernames and public stats remain the only data sent.
    proxy: {
      '/api/leetcode': { target: 'https://leetcode.com', changeOrigin: true, rewrite: (path) => path.replace(/^\/api\/leetcode/, '') },
      '/api/codeforces': { target: 'https://codeforces.com', changeOrigin: true, rewrite: (path) => path.replace(/^\/api\/codeforces/, '') },
      '/api/codechef': { target: 'https://www.codechef.com', changeOrigin: true, rewrite: (path) => path.replace(/^\/api\/codechef/, '') },
      '/api/atcoder': { target: 'https://atcoder.jp', changeOrigin: true, rewrite: (path) => path.replace(/^\/api\/atcoder/, '') },
      '/api/geeksforgeeks': { target: 'https://mygfg-api.vercel.app', changeOrigin: true, rewrite: (path) => path.replace(/^\/api\/geeksforgeeks/, '') },
    },
  },
});
