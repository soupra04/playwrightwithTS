import{test, expect} from '@playwright/test';

test('A/B testing', async({page}) => {

    page.goto("https://the-internet.herokuapp.com/add_remove_elements/");
    const addbtn = page.getByRole('button', { name : 'Add Element', });
    await addbtn.click();
    const dltbtn = page.getByRole('button', {name : 'Delete'});
    const dcount= await dltbtn.count();
    console.log("count of button is" + dcount);
    await expect(dltbtn).toHaveCount(1);
    //await page.pause();
});
