import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
// FIX: Import 'process' to provide correct types for 'process.cwd()' and resolve the error.
import process from 'process'

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    plugins: [react()],
    define: {
      // Replaces process.env.API_KEY with the value from the environment
      // during the build process. This is necessary to make the API key
      // available in the client-side code and resolve build errors.
      'process.env.API_KEY': JSON.stringify(env.API_KEY),
    },
  }
})
