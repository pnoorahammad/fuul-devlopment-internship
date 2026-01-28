import { test, expect } from '@playwright/test';

test('sample automation test', async ({ page }) => {
  await page.goto('https://example.com');
  await expect(page).toHaveTitle(/Example/);
});
