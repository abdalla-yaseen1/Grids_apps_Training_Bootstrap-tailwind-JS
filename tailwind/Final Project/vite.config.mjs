import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [tailwindcss()],
  base: './',
  build: {
    rollupOptions: {
      input: ['index.html', 'dashboard.html', 'customers.html', 'orders.html',
              'analytics.html', 'reports.html', 'settings.html', 'profile.html']
    }
  }
})
