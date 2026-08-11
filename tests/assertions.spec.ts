import { test, expect } from '@playwright/test';

test('assertions demo', async ({ page }) => {
  await page.goto('https://demo.applitools.com/');
  await page.pause();
  await expect(page.locator('text=Login Form')).toHaveCount(1)
  if(await page.$('text=Login Form')) {
    await page.locator('text=Login Form').click()
  }
});