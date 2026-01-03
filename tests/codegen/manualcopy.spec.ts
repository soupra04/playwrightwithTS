import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://demowebshop.tricentis.com/');
  await page.getByRole('link', { name: 'Log in' }).click();
  await page.getByRole('link', { name: 'Register' }).click();
  await page.locator('.gender').first().click();
  await page.getByRole('radio', { name: 'Male', exact: true }).check();
  await page.getByRole('textbox', { name: 'First name:' }).click();
  await page.getByRole('textbox', { name: 'First name:' }).fill('Soupra');
  await page.getByRole('textbox', { name: 'First name:' }).press('Tab');
  await page.getByRole('textbox', { name: 'Last name:' }).fill('Maity');
  await page.getByRole('textbox', { name: 'Last name:' }).press('Tab');
  await page.getByRole('textbox', { name: 'Email:' }).fill('soupra1@gmail.com');
  await page.getByRole('textbox', { name: 'Email:' }).press('Tab');
  await page.getByRole('textbox', { name: 'Password:', exact: true }).fill('12345678');
  await page.getByRole('textbox', { name: 'Password:', exact: true }).press('Tab');
  await page.getByRole('textbox', { name: 'Confirm password:' }).fill('12345678');
  await page.getByRole('button', { name: 'Register' }).click();
});