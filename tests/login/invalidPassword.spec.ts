import { test, expect } from '@playwright/test';

test.describe('Login Tests', () => {
  test('Invalid Password Login', async ({ page }) => {
    await page.goto('https://tutorialsninja.com/demo/index.php?route=account/login');
    await page.getByRole('textbox', { name: 'E-Mail Address' }).fill('soupra.cool+123@gmail.com');
    await page.getByRole('textbox', { name: 'Password' }).fill('wrongpassword');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByText('Warning: No match for E-Mail Address and/or Password.')).toBeVisible();
  });
});