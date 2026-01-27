import{test, expect} from '@playwright/test';

test('open browser', async ({page})=> {

    await test.step('navigate to facebook' , async() => {
        page.goto("https://www.facebook.com/");

    } )

    

})