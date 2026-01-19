import{test, expect} from '@playwright/test';

test('A/B testing', async({page}) => {

    page.goto("https://the-internet.herokuapp.com/checkboxes");
    const checkboxes = page.getByRole('checkbox');
    if(!(await checkboxes.nth(0).isChecked())){
        checkboxes.nth(0).uncheck();

    } else {
        checkboxes.nth(0).check();
    }
    await page.pause();





});