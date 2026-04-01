import { defineConfig } from '@playwright/test';

export default defineConfig({
  timeout: 60000,
  use: {
    headless: true,
    screenshot: 'on',
    video: 'retain-on-failure'
  }
});
