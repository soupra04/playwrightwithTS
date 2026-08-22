import { test, expect } from '@playwright/test';
import { log } from 'console';


test('upload file', async ({ page }) => {


    await page.goto("https://the-internet.herokuapp.com/download");

    const downloadpromise = page.waitForEvent('download');

    await page.getByRole('link', { name: 'file3.png' }).click();

    const donalod = await downloadpromise;

    console.log(donalod.suggestedFilename());
  




});