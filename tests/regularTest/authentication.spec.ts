import{ test,expect} from '@playwright/test';

test('authentication', async({ page}) => {
    const username = 'admin';
    const pwd = 'admin';
const authHeader = 'Basic ' + Buffer.from(`${username}:${pwd}`).toString('base64');

page.setExtraHTTPHeaders({Authorization:authHeader});
    
    await page.goto('https://the-internet.herokuapp.com/basic_auth');



})
