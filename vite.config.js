import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite configuration for the CPU scheduling visualisation project.
// This configuration enables the React plugin so that JSX files are
// processed correctly. No additional configuration is required at
// this stage.

export default defineConfig({
  plugins: [react()],
  build: {
    // Modern browsers are targeted by default. Adjust as necessary.
    target: 'es2017'
  }
});