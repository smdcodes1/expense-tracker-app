import { defineConfig,loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path';
// https://vite.dev/config/
export default defineConfig(({mode})=> {
  const env = loadEnv(mode, '.', '');
 return {
    plugins: [
      react(),
      tailwindcss()
    ],
    // define: {
    //         'process.env.API_KEY': JSON.stringify(env.OPENAI_API_KEY),
    //         'process.env.OPENAI_API_KEY': JSON.stringify(env.OPENAI_API_KEY)
    // },
    resolve: {
          alias: {
            '@': path.resolve(__dirname, '.'),
          }
    }
 };
});
