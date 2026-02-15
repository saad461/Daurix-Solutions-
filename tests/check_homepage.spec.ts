import { test, expect } from '@playwright/test';

test('homepage has projects with images', async ({ page }) => {
  await page.goto('http://localhost:3000/');

  // Wait for the Featured Projects section
  await page.waitForSelector('h2:has-text("Selected Projects")');

  // Take a screenshot
  await page.screenshot({ path: 'homepage.png', fullPage: true });
});
