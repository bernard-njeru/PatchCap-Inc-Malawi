import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  // Relative asset paths, so the build works from a subfolder
  // (for example patchcap.net/malawi) as well as from a domain root.
  base: './',
  plugins: [vue()],
})
