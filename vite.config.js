import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Se mantienen los nombres REACT_APP_* y la carpeta `build` de Create React App
  // para no tener que tocar la configuración del hosting.
  envPrefix: 'REACT_APP_',
  build: { outDir: 'build' },
  server: { port: 3000 },
  test: {
    environment: 'happy-dom',
    globals: true,
    setupFiles: './src/setupTests.js',
  },
});
