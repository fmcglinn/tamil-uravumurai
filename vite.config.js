import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// For GitHub Pages project sites, base must match the repo name.
// Change this if your repo is named something other than 'tamil-kinship'.
export default defineConfig({
  plugins: [react()],
  base: '/tamil-kinship/',
})
