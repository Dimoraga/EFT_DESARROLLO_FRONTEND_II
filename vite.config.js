import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import istanbul from 'vite-plugin-istanbul';

export default defineConfig({
  plugins: [
    react(),
    // Instrumentación para medir cobertura E2E (solo con COVERAGE=true)
    process.env.COVERAGE === 'true' && istanbul({ include: 'src/*', exclude: ['node_modules', 'cypress'], extension: ['.js', '.jsx'], requireEnv: false }),
  ].filter(Boolean),
  server: { port: 5173, proxy: { '/api': 'http://localhost:4000', '/graphql': 'http://localhost:4000' } },
});
