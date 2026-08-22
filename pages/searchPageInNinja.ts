 
 import { Locator, Page } from "@playwright/test";

 export class searchPage {


    readonly page : Page;
    readonly linktext : Locator;
     readonly searchField : Locator;
      readonly searchBtn : Locator;
       readonly quantity : Locator;
 
  constructor(page:Page) {

     this.page = page;
     this.linktext =  page.getByRole('link', { name: 'Qafox.com' });
     this.searchField = page.getByRole('textbox', { name: 'Search' });
     this.searchBtn =  page.locator('#search').getByRole('button');
     this.quantity = page.getByRole('textbox', { name: 'Qty' });


  }

   async  gotoHoMePage() {

    await this.linktext.click();

   }

   async searchProduct(name:string) {
    await this.searchField.fill(name);
    await this.searchBtn.click();
   }

 
 


}