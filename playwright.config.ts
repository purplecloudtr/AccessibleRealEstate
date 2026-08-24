import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: './tests',
  testMatch: '**/*.spec.ts',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    baseURL: 'http://localhost:3000',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: process.env.CI ? 'npm run start' : 'npm run dev',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
    // Test-only: /dev/components vitrin kapısı yalnız Playwright'ın
    // başlattığı server process'ine açılır. Localde reuse edilen dev
    // server'a env enjekte edilemez ama development modda vitrin zaten
    // görünür; CI'da Playwright `npm run start`'ı bu env ile başlatır.
    env: {
      COMPONENT_SHOWCASE: '1',
    },
  },
})
