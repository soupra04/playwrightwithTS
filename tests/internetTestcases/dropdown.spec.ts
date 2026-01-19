import{test, expect} from '@playwright/test';

test('A/B testing', async({page}) => {

    page.goto("https://the-internet.herokuapp.com/dropdown");

    const drp = page.locator('#dropdown');
    //await drp.selectOption('Option 1'); //selectoption by value
    await drp.selectOption({ label : 'Option 1'}); //select by label


});