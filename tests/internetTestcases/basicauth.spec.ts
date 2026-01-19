import{test, expect} from '@playwright/test';

test('A/B testing', async({page}) => {

    page.goto("https://admin:admin@the-internet.herokuapp.com/add_remove_elements/");


});