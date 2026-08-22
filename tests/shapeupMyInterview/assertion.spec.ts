import {test, expect} from '@playwright/test';
import { log } from 'console';

test.skip('hard assertion', async ({page}) => {

    await page.goto("https://the-internet.herokuapp.com/abtest");

    const heading = page.locator("h3");

  // This locator always finds the heading
  await expect(heading).toHaveText("A/B Test Control");

  console.log("This will never print");


})

test('soft assertion', async ({page}) => {

    await page.goto("https://the-internet.herokuapp.com/abtest");

    const heading = page.locator("h3");

  // This locator always finds the heading
  await expect.soft(heading).toHaveText("A/B Test Control2");

  console.log("This will  print");


})

