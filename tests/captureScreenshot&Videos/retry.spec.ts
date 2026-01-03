import { test, expect } from '@playwright/test';
test('Flaky test', async ({ page }) => {

    //flaky test
  await page.goto('https://demowebshop.tricentis.com/');
  await page.getByRole('link', { name: 'Register' }).click();
  await page.getByRole('textbox', { name: 'First name:' }).fill('Soupra');
  await page.getByRole('textbox', { name: 'Last name:' }).fill('Maity');
  await page.getByRole('textbox', { name: 'Email:' }).fill('soupra1@gmail.com');
  await page.getByRole('textbox', { name: 'Password:', exact: true }).fill('12345678');
  await page.getByRole('textbox', { name: 'Password:', exact: true }).press('Tab');
  await page.getByRole('textbox', { name: 'Confirm password:' }).fill('12345678');
  await page.getByRole('button', { name: 'Register' }).click();
  
});

