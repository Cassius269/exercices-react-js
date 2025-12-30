import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vite.dev/config/
export default defineConfig({ 
  plugins: [react()], // HMR inclus par défaut 
  server: { 
    hmr: true // Explicitement activé (défaut) 
  } 

}) 