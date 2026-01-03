// Required imports
import { test, expect } from '@playwright/test';
import { parse } from 'csv-parse/sync';
import fs from 'fs';

// -------------------------------
// Step 1: Read CSV file
// -------------------------------
const csvPath = 'testData/data.csv'; // Path to your CSV file
const fileContent = fs.readFileSync(csvPath, 'utf-8'); // Read the file as text


type LoginRecord = {
    eml: string;
    pwd: string;
    validity: 'valid' | 'invalid';
};

// -------------------------------
// Step 2: Parse CSV content
// -------------------------------
const records: LoginRecord[] = parse(fileContent, {
    columns: true,
    skip_empty_lines: true,
    trim: true
}) as LoginRecord[]; // type assertion

// -------------------------------
// Step 3: Loop through each record and create a Playwright test
// -------------------------------
for (const data of records) {

    // Use the email as part of the test name for clarity
    test(`Login test - ${data.eml}`, async ({ page }) => {

        // Step 3a: Navigate to the login page
        await page.goto("https://tutorialsninja.com/demo/index.php?route=account/login");

        // Step 3b: Fill in email and password fields
        await page.locator('#input-email').fill(data.eml);
        await page.locator('#input-password').fill(data.pwd);

        // Step 3c: Click the login button
        await page.locator("//input[@value='Login']").click();

        // Step 3d: Validate login based on validity column
        if (data.validity.toLowerCase() === 'valid') {
            // For valid login, check My Account is visible
            await expect(page.locator("//span[normalize-space()='My Account']")).toBeVisible();

            // Optional: Logout after successful login
            await page.locator("//ul[@class='dropdown-menu dropdown-menu-right']//a[normalize-space()='Logout']").click();
        } else {
            // For invalid login, check error alert is visible
            await expect(page.locator(".alert-danger")).toBeVisible();
        }
    });
}
