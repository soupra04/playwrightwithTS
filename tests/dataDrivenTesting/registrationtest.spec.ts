import { expect, test } from '@playwright/test';
import XLSX from 'xlsx';
type loginCred = {

    fname: string;
    lname: string;
    eml: string;
    tphn: string;
    pwd: string;
    cpwd: string;
    nsteller: boolean;

}


const excelPath = "testData/reg.xlsx";
const workbook = XLSX.readFile(excelPath);

const sheetName = workbook.SheetNames[0];
if (!sheetName) throw new Error('No sheets found in Excel file');

const worksheet = workbook.Sheets[sheetName];
if (!worksheet) throw new Error(`Worksheet ${sheetName} not found`);

// Convert to JSON and normalize

const userData: loginCred[] =
    XLSX.utils.sheet_to_json(worksheet, { raw: false }).map((row: any) => ({
        fname: String(row.fname).trim(),
        lname: String(row.lname).trim(),
        eml: String(row.eml).trim(),
        tphn: String(row.tphn).trim(),     // keep as string
        pwd: String(row.pwd).trim(),
        cpwd: String(row.cpwd).trim(),
        nsteller: String(row.nsteller).trim().toLowerCase() === 'yes'
    }));

for (const { fname, lname, eml, tphn, pwd, cpwd, nsteller } of userData) {
    test(`Login test - ${eml}`, async ({ page }) => {
        await page.goto("https://tutorialsninja.com/demo/index.php?route=account/register");
        await page.locator("//input[@id='input-firstname']").fill(fname);
        await page.locator("//input[@id='input-lastname']").fill(lname);
        await page.locator("//input[@id='input-email']").fill(eml);
        await page.locator("//input[@id='input-telephone']").fill(tphn);
        await page.locator("//input[@id='input-password']").fill(pwd);
        await page.locator("//input[@id='input-confirm']").fill(cpwd);



    });
}