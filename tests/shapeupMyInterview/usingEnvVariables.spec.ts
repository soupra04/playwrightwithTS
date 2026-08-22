import {test, expect} from '@playwright/test';
import { log } from 'console';
import dotenv from 'dotenv';
dotenv.config();

test('Using Environment Variables', async({page}) => {

  const url :string | undefined = process.env.Base_URl;
   await page.goto(url!);
   console.log('/login');

})
