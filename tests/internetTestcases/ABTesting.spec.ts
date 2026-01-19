import{test, expect} from '@playwright/test';

test('A/B testing', async({page}) => {


   await page.goto("https://the-internet.herokuapp.com/");
   const abtest = page.getByRole('link', { name : 'A/B Testing'});

   await abtest.click();
   const text = page.getByText('Also known as split');
   const actualtext = await text.textContent();
   console.log(actualtext);
   


   
    
})