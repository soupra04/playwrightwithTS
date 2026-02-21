import { test, expect } from '@playwright/test';

test.describe('Test group', () => {
  test('seed', async ({ page }) => {
    await page.goto("https://tutorialsninja.com/demo/index.php?route=account/login");
    const username = page.getByRole('textbox', { name: 'E-Mail Address' });
    await username.fill("soupra.cool+123@gmail.com");
    const pwd = page.getByRole('textbox', { name: 'Password' });
    await pwd.fill("12345678");
    const loginbtn = page.getByRole('button', { name: 'Login' });
    await loginbtn.click();
  });
});
