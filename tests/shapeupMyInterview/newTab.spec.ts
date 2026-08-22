import {test,expect} from '@playwright/test';
import { log } from 'console';

test('switch Tab', async({context, page})=> {
    await page.goto("https://the-internet.herokuapp.com/windows");

   const [newPage] = await Promise.all([
    context.waitForEvent('page'),
    page.getByRole('link', { name: 'Click Here' }).click()

   ])

   await newPage.waitForLoadState('domcontentloaded');
   const title = await newPage.title();
   console.log("page title : " + title);

   await page.bringToFront();
   const orgtitle = await page.title();
   console.log("org page title : " + orgtitle);

})


test('window change' , async({page,context}) =>{

    await page.goto("https://the-internet.herokuapp.com/windows");

    const [newPage] = await Promise.all([

        context.waitForEvent('page'),
        page.getByRole('link', { name: 'Click Here' }).click()
        
    ])

    await newPage.waitForLoadState('domcontentloaded');
   
    // const title = await newPage.title();
    // console.log('Page title : ' + title);

    // await page.bringToFront();
    // const orgtitle = await page.title();
    //  console.log('Page title : ' + orgtitle);

     const pages = context.pages();

    console.log('Pages length: ' + pages.length);
    for (const currentPage of pages) {
    console.log("Page title : " + await currentPage.title());
}

     



})
