import { test, expect } from "@playwright/test";
import path from "path"; // 

test('single upload test', async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.locator("#singleFileInput").setInputFiles("C:\\Users\\SoupraMaity\\Downloads\\test.jpg");
    //await page.locator("#singleFileInput").fill("C:\\Users\\SoupraMaity\\Downloads\\test.jpg"); // Error: Input of type "file" cannot be filled
    await page.waitForTimeout(5000);



})

test('multiple upload test', async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.locator("#multipleFilesInput").setInputFiles([
        path.join("C:\\Users\\SoupraMaity\\Downloads\\test.jpg"),
        path.join("C:\\Users\\SoupraMaity\\Downloads\\abc.jpg")]);

    await page.waitForTimeout(5000);



})

test('select and de select the file', async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.locator("#multipleFilesInput").setInputFiles([
        path.join("C:\\Users\\SoupraMaity\\Downloads\\test.jpg"),
        path.join("C:\\Users\\SoupraMaity\\Downloads\\abc.jpg")]);

    await page.waitForTimeout(5000);

     await page.locator("#multipleFilesInput").setInputFiles([]); //deselecting the  selection of the

  await page.waitForTimeout(5000);

})


test('create a run time file', async ({ page }) => {   // this is how you can create file during the run time and upload it

    await page.goto("https://testautomationpractice.blogspot.com/");
    
    await page.locator("#multipleFilesInput").setInputFiles({
  name: 'file.txt',
  mimeType: 'text/plain',
  buffer: Buffer.from('this is test')
});
    

  await page.waitForTimeout(5000);

})
