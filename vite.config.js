import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

const page = (file) => fileURLToPath(new URL(file, import.meta.url))

export default defineConfig({
  // Relative asset paths, so the build works from a subfolder
  // (for example patchcap.net/malawi) as well as from a domain root.
  base: './',
  plugins: [vue()],
  // Two pages: the landing page and the contact page.
  build: {
    rollupOptions: {
      input: { main: page('./index.html'), contact: page('./contact.html') },
    },
  },
})
