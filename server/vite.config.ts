import { defineConfig } from 'vite';

// Builds the server into dist/index.js with Vite (the same tool as the client).
// The shared package is bundled in; other packages stay in node_modules.
export default defineConfig({
  build: {
    ssr: 'src/index.ts',
    outDir: 'dist',
    target: 'node24',
    sourcemap: true,
    emptyOutDir: true,
    rollupOptions: { output: { entryFileNames: 'index.js' } },
  },
  ssr: { noExternal: ['@app/shared'] },
});
