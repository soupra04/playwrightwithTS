import { test, expect } from '@playwright/test';

test.describe('Login Tests', () => {
  test('Successful Login', async ({ page }) => {
    await page.goto('https://tutorialsninja.com/demo/index.php?route=account/login');
    await page.getByRole('textbox', { name: 'E-Mail Address' }).fill('soupra.cool+123@gmail.com');
    await page.getByRole('textbox', { name: 'Password' }).fill('12345678');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL('https://tutorialsninja.com/demo/index.php?route=account/account');
  });

  test('Invalid Email Login', async ({ page }) => {
    await page.goto('https://tutorialsninja.com/demo/index.php?route=account/login');
    await page.getByRole('textbox', { name: 'E-Mail Address' }).fill('invalid@example.com');
    await page.getByRole('textbox', { name: 'Password' }).fill('12345678');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByText('Warning: No match for E-Mail Address and/or Password.')).toBeVisible();
  });

  test('Invalid Password Login', async ({ page }) => {
    await page.goto('https://tutorialsninja.com/demo/index.php?route=account/login');
    await page.getByRole('textbox', { name: 'E-Mail Address' }).fill('soupra.cool+123@gmail.com');
    await page.getByRole('textbox', { name: 'Password' }).fill('wrongpass');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByText('Warning: No match for E-Mail Address and/or Password.')).toBeVisible();
  });

  test('Multiple Failed Login Attempts', async ({ page }) => {
    await page.goto('https://tutorialsninja.com/demo/index.php?route=account/login');
    for (let i = 0; i < 5; i++) {
      await page.getByRole('textbox', { name: 'E-Mail Address' }).fill('invalid@example.com');
      await page.getByRole('textbox', { name: 'Password' }).fill('wrongpass');
      await page.getByRole('button', { name: 'Login' }).click();
    }
    await expect(page.getByText('Warning: No match for E-Mail Address and/or Password.')).toBeVisible();
  });

  test('Empty Fields Login', async ({ page }) => {
    await page.goto('https://tutorialsninja.com/demo/index.php?route=account/login');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL('https://tutorialsninja.com/demo/index.php?route=account/login');
  });
});