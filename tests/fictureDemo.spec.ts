import {test} from "@playwright/test";
import { log } from "console";

test('login test 1', async ({ page }) => {
    console.log(" this is the first test");
    await page.goto("https://tutorialsninja.com/demo/");

}) ;

test('login test 2', async ({ page }) => {
    console.log(" this is the second test");
    await page.goto("https://www.facebook.com/");

}) ;