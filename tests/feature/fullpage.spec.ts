import { test, expect } from '@playwright/test';
import { chromium } from 'playwright';

test('open page full-screen and interact with checkboxes', async () => {
  
  // Launch Chromium manually in full-screen
  const browser = await chromium.launch({
    headless: false,
    args: ['--start-maximized'] // launch browser maximized
  });

  // Create a new context with viewport=null so the page fits the window
  const context = await browser.newContext({
    viewport: null
  });

  const page = await context.newPage();

  // Go to the URL
  await page.goto('https://the-internet.herokuapp.com/');

  // Click on the "Checkboxes" link
  const ckboxLink = page.locator("//a[contains(text(),'Checkboxes')]");
  await ckboxLink.click();

  // Locate the checkboxes
  const ckbx1 = page.locator("(//form[@id='checkboxes']/input)[1]");
  const ckbx2 = page.locator("(//form[@id='checkboxes']/input)[2]");

  // Check status of checkbox 2
  console.log("Checkbox 2 initially checked:", await ckbx2.isChecked());

  // Click checkbox 2
  await ckbx2.click();
  console.log("Checkbox 2 after clicking:", await ckbx2.isChecked());

  // Pause to inspect
  await page.pause();

  // Close browser manually
  await browser.close();
});
