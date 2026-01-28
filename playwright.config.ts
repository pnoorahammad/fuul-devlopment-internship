import { defineConfig } from '@playwright/test';

export default defineConfig({
  workers: 5,
  use: {
    headless: true,
  },
});
