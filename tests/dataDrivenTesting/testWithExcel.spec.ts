import { test, expect } from '@playwright/test';
import XLSX from 'xlsx'; // default import with esModuleInterop: true

type LoginRecord = {
  eml: string;
  pwd: string;
  validity: 'valid' | 'invalid';
};

const excelPath = "testData/data.xlsx";
const workbook = XLSX.readFile(excelPath);

const sheetName = workbook.SheetNames[0];
if (!sheetName) throw new Error('No sheets found in Excel file');

const worksheet = workbook.Sheets[sheetName];
if (!worksheet) throw new Error(`Worksheet ${sheetName} not found`);

// Convert to JSON and normalize

const loginData:any =(XLSX.utils.sheet_to_json(worksheet, { raw: false }) as any[]).map(row => ({
  eml: String(row.eml).trim(),
  pwd: String(row.pwd).trim(),         // convert to string
  validity: String(row.validity).trim().toLowerCase() === 'valid' ? 'valid' : 'invalid'
}));



// Example: data-driven Playwright test
for (const {eml,pwd,validity} of loginData) {
  test(`Login test - ${eml}`, async ({ page }) => {
    await page.goto("https://tutorialsninja.com/demo/index.php?route=account/login");
    await page.locator('#input-email').fill(eml);
    await page.locator('#input-password').fill(pwd);
    await page.locator("//input[@value='Login']").click();

    if (validity === 'valid') {
      await expect(page.locator("//span[normalize-space()='My Account']")).toBeVisible();
    } else {
      await expect(page.locator(".alert-danger")).toBeVisible();
    }
  });
}
