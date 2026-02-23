import { defineConfig } from 'vite';
import path from 'path';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [
    // React plugin for JSX/React features
    react(),
    // Tailwind plugin for utility classes
    tailwindcss(),
  ],

  resolve: {
    alias: {
      // '@' points to the src folder
      '@': path.resolve(__dirname, './src'),
    },
  },

  // File types you can import as raw modules
  assetsInclude: ['**/*.svg', '**/*.csv'],
});