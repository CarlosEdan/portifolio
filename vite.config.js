import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' faz o site funcionar em qualquer endereço,
// inclusive em subpastas como usuario.github.io/portfolio
export default defineConfig({
  base: './',
  plugins: [react()],
  // O three.js passa de 500 kB, mas só é baixado depois que a página já apareceu
  build: { chunkSizeWarningLimit: 900 },
})
