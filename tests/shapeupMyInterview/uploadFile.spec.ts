import { test, expect } from '@playwright/test';


test('upload file', async ({ page }) => {


    await page.goto("https://the-internet.herokuapp.com/upload");

    const chhoseFile = page.locator('#file-upload');
    const uploadButton = page.locator('#file-submit');

    await chhoseFile.setInputFiles("C://Users//SoupraMaity//Downloads//Aadhaar_Back.pdf");

    await uploadButton.click();
    console.log("button is clicked");


});

