import { test, expect } from '@playwright/test';

test.describe('Login Tests', () => {
  test('Multiple Failed Login Attempts', async ({ page }) => {
    await page.goto('https://tutorialsninja.com/demo/index.php?route=account/login');
    for (let i = 0; i < 5; i++) {
      await page.getByRole('textbox', { name: 'E-Mail Address' }).fill('invalid@example.com');
      await page.getByRole('textbox', { name: 'Password' }).fill('wrongpassword');
      await page.getByRole('button', { name: 'Login' }).click();
      await expect(page.getByText('Warning: No match for E-Mail Address and/or Password.')).toBeVisible();
    }
  });
});