import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' lets the site work at username.github.io/any-repo-name/
export default defineConfig({ base: './', plugins: [react()] })
