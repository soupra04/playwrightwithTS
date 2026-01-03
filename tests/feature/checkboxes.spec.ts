import { test, expect, Locator, chromium } from '@playwright/test';

// test.use({
//   viewport: { width: 1920, height: 1080 }
// });

test.use({
    viewport: { width: 1920, height: 1080 }
});

test('click on checkbox', async ({ page }) => {



    await page.goto("https://the-internet.herokuapp.com/");

    const ckbox = page.locator("//a[contains(text(),'Checkboxes')]");
    await ckbox.click();

    const ckbx1 = page.locator("(//form[@id='checkboxes']/input)[1]");
    const ckbx2 = page.locator("(//form[@id='checkboxes']/input)[2]");

    console.log("Checkbox 2 initially checked:", await ckbx2.isChecked());

    await ckbx2.click();
    console.log("Checkbox 2 after clicking:", await ckbx2.isChecked());

    await page.pause();
});
