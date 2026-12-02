import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './e2e',                  // папка з e2e-тестами
  use: {
    baseURL: 'http://127.0.0.1:5173', // адреса нашого сайту
  },
  // Якщо фронтенд не запущено — Playwright запустить його сам
  webServer: {
    command: 'npm run dev -- --host 127.0.0.1 --port 5173 --strictPort',
    url: 'http://127.0.0.1:5173',
    reuseExistingServer: true,
  },
})
