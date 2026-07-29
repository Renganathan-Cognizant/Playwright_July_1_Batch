import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://orangehrm.com/');
  await page.getByRole('button', { name: 'Allow all' }).click();
  await page.getByRole('textbox', { name: 'Your email address' }).click();
  await page.goto('https://orangehrm.com/#');
});