import { test, expect } from '@playwright/test';

test.describe('Login Tests', () => {
  test('Empty Fields Login', async ({ page }) => {
    await page.goto('https://tutorialsninja.com/demo/index.php?route=account/login');
    // Leave fields empty
    await page.getByRole('button', { name: 'Login' }).click();
    // Check that form is still accessible, perhaps check for required field errors or that URL hasn't changed
    await expect(page.getByRole('textbox', { name: 'E-Mail Address' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Password' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
  });
});