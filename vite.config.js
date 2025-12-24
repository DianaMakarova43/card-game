import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import { quasar, transformAssetUrls } from '@quasar/vite-plugin'
import { fileURLToPath } from 'node:url'

export default defineConfig({
  plugins: [vue(),   tailwindcss(), quasar({
    sassVariables: fileURLToPath(
        new URL('./src/styles/main.sass', import.meta.url)
    )
  })],
})
