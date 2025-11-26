import { test, expect } from '@playwright/test';

test('Quick homepage test', async ({ page }) => {
  console.log('Starting test...');
  const response = await page.goto('http://localhost:3000');
  console.log(`Response status: ${response?.status()}`);

  const title = await page.title();
  console.log(`Page title: ${title}`);

  expect(response?.status()).toBe(200);
  expect(title.length).toBeGreaterThan(10);

  console.log('Test completed successfully!');
});
